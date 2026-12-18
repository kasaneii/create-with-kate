import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { expect, test } from "@playwright/test";
import { referenceManifest, referenceViewports, verifyReference } from "../helpers/references";

// Geometry references use the resting frame, separate from scrubbed samples.
test.use({ reducedMotion: "reduce" });

interface Rect { x: number; y: number; width: number; height: number }
interface ReferenceNode { name: string | null; tag: string; text: string; href: string | null; rect: Rect }

const sections = [
  { selector: ".home-showreel", sourceName: "Showreel", file: "showreel" },
  { selector: ".home-work-history", sourceName: "Work History", file: "work-history" },
  { selector: ".home-recent", sourceName: "Works-Section", file: "recent-works" },
] as const;

function offset(actual: Rect, original: Rect, actualSection: Rect, sourceSection: Rect) {
  return {
    x: actual.x - actualSection.x - (original.x - sourceSection.x),
    y: actual.y - actualSection.y - (original.y - sourceSection.y),
    width: actual.width - original.width,
    height: actual.height - original.height,
  };
}

for (const viewport of referenceViewports) {
  test("Phase 4B section geometry at " + viewport.width + "px", async ({ page }) => {
    const { width } = viewport;
    await page.setViewportSize(viewport);
    const output = path.resolve(".git/phase6c/geometry", String(width));
    await mkdir(output, { recursive: true });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(page.locator("main > section:nth-of-type(-n+5)")).toHaveCount(5);

    const data = JSON.parse(await readFile("docs/migration/evidence/viewports/home/" + width + ".json", "utf8")) as { nodes: ReferenceNode[] };
    const capture = referenceManifest.captures.find(item => item.route === "/" && item.width === width && item.state === "revealed-full-page");
    if (!capture) throw new Error("Missing reference screenshot");
    const reference = verifyReference(capture);
    const measurements = [];
    for (const section of sections) {
      const index = data.nodes.findIndex(node => node.name === section.sourceName);
      const source = data.nodes[index]?.rect;
      const loc = page.locator(section.selector);
      const actual = await loc.boundingBox();
      if (!source || !actual) throw new Error("Missing section evidence");
      const approvedOffset = width === 320 ? 20.796875 : 0;
      expect(Math.max(Math.abs(actual.width - source.width), Math.abs(actual.height - source.height), Math.abs(actual.y - source.y - approvedOffset)), section.sourceName).toBeLessThanOrEqual(1);
      const children = [];
      if (section.file === "showreel") {
        const src = data.nodes.slice(index, index + 10).find(node => node.name === "Video Container");
        const frame = await loc.locator(".home-showreel-frame").boundingBox();
        if (!src || !frame) throw new Error("Missing Showreel frame");
        const delta = offset(frame, src.rect, actual, source);
        expect(Math.max(...Object.values(delta).map(Math.abs))).toBeLessThanOrEqual(1);
        children.push({ label: "frame", delta });
      } else {
        const limit = data.nodes.findIndex((node, i) => i > index && node.name === (section.file === "work-history" ? "Works-Section" : "Services section"));
        const audited = data.nodes.slice(index, limit);
        const sourceRows = section.file === "work-history"
          ? audited.filter(node => ["Phone", "Desktop", "Tablet"].includes(node.name ?? ""))
          : audited.filter(node => node.tag === "a" && node.href?.includes("/work/") && node.text.trim() === "");
        const previewRows = loc.locator(section.file === "work-history" ? ".home-history-row" : ".home-recent-frame");
        await expect(previewRows).toHaveCount(sourceRows.length);
        for (const [i, original] of sourceRows.entries()) {
          const box = await previewRows.nth(i).boundingBox();
          if (!box) throw new Error("Missing row or media frame");
          const delta = offset(box, original.rect, actual, source);
          expect(Math.max(...Object.values(delta).map(Math.abs)), section.sourceName + " " + i).toBeLessThanOrEqual(1);
          children.push({ label: "row " + (i + 1), delta });
        }
      }
      measurements.push({ file: section.file, source, actual, children });
    }
    if (width === 1920 || width === 390) {
      for (const [index, { file, source }] of measurements.entries()) {
        await sharp(reference).extract({ left: 0, top: Math.round(source.y), width, height: Math.round(source.height) })
          .toFile(path.join(output, file + "-reference.png"));
        await page.locator(sections[index]!.selector).screenshot({ path: path.join(output, file + "-preview.png"), style: ".site-header, nextjs-portal { visibility: hidden; }" });
      }
    }
    await writeFile(path.join(output, "geometry.json"), JSON.stringify(measurements, null, 2));
  });
}
