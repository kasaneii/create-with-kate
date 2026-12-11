import { test, expect } from "@playwright/test";
import { referenceManifest, verifyReference } from "../helpers/references";

const enabled = process.env.PORTFOLIO_VISUAL_PARITY === "1";
const route = process.env.REFERENCE_ROUTE ?? "/";
for (const capture of referenceManifest.captures.filter(item => item.route === route)) {
  test(capture.route + " " + capture.width + " " + capture.state, async ({ page }) => {
    test.skip(!enabled, "Phase 2 foundation is not the portfolio: no visual parity score is valid.");
    verifyReference(capture);
    await page.setViewportSize({ width: capture.width, height: capture.height });
    await page.goto(capture.route, { waitUntil: "domcontentloaded" });
    if (capture.state !== "initial-above-fold") {
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(900);
    }
    if (capture.state === "revealed-full-page") {
      for (let y = 0, step = 0; step < 65; step++, y += 750) {
        if (y >= await page.evaluate(() => document.documentElement.scrollHeight)) break;
        await page.evaluate(value => window.scrollTo(0, value), y);
        await page.waitForTimeout(180);
      }
      await page.waitForTimeout(500);
      await page.evaluate(() => window.scrollTo(0, 0));
    }
    const actual = await page.screenshot({ fullPage: capture.state === "revealed-full-page" });
    try {
      expect(actual).toMatchSnapshot(capture.file, { maxDiffPixels: 0 });
    } finally {
      verifyReference(capture);
    }
  });
}
