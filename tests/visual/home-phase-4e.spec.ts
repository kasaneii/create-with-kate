import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { expect, test } from "@playwright/test";
import { referenceManifest, referenceViewports, verifyReference } from "../helpers/references";

interface Rect { x: number; y: number; width: number; height: number }
interface AuditNode { name: string | null; tag: string; text: string; rect: Rect; style: { transform: string } }

const sections = [
  ["Hero", ".home-hero"],
  ["Intro", ".home-intro"],
  ["Showreel", ".home-showreel"],
  ["Work History", ".home-work-history"],
  ["Works-Section", ".home-recent"],
  ["Services section", ".home-services"],
  ["Tech Stack", ".home-technology"],
  ["Testimonial", ".home-testimonials"],
  ["CTA", ".home-contact"],
  ["Footer", ".site-footer"],
] as const;

for (const viewport of referenceViewports) {
  test("assembled homepage comparison at " + viewport.width + "px", async ({ page }) => {
    const { width } = viewport;
    await page.setViewportSize(viewport);
    const output = path.resolve(".git/phase6b1/assembly", String(width));
    await mkdir(output, { recursive: true });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.locator("main img").evaluateAll(nodes => Promise.all(nodes.map(node => {
      const image = node as HTMLImageElement;
      image.loading = "eager";
      return image.decode();
    })));
    const audit = JSON.parse(await readFile("docs/migration/evidence/viewports/home/" + width + ".json", "utf8")) as {
      scroll: { height: number; width: number };
      nodes: AuditNode[];
    };
    const footerStart = audit.nodes.findIndex(node => node.name === "CTA");
    const footer = audit.nodes.slice(footerStart).find(node => node.text?.startsWith("Create with Kate"));
    await expect(page.getByRole("banner")).toHaveCSS("transform", "none");
    await expect(page.locator(".home-loader")).toBeHidden();
    await expect(page.locator(".home-statement")).toHaveCSS("transform", "none");
    const header = await page.getByRole("banner").boundingBox();
    const referenceHeader = audit.nodes[0]?.rect;
    expect(header?.height).toBe(referenceHeader?.height);
    expect(header?.width).toBe(width);
    const measures = [];
    for (const [name, selector] of sections) {
      const original = name === "Footer" ? footer : audit.nodes.find(node => node.name === name);
      const actual = await page.locator(selector).boundingBox();
      if (!original || !actual) throw new Error("Missing evidence for " + name);
      const source = original.rect;
      const sourceTransformY = name === "Tech Stack" ? Number(original.style.transform.match(/,\s*(-?\d+(?:\.\d+)?)\)$/)?.[1] ?? 0) : 0;
      const approvedIntroWrap = width === 320 && !["Hero", "Intro"].includes(name) ? 20.796875 : 0;
      const approvedCardReflow = width === 320 && ["CTA", "Footer"].includes(name) ? 34.95 : 0;
      const delta = { x: actual.x - source.x, y: actual.y - source.y, width: actual.width - source.width, height: actual.height - source.height };
      const baselineYDelta = delta.y + sourceTransformY - approvedIntroWrap - approvedCardReflow;
      expect(Math.abs(delta.x), name + " horizontal position").toBeLessThanOrEqual(1);
      expect(Math.abs(delta.width), name + " width").toBeLessThanOrEqual(1);
      expect.soft(Math.abs(baselineYDelta), name + " baseline top").toBeLessThanOrEqual(1);
      if (!(width === 320 && ["Intro", "Testimonial"].includes(name))) {
        expect.soft(Math.abs(delta.height), name + " height").toBeLessThanOrEqual(1);
      }
      measures.push({ name, source, actual, delta, sourceTransformY, baselineYDelta });
    }
    const sourceTicker = audit.nodes.find(node => node.name === "Ticker-Section");
    const actualTicker = await page.locator(".home-recent-ticker").boundingBox();
    if (width === 1920) {
      expect(sourceTicker).toBeDefined();
      expect(Math.abs(actualTicker!.height - sourceTicker!.rect.height)).toBeLessThanOrEqual(1);
      const start = audit.nodes.indexOf(sourceTicker!);
      const sourceFrames = audit.nodes.slice(start, audit.nodes.findIndex(node => node.name === "Services section")).filter(node => node.name === "Card");
      const frames = await page.locator(".home-recent-ticker-frame").evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()));
      expect(frames).toHaveLength(sourceFrames.length);
      for (const [i, { rect }] of sourceFrames.entries()) {
        const frame = frames[i];
        expect(Math.abs(frame.x - rect.x)).toBeLessThanOrEqual(1);
        expect(Math.abs(frame.y - actualTicker!.y - (rect.y - sourceTicker!.rect.y))).toBeLessThanOrEqual(1);
        expect(Math.abs(frame.width - rect.width)).toBeLessThanOrEqual(1);
        expect(Math.abs(frame.height - rect.height)).toBeLessThanOrEqual(1);
      }
    } else {
      expect(actualTicker).toBeNull();
    }
    const pageSize = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight }));
    expect(pageSize.width).toBe(width);
    const report = {
      viewport,
      dpr: referenceManifest.dpr,
      sourcePage: audit.scroll,
      actualPage: pageSize,
      pageDelta: pageSize.height - audit.scroll.height,
      sourceFooterTail: audit.scroll.height - (footer!.rect.y + footer!.rect.height),
      sourceTicker: sourceTicker?.rect,
      actualTicker,
      header: { source: referenceHeader, actual: header },
      sections: measures,
    };
    const preview = path.join(output, "homepage.png");
    await page.screenshot({ path: preview, fullPage: true, style: "nextjs-portal { visibility: hidden; }" });
    const ref = referenceManifest.captures.find(item => item.route === "/" && item.width === width && item.state === "revealed-full-page");
    if (!ref) throw new Error("No settled screenshot at " + width);
    const source = verifyReference(ref);
    const comparisonColumn = (file: string) => sharp(file).resize(Math.min(480, width)).png().toBuffer({ resolveWithObject: true });
    const [left, right] = await Promise.all([comparisonColumn(source), comparisonColumn(preview)]);
    const gutter = 8;
    await sharp({ create: { width: left.info.width + right.info.width + gutter, height: Math.max(left.info.height, right.info.height), channels: 3, background: "#e2e2e7" } })
      .composite([{ input: left.data, left: 0, top: 0 }, { input: right.data, left: left.info.width + gutter, top: 0 }])
      .png().toFile(path.join(output, "homepage-comparison.png"));
    await writeFile(path.join(output, "geometry.json"), JSON.stringify({ ...report, sourceScreenshotHeight: (await sharp(source).metadata()).height }, null, 2));
  });
}
