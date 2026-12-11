import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

type Capture = { route: string; width: number; height: number; state: string; file: string; bytes: number; sha256: string; imageWidth?: number };
type ReferenceManifest = { dpr: number; locale: string; timezone: string; widths: number[]; captures: Capture[] };
const root = path.resolve("docs/migration");
export const referenceManifest = JSON.parse(fs.readFileSync(path.join(root, "screenshot-manifest.json"), "utf8")) as ReferenceManifest;
export const referenceViewports = referenceManifest.widths.map(width => {
  const entry = referenceManifest.captures.find(item => item.route === "/" && item.width === width);
  if (!entry) throw new Error("Missing reference dimensions for " + width);
  return { width, height: entry.height };
});

export function verifyReference(capture: Capture) {
  const file = path.resolve(root, capture.file);
  if (!file.startsWith(root + path.sep)) throw new Error("Reference outside audit directory");
  const bytes = fs.readFileSync(file);
  if (bytes.length !== capture.bytes || crypto.createHash("sha256").update(bytes).digest("hex") !== capture.sha256) {
    throw new Error("Original reference integrity mismatch: " + capture.file);
  }
  return file;
}
