import { defineConfig } from "@playwright/test";
import base from "./playwright.config";
import path from "node:path";

// Original Framer references are immutable. Never use update-snapshots here.
if (process.argv.some(arg => arg === "-u" || arg.startsWith("--update-snapshots"))) {
  throw new Error("Updating original Phase 1 references is prohibited.");
}
export default defineConfig({
  ...base,
  globalSetup: undefined,
  testDir: "./tests/visual",
  outputDir: "./tests/visual/results",
  updateSnapshots: "none",
  snapshotPathTemplate: path.resolve("docs/migration/{arg}"),
  projects: [{ name: "chromium", use: { browserName: "chromium" } }],
});
