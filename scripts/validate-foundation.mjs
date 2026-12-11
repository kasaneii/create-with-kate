import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import zlib from "node:zlib";
import { execFileSync, spawnSync } from "node:child_process";

const root = process.cwd();
const git = args => execFileSync("git", args, { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] }).trim();
if (path.resolve(git(["rev-parse", "--show-toplevel"])).toLowerCase() !== root.toLowerCase()) throw new Error("Run from the repository root.");
if (git(["remote", "get-url", "origin"]) !== "https://github.com/kasaneii/create-with-kate.git") throw new Error("Wrong repository.");
const read = name => JSON.parse(fs.readFileSync(name, "utf8").replace(/^\uFEFF/, ""));
const hash = buffer => crypto.createHash("sha256").update(buffer).digest("hex");
const failures = [];
function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry =>
    entry.isSymbolicLink() ? [] : entry.isDirectory() ? walk(path.join(directory, entry.name))
      : entry.isFile() ? [path.join(directory, entry.name)] : []);
}
const base = "docs/migration/";
const asset = read(base + "asset-manifest.json");
const screenshots = read(base + "screenshot-manifest.json");
const supplementary = read(base + "supplementary-reference-manifest.json");
const posters = read(base + "evidence/additional-video-metadata.json").posters;
const records = [
  ...screenshots.captures,
  ...supplementary.screenshots,
  supplementary.recording,
  ...asset.assets.map(item => ({ ...item, file: item.localPath })),
  ...asset.inlineSvg.map(item => ({ ...item, file: item.localPath })),
  ...posters.map(item => ({ ...item, file: item.localPath })),
];
for (const record of records) {
  const bytes = fs.readFileSync(base + record.file);
  if (bytes.length !== record.bytes || hash(bytes) !== record.sha256) failures.push("Changed reference: " + record.file);
}
const originalSnapshot = ".git/phase1-closure/preservation-baseline.json";
let additionalPreservation = null;
if (fs.existsSync(originalSnapshot)) {
  const preserved = read(originalSnapshot).files;
  for (const record of preserved) {
    const bytes = fs.readFileSync(record.path);
    if (bytes.length !== record.bytes || hash(bytes) !== record.sha256) failures.push("Changed preserved local file: " + record.path);
  }
  additionalPreservation = { files: preserved.length, bytes: preserved.reduce((sum, item) => sum + item.bytes, 0) };
}
const ignoreCheck = spawnSync("git", ["check-ignore", "--stdin"], {
  input: records.map(item => base + item.file).join("\n") + "\n", encoding: "utf8",
});
const ignored = new Set(ignoreCheck.stdout.trim().split("\n"));
if (records.some(item => !ignored.has(base + item.file))) failures.push("Reference ignore mismatch");
const packageJson = read("package.json"), lock = read("package-lock.json");
const dependencies = { ...packageJson.dependencies, ...packageJson.devDependencies };
for (const [name, version] of Object.entries(dependencies)) {
  if (read(path.join("node_modules", name, "package.json")).version !== version
      || lock.packages["node_modules/" + name]?.version !== version) failures.push("Dependency/lock mismatch: " + name);
}
const changed = [...new Set((git(["diff", "--name-only"]) + "\n" + git(["ls-files", "--others", "--exclude-standard"])).split("\n").filter(Boolean))];
const allowedRoot = [".gitignore", "AGENTS.md", "README.md", "package.json", "package-lock.json", "tsconfig.json", "next.config.ts", "postcss.config.mjs", "eslint.config.mjs", "playwright.config.ts", "playwright.visual.config.ts"];
const allowedDocs = ["docs/BLUEPRINT.md", "docs/ROADMAP.md", "docs/DECISION-LOG.md", "docs/PROGRESS.md", "docs/ARCHITECTURE.md", "docs/ANIMATION-GUIDELINES.md", "docs/TESTING-GUIDELINES.md", "docs/migration/PHASE-2-REPORT.md", "docs/migration/PHASE-2-CLOSURE.md", "docs/migration/phase-2-validation.json"];
for (const file of changed) {
  if (!allowedRoot.includes(file) && !allowedDocs.includes(file) && !/^(src|tests|scripts)\//.test(file)) failures.push("Unexpected changed path: " + file);
  if (/\.(json|md|ts|tsx|mjs)$/.test(file) || file === ".gitignore") {
    const text = fs.readFileSync(file, "utf8");
    if (/(?:gh[pousr]_[A-Za-z0-9]{25,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[A-Z0-9]{16}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)/.test(text)) failures.push("Sensitive content pattern: " + file);
    if (file.endsWith(".json")) JSON.parse(text);
    if (file.endsWith(".md")) for (const match of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      const target = match[1].split("#")[0];
      if (target && !/^(https?:|mailto:|tel:)/.test(target) && !fs.existsSync(path.resolve(path.dirname(file), target))) failures.push("Broken local link: " + file + " -> " + target);
    }
  }
}
const appFiles = walk("src");
for (const file of appFiles) {
  const text = fs.readFileSync(file, "utf8");
  if (/framerusercontent\.com|stream\.mux\.com|docs\/migration|@playwright\/test|gsap\/ScrollSmoother|locomotive-scroll/.test(text)) failures.push("Unapproved application reference/dependency: " + file);
}
// ScrollTrigger contains inert ScrollSmoother compatibility references; reject plugin imports/implementation instead.
const clientJs = walk(".next/static").filter(file => file.endsWith(".js"));
for (const file of clientJs) {
  if (/framerusercontent\.com|framer\.website|stream\.mux\.com|@playwright\/test|playwright-core|docs\/migration|ScrollSmoother\.create|ScrollSmoother\.register|locomotive-scroll/.test(fs.readFileSync(file, "utf8"))) failures.push("Unapproved client bundle marker: " + file);
}
const traces = walk(".next/server").filter(file => file.endsWith(".nft.json"));
for (const file of traces) for (const entry of read(file).files ?? []) {
  if (/docs[\\/]migration|playwright|tests[\\/]|references[\\/]|node_modules[\\/](?:gensync|resolve)[\\/]|gsap[\\/](?:dist[\\/])?ScrollSmoother/.test(entry)) failures.push("Excluded file traced into production: " + entry);
}
const publicFiles = fs.existsSync("public") ? walk("public") : [];
if (publicFiles.length) failures.push("Unexpected production asset copy in Phase 2");
if (fs.existsSync("src/app/foundation-validation")) failures.push("Temporary validation route remains");
git(["diff", "--check"]);
const integrity = spawnSync("git", ["fsck", "--full", "--no-reflogs"], { encoding: "utf8" });
if (integrity.status !== 0) failures.push("Git integrity failed");
if (git(["rev-parse", "HEAD"]) !== "2d1d624612112de3fae367d3defc97923517fa22") failures.push("Unexpected Phase 1 checkpoint change");
if (git(["rev-parse", "main"]) !== "0bada3cccb1cb7594e09e17bc4bfd3dc2250909b") failures.push("Main changed");
if (git(["branch", "--show-current"]) !== "migration/framer-to-nextjs" || git(["diff", "--cached", "--name-only"])) failures.push("Branch/index changed");
const authResult = spawnSync("gh", ["auth", "status"], { encoding: "utf8" });
const auth = (authResult.stdout ?? "") + (authResult.stderr ?? "");
const accounts = [...auth.matchAll(/Logged in to github.com account ([^\s]+)/g)].map(match => match[1]);
const active = auth.match(/Logged in to github.com account ([^\s]+)(?:(?!Logged in to github.com account)[\s\S])*?Active account: true/)?.[1];
const helper = git(["config", "--local", "--get-all", "credential.https://github.com.helper"]);
if (active !== "ax-support" || !accounts.includes("kasaneii") || !helper.includes("--user kasaneii")) failures.push("Account isolation changed");
const result = {
  reviewDate: "2026-12-11 Asia/Manila",
  status: failures.length ? "needs review" : "passed; Phase 2 approved, pre-checkpoint snapshot",
  failures,
  referenceRecordsVerified: records.length,
  originalLocalFilesVerified: additionalPreservation,
  referencesIgnored: true,
  dependencies,
  git: { branch: git(["branch", "--show-current"]), head: git(["rev-parse", "HEAD"]), main: git(["rev-parse", "main"]), stagedFiles: 0, integrity: integrity.status === 0 ? "passed" : "failed", whitespace: "passed", accounts, activeDefault: active, personalHelperVerified: helper.includes("--user kasaneii") },
  production: { clientJsFiles: clientJs.length, clientJsRawBytes: clientJs.reduce((sum, file) => sum + fs.statSync(file).size, 0), clientJsGzipSumBytes: clientJs.reduce((sum, file) => sum + zlib.gzipSync(fs.readFileSync(file)).length, 0), serverTracesReviewed: traces.length, publicAssetFiles: publicFiles.length, temporaryHarness: false, note: "Aggregate static JS output, not a measured per-navigation transfer budget." },
  changedFiles: changed.map(file => ({ path: file, bytes: fs.statSync(file).size })),
};
if (!process.argv.includes("--check-only")) fs.writeFileSync(base + "phase-2-validation.json", JSON.stringify(result, null, 2) + "\n");
console.log(JSON.stringify({ ...result, changedFiles: result.changedFiles.map(file => file.path) }, null, 2));
if (failures.length) process.exitCode = 1;
