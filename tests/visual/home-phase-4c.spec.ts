import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { expect, test } from "@playwright/test";
import { referenceManifest, referenceViewports, verifyReference } from "../helpers/references";

test.use({ reducedMotion: "reduce" });

interface Rect { x: number; y: number; width: number; height: number }
interface ReferenceNode { name: string | null; tag: string; href: string | null; rect: Rect }

const sections = [
  { key: "services", source: "Services section", selector: ".home-services", comparisons: [[".home-services-panel", "Services"], [".home-services-list", "Services List"], [".home-service-media", "Image"]] },
  { key: "technology", source: "Tech Stack", selector: ".home-technology", comparisons: [[".home-technology-heading", "Heading"], [".home-tool-link", "a"]] },
  { key: "testimonials", source: "Testimonial", selector: ".home-testimonials", comparisons: [[".home-testimonial-stage", "Sticky"], [".home-testimonial-cards", "Testimonial Cards"], [".home-testimonial-card", "Primary"]] },
] as const;

interface SectionMeasurement {
  key: string;
  source: Rect;
  actual: Rect;
  children: { selector: string; index: number; source: Rect; actual: Rect }[];
}

const relative = (rect: Rect, section: Rect) => ({ ...rect, x: rect.x - section.x, y: rect.y - section.y });

for (const viewport of referenceViewports) {
  test("Phase 4C section comparison at " + viewport.width + "px", async ({ page }) => {
    const { width } = viewport;
    await page.setViewportSize(viewport);
    const output = path.resolve(".git/phase6d/geometry-content", String(width));
    await mkdir(output, { recursive: true });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(page.locator("main > section").nth(7)).toHaveClass("home-testimonials");

    const audit = JSON.parse(await readFile("docs/migration/evidence/viewports/home/" + width + ".json", "utf8")) as { nodes: ReferenceNode[] };
    const starts = sections.map(section => audit.nodes.findIndex(node => node.tag === "section" && node.name === section.source));
    const end = audit.nodes.findIndex(node => node.name === "CTA");
    const result: SectionMeasurement[] = [];
    for (const [i, section] of sections.entries()) {
      const start = starts[i];
      const source = start === undefined ? undefined : audit.nodes[start]?.rect;
      const actual = await page.locator(section.selector).boundingBox();
      if (!source || !actual) throw new Error("Missing section geometry: " + section.key);
      const sourceNodes = audit.nodes.slice(start, starts[i + 1] ?? end);
      const children = [];
      for (const [selector, name] of section.comparisons) {
        const originals = sourceNodes.filter(node => name === "a" ? node.tag === "a" && node.href : node.name === name);
        const locators = page.locator(section.selector).locator(selector);
        await expect(locators).toHaveCount(originals.length);
        for (const [index, original] of originals.entries()) {
          const box = await locators.nth(index).boundingBox();
          if (!box) throw new Error("No preview rect for " + selector);
          children.push({ selector, index, source: relative(original.rect, source), actual: relative(box, actual) });
          if (name === "a") {
            expect(Math.abs(box.width - original.rect.width)).toBeLessThanOrEqual(1);
            expect(Math.abs(box.height - original.rect.height)).toBeLessThanOrEqual(1);
          }
        }
      }
      expect(Math.abs(source.width - actual.width)).toBeLessThanOrEqual(1);
      if (section.key !== "testimonials" || width >= 390) {
        expect(Math.abs(source.height - actual.height), section.key + " height").toBeLessThanOrEqual(1);
      }
      const previous = result.at(-1);
      if (previous) {
        expect(Math.abs(actual.y - previous.actual.y - previous.actual.height), section.key + " baseline boundary").toBeLessThanOrEqual(1);
      }
      result.push({ key: section.key, source, actual, children });
    }
    await writeFile(path.join(output, "geometry.json"), JSON.stringify(result, null, 2));

    if (width === 1920 || width === 390) {
      const item = referenceManifest.captures.find(image => image.route === "/" && image.width === width && image.state === "revealed-full-page");
      if (!item) throw new Error("Missing reference screenshot");
      const reference = verifyReference(item);
      for (const [i, { key, source }] of result.entries()) {
        await sharp(reference).extract({ left: 0, top: Math.round(source.y), width, height: Math.round(source.height) })
          .toFile(path.join(output, key + "-reference.png"));
        await page.locator(sections[i]!.selector).screenshot({ path: path.join(output, key + "-preview.png"), style: ".site-header, nextjs-portal { visibility: hidden; }" });
      }
    }
  });
}
