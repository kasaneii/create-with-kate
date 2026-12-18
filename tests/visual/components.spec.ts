import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { expect, test } from "@playwright/test";

for (const width of [1920, 1440, 1280, 1024, 768, 430, 390, 375, 320]) {
  test("capture component comparisons at " + width + "px", async ({ page }) => {
    test.skip(process.env.PW_SERVER_MODE === "production", "The gallery exists in development only.");
    const height = width > 768 ? 1000 : 900;
    const output = path.resolve(".git/phase3/visual", String(width));
    await mkdir(output, { recursive: true });
    await page.setViewportSize({ width, height });
    await page.goto("/dev/components");
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".site-header").evaluate(node => Promise.all(node.getAnimations().map(animation => animation.finished)));
    const migration = "docs/migration";
    if (width === 1440 || width === 390) {
      await page.screenshot({ path: path.join(output, "gallery.png"), fullPage: true });
      const sourceScreenshot = migration + "/screenshots/home/" + width + "x" + height + "/settled-above-fold.png";
      const headerClip = { x: 0, y: 0, width, height: 56 };
      await page.screenshot({ path: path.join(output, "header-preview.png"), clip: headerClip });
      await sharp(sourceScreenshot).extract({ left: 0, top: 0, width, height: 56 }).toFile(path.join(output, "header-reference.png"));
      const sourceMenu = migration + "/screenshots/interactions/" + (width === 1440 ? "menu-open-settled.png" : "menu-open-390-no-preference.png");
      const panelWidth = width === 1440 ? 500 : width;
      await page.getByRole("button", { name: "Open menu" }).click();
      await page.evaluate(() => document.fonts.ready);
      const panel = page.locator(".menu-panel");
      await expect(panel).toHaveCSS("transform", "none");
      await expect(panel.locator("ul")).toHaveCSS("transform", "none");
      await panel.screenshot({ path: path.join(output, "menu-preview.png"), animations: "disabled" });
      await sharp(sourceMenu).extract({ left: width - panelWidth, top: 0, width: panelWidth, height }).toFile(path.join(output, "menu-reference.png"));
      const firstLink = await panel.getByRole("link", { name: "Home", exact: true }).boundingBox();
      expect(firstLink?.x).toBeCloseTo(width === 1440 ? 1012 : 56, 0);
      await page.keyboard.press("Escape");
    }

    const footer = page.getByRole("contentinfo");
    await footer.screenshot({ path: path.join(output, "footer-preview.png") });
    const sourceFooter = migration + "/screenshots/work/" + width + "x" + height + "/revealed-full-page.png";
    const reference = sharp(sourceFooter);
    const evidence = JSON.parse(await readFile(migration + "/evidence/viewports/work/" + width + ".json", "utf8"));
    const footerNode = evidence.nodes.find((node: { text: string }) => node.text.startsWith("Create with Kate\n") && node.text.includes("Back to top"));
    await reference.extract({ left: 0, top: Math.round(footerNode.rect.y), width, height: 664 }).toFile(path.join(output, "footer-reference.png"));
    const labels = ["See my work", "Pieces of the Process", "Design shots", "Peek at my code", "Let’s connect", "Back to top"];
    const footerRect = (await footer.boundingBox())!;
    const tiles = [];
    for (const label of labels) {
      const source = evidence.nodes.find((node: { tag: string; text: string }) => node.tag === "a" && node.text === label).rect;
      const actual = (await footer.getByRole("link", { name: label, exact: true }).boundingBox())!;
      const delta = {
        x: actual.x - footerRect.x - source.x + footerNode.rect.x,
        y: actual.y - footerRect.y - source.y + footerNode.rect.y,
        width: actual.width - source.width,
        height: actual.height - source.height,
      };
      expect(Math.max(...Object.values(delta).map(Math.abs)), width + "px: " + label).toBeLessThanOrEqual(1);
      tiles.push({ label, source, actual, delta });
    }
    await writeFile(path.join(output, "measurements.json"), JSON.stringify({ width, height, footer: footerRect, tiles }, null, 2));
  });
}
