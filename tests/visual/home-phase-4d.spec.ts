import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { expect, test } from "@playwright/test";
import { referenceManifest, referenceViewports, verifyReference } from "../helpers/references";

test.use({ reducedMotion: "reduce" });

interface Rect { x: number; y: number; width: number; height: number }
interface ReferenceNode { name: string | null; tag: string; text: string; href: string | null; rect: Rect }

const relative = (rect: Rect, origin: Rect) => ({ ...rect, x: rect.x - origin.x, y: rect.y - origin.y });

for (const viewport of referenceViewports) {
  test("Phase 4D geometry and assembled overflow at " + viewport.width + "px", async ({ page }) => {
    const { width } = viewport;
    await page.setViewportSize(viewport);
    const output = path.resolve(".git/phase6d/geometry-cta", String(width));
    await mkdir(output, { recursive: true });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const contact = page.locator(".home-contact");
    const footer = page.getByRole("contentinfo");
    await expect(page.locator("main > section")).toHaveCount(9);
    await expect(footer).toHaveCount(1);
    const flow = await page.locator("main > section").evaluateAll(sections => sections.map(section => section.getBoundingClientRect().toJSON()));
    expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth))).toBe(width);
    for (const [index, section] of flow.entries()) {
      expect(section.x).toBe(0);
      expect(section.width).toBe(width);
      if (index > 0) {
        const originalTickerHeight = index === 5 && width >= 1728 ? 1421.203125 : 0;
        expect(Math.abs(section.top - flow[index - 1].bottom - originalTickerHeight)).toBeLessThanOrEqual(1);
      }
    }

    const audit = JSON.parse(await readFile("docs/migration/evidence/viewports/home/" + width + ".json", "utf8")) as { nodes: ReferenceNode[] };
    const tail = audit.nodes.slice(audit.nodes.findIndex(node => node.name === "CTA"));
    const sourceContact = tail[0]!.rect;
    const sourceFooter = tail.find(node => node.text?.startsWith("Create with Kate"))!.rect;
    const actualContact = (await contact.boundingBox())!;
    const actualFooter = (await footer.boundingBox())!;
    const measures = [];
    const maxDelta = (source: Rect, actual: Rect) => Math.max(...(["x", "y", "width", "height"] as const).map(key => Math.abs(source[key] - actual[key])));
    for (const [name, source, actual] of [
      ["contact", relative(sourceContact, sourceContact), relative(actualContact, actualContact)],
      ["footer", relative(sourceFooter, sourceContact), relative(actualFooter, actualContact)],
    ] as const) measures.push({ name, source, actual, delta: maxDelta(source, actual) });

    for (const [selector, original] of [
      [".home-contact-content", tail.find(node => node.tag === "footer" && node.name === "Container")],
      [".home-contact-title", tail.find(node => node.tag === "svg")],
      [".booking-link-contact", tail.find(node => node.href?.includes("cal.com/"))],
      [".home-contact-ticker", tail.find(node => node.name === "Ticker")],
    ] as const) {
      const source = relative(original!.rect, sourceContact);
      const actual = relative((await contact.locator(selector).boundingBox())!, actualContact);
      measures.push({ name: selector, source, actual, delta: maxDelta(source, actual) });
    }

    const sourceTiles = tail.filter(node => node.tag === "a" && node.href).slice(1, 7);
    const tiles = footer.locator(".footer-tile");
    await expect(tiles).toHaveCount(sourceTiles.length);
    for (const [index, tile] of sourceTiles.entries()) {
      const source = relative(tile.rect, sourceFooter);
      const actual = relative((await tiles.nth(index).boundingBox())!, actualFooter);
      measures.push({ name: tile.text, source, actual, delta: maxDelta(source, actual) });
    }
    const frames = contact.locator(".home-contact-ticker-track > div");
    const originalFrames = tail.filter(node => node.name === "Primary").slice(0, 9);
    await expect(frames).toHaveCount(originalFrames.length);
    const firstOriginalFrame = originalFrames[0]!.rect;
    const firstFrame = (await frames.first().boundingBox())!;
    for (const [index, frame] of originalFrames.entries()) {
      const source = relative(frame.rect, firstOriginalFrame);
      const actual = relative((await frames.nth(index).boundingBox())!, firstFrame);
      measures.push({ name: "ticker frame " + (index + 1), source, actual, delta: maxDelta(source, actual) });
    }
    await writeFile(path.join(output, "geometry.json"), JSON.stringify({ measures, flow }, null, 2));
    for (const item of measures) expect.soft(item.delta, item.name).toBeLessThanOrEqual(1);

    if (width === 1920 || width === 390) {
      const item = referenceManifest.captures.find(image => image.route === "/" && image.width === width && image.state === "revealed-full-page");
      const reference = verifyReference(item!);
      const style = ".site-header, nextjs-portal { visibility: hidden; }";
      for (const [name, source, locator] of [["contact", sourceContact, contact], ["footer", sourceFooter, footer]] as const) {
        const bottom = name === "contact" ? sourceFooter.y : source.y + source.height;
        await sharp(reference).extract({ left: 0, top: Math.round(source.y), width, height: Math.round(bottom - source.y) })
          .toFile(path.join(output, name + "-audit-reference.png"));
        const bounds = (await locator.boundingBox())!;
        const preview = await locator.screenshot({ style, animations: "disabled" });
        await sharp(preview).extract({ left: 0, top: 0, width, height: Math.round(name === "contact" ? actualFooter.y - actualContact.y : bounds.height) })
          .toFile(path.join(output, name + "-preview.png"));
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ fullPage: true, path: path.join(output, "homepage.png"), animations: "disabled", style: "nextjs-portal { visibility: hidden; }" });
    }
  });
}
