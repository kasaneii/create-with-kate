import { defineConfig } from "@playwright/test";
import path from "node:path";

process.env.PLAYWRIGHT_BROWSERS_PATH ??= path.resolve("playwright/.browsers");
const production = process.env.PW_SERVER_MODE === "production";
const port = Number(process.env.PW_PORT ?? (production ? 3101 : 3100));
// Production runs may start `next start` from an isolated, already built copy
// of the app (PW_APP_DIR), so the root .next is never rebuilt or replaced.
// Production mode, and with it every development-only skip, still applies.
const appDir = production && process.env.PW_APP_DIR ? path.resolve(process.env.PW_APP_DIR) : undefined;
export default defineConfig({
  testDir: "./tests/e2e",
  globalSetup: "./tests/helpers/temporary-harness.ts",
  outputDir: "./test-results",
  fullyParallel: true,
  workers: 2,
  forbidOnly: !!process.env.CI,
  retries: 0,
  timeout: 30_000,
  reporter: [["list"], ["json", { outputFile: "test-results/results.json" }], ["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:" + port,
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
    locale: "en-US",
    timezoneId: "Asia/Manila",
    reducedMotion: "no-preference",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
  webServer: {
    command: (production ? "npm run start" : "npm run dev") + " -- --port " + port,
    cwd: appDir,
    url: "http://127.0.0.1:" + port,
    reuseExistingServer: !production && process.env.PW_REUSE_PREVIEW === "1",
    timeout: 120_000,
    env: { NEXT_TELEMETRY_DISABLED: "1" },
  },
});
