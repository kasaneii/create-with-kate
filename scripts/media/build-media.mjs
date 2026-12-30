// Phase 7D.3 (D091): builds optimized production derivatives from the untouched master archive.
//
// Usage: node scripts/media/build-media.mjs [--archive <master archive root>] [--only <asset,...>]
//
// - Reads scripts/media/media-plan.json (one entry per placed asset) and the asset inventory.
// - Verifies every master against the inventory SHA-256 (or an archived source override against its plan SHA-256)
//   before reading it; never writes to the archive.
// - Writes WebP derivatives to public/media/<group>/<name>-<width>.webp (lossless for small graphics),
//   writes one JPEG for sharing images ("jpeg"), copies SVGs ("svg") and unmodified files ("copy"), and records src/components/media/media-manifest.json and
//   public/media/provenance.json.
// - Phase 7D.4B (D094): "video" entries copy approved, already-encoded renditions (archived under 09-production-optimized,
//   each verified against its plan SHA-256) to public/media/<group>/ unchanged and record them in
//   src/components/media/video-manifest.json. The inventory master is verified as well. An entry's optional "key" names its
//   manifest and provenance record when one asset has several placements (for example the showreel and its poster).
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "../..");
const args = process.argv.slice(2);
const option = name => { const index = args.indexOf(name); return index >= 0 ? args[index + 1] : undefined; };
const archiveRoot = path.resolve(option("--archive") ?? "C:/Users/Pearzel/Documents/Portfolio Assets/create-with-kate");
const only = option("--only")?.split(",");

const plan = JSON.parse(fs.readFileSync(path.join(root, "scripts/media/media-plan.json"), "utf8"));
const inventory = JSON.parse(fs.readFileSync(path.join(root, "docs/migration/asset-inventory-7d.json"), "utf8"));
const records = new Map(inventory.assets.map(record => [record.id, record]));
const manifestPath = path.join(root, "src/components/media/media-manifest.json");
const provenancePath = path.join(root, "public/media/provenance.json");
const videoManifestPath = path.join(root, "src/components/media/video-manifest.json");
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};
const videoManifest = fs.existsSync(videoManifestPath) ? JSON.parse(fs.readFileSync(videoManifestPath, "utf8")) : {};
const provenance = fs.existsSync(provenancePath) ? JSON.parse(fs.readFileSync(provenancePath, "utf8")) : {};
const sha256 = buffer => createHash("sha256").update(buffer).digest("hex");
const archived = archivePath => {
  const resolved = path.resolve(archiveRoot, archivePath);
  if (!resolved.startsWith(archiveRoot)) throw new Error(`${archivePath}: outside the archive`);
  return resolved;
};

for (const entry of plan.assets) {
  const key = entry.key ?? entry.asset;
  if (only && !only.includes(entry.asset) && !only.includes(key)) continue;
  const record = records.get(entry.asset);
  if (!record) throw new Error(`${entry.asset}: not in the inventory`);
  // entry.source names another archived file (relative to the archive root, with its SHA-256) when the
  // production source is not the master, e.g. the AVIF Framer delivers for asset-033 (D092).
  const archivedSource = entry.source ? path.join(inventory.summary.masterArchive.root, entry.source.archivePath).replaceAll("\\", "/") : record.masterArchivePath;
  const expectedSha = entry.source ? entry.source.sha256 : record.sha256;
  const masterPath = path.resolve(archiveRoot, path.relative(inventory.summary.masterArchive.root, archivedSource));
  if (!masterPath.startsWith(archiveRoot)) throw new Error(`${entry.asset}: source outside the archive`);
  const master = fs.readFileSync(masterPath);
  if (expectedSha && sha256(master) !== expectedSha) throw new Error(`${entry.asset}: source SHA-256 does not match the ${entry.source ? "plan" : "inventory"}`);

  const outDir = path.join(root, "public/media", entry.group);
  if (entry.mode !== "copy") fs.mkdirSync(outDir, { recursive: true });
  const base = `/media/${entry.group}/${entry.name}`;
  const files = [];

  if (entry.mode === "video") {
    // Approved renditions are copied byte for byte; encoding happens once, outside the build (D093, D094).
    const sources = [];
    for (const rendition of entry.renditions) {
      const file = fs.readFileSync(archived(rendition.archivePath));
      if (sha256(file) !== rendition.sha256) throw new Error(`${key}: ${rendition.archivePath} does not match its plan SHA-256`);
      fs.writeFileSync(path.join(outDir, rendition.file), file);
      const src = `/media/${entry.group}/${rendition.file}`;
      files.push({ path: src, bytes: file.length, sha256: rendition.sha256, derivedFrom: rendition.archivePath, settings: rendition.settings });
      sources.push({ src, minWidth: rendition.minWidth, width: rendition.width, height: rendition.height, bytes: file.length, type: rendition.type });
    }
    videoManifest[key] = { asset: entry.asset, duration: entry.duration, frameRate: entry.frameRate, sources };
  } else if (entry.mode === "copy") {
    // Unmodified copy to an explicit repository path (for example the src/app/icon.png metadata file).
    const target = path.join(root, entry.target);
    if (!target.startsWith(path.join(root, "src")) && !target.startsWith(path.join(root, "public"))) throw new Error(`${entry.asset}: copy target outside src/ or public/`);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, master);
    files.push({ path: entry.target, bytes: master.length, sha256: sha256(master) });
  } else if (entry.mode === "jpeg") {
    // Opaque sharing images: one JPEG at the master's dimensions (social platforms fetch a single URL).
    const output = await sharp(master).flatten({ background: "#ffffff" }).jpeg({ quality: entry.quality ?? 90, mozjpeg: true, chromaSubsampling: "4:4:4" }).toBuffer();
    const meta = await sharp(master).metadata();
    fs.writeFileSync(path.join(outDir, `${entry.name}.jpg`), output);
    files.push({ path: `${base}.jpg`, bytes: output.length, sha256: sha256(output) });
    manifest[key] = { base, ext: "jpg", widths: [], width: meta.width, height: meta.height };
  } else if (entry.mode === "svg") {
    const target = path.join(outDir, `${entry.name}.svg`);
    fs.writeFileSync(target, master);
    files.push({ path: `${base}.svg`, bytes: master.length, sha256: sha256(master) });
    manifest[key] = { base, ext: "svg", widths: [], width: record.dimensions?.width ?? null, height: record.dimensions?.height ?? null };
  } else {
    const meta = await sharp(master).metadata();
    const cap = Math.min(meta.width, entry.maxWidth ?? meta.width);
    const widths = [...new Set([...(entry.widths ?? []).filter(width => width < cap), cap])].sort((a, b) => a - b);
    for (const width of widths) {
      const target = path.join(outDir, `${entry.name}-${width}.webp`);
      const pipeline = sharp(master).resize({ width, withoutEnlargement: true });
      const output = entry.lossless
        ? await pipeline.webp({ lossless: true, effort: 6 }).toBuffer()
        : await pipeline.webp({ quality: entry.quality ?? 82, effort: 6, smartSubsample: true }).toBuffer();
      fs.writeFileSync(target, output);
      files.push({ path: `${base}-${width}.webp`, bytes: output.length, sha256: sha256(output) });
    }
    manifest[key] = { base, ext: "webp", widths, width: cap, height: Math.round(meta.height * cap / meta.width) };
  }

  provenance[key] = {
    ...(key !== entry.asset ? { asset: entry.asset } : {}),
    master: archivedSource,
    masterSha256: sha256(master),
    ...(entry.source ? { inventoryMaster: record.masterArchivePath, sourceNote: entry.source.note } : {}),
    sourceUrl: record.sourceUrl,
    rights: "D091 owner confirmation",
    settings: { mode: entry.mode ?? "webp", maxWidth: entry.maxWidth ?? null, widths: entry.widths ?? null, quality: entry.mode === "copy" || entry.mode === "svg" || entry.mode === "video" ? "unmodified" : entry.lossless ? "lossless" : (entry.quality ?? (entry.mode === "jpeg" ? 90 : 82)) },
    placement: entry.placement,
    files,
  };
  console.log(key, files.map(file => `${path.basename(file.path)} ${file.bytes}`).join(", "));
}

// A full run (no --only) drops records for assets that have left the plan; their files must be removed separately.
if (!only) {
  const planned = new Set(plan.assets.map(entry => entry.key ?? entry.asset));
  for (const asset of Object.keys(manifest)) if (!planned.has(asset)) delete manifest[asset];
  for (const asset of Object.keys(videoManifest)) if (!planned.has(asset)) delete videoManifest[asset];
  for (const asset of Object.keys(provenance)) if (!planned.has(asset)) delete provenance[asset];
}

const sorted = object => Object.fromEntries(Object.entries(object).sort(([a], [b]) => a.localeCompare(b)));
fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
fs.writeFileSync(manifestPath, JSON.stringify(sorted(manifest), null, 2) + "\n");
fs.writeFileSync(videoManifestPath, JSON.stringify(sorted(videoManifest), null, 2) + "\n");
fs.writeFileSync(provenancePath, JSON.stringify(sorted(provenance), null, 2) + "\n");
