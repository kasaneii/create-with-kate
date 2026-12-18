import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { expect, test } from "@playwright/test";
import { referenceManifest, referenceViewports, verifyReference } from "../helpers/references";

// Static reference geometry must exclude the initial GSAP transforms.
test.use({ reducedMotion: "reduce" });

interface ReferenceNode {
  name: string | null;
  tag: string;
  text: string;
  rect: { x: number; y: number; width: number; height: number };
}

for (const viewport of referenceViewports) {
  test("Phase 4A section comparison at " + viewport.width + "px", async ({ page }) => {
    const { width, height } = viewport;
    await page.setViewportSize(viewport);
    const output = path.resolve(".git/phase6b1/geometry", String(width));
    await mkdir(output, { recursive: true });
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);

    const evidence = JSON.parse(await readFile("docs/migration/evidence/viewports/home/" + width + ".json", "utf8")) as { nodes: ReferenceNode[] };
    const hero = evidence.nodes.findIndex(node => node.name === "Hero" && node.tag === "section");
    const intro = evidence.nodes.findIndex(node => node.name === "Intro");
    const introReference = evidence.nodes[intro];
    if (hero < 0 || !introReference) throw new Error("Missing homepage section evidence");
    const heroNodes = evidence.nodes.slice(hero, intro);
    const introNodes = evidence.nodes.slice(intro);
    const targets = [
      [".home-hero", evidence.nodes[hero]],
      [".home-title", heroNodes.find(node => node.tag === "p" && node.text === "Create with Kate")],
      [".home-statement", heroNodes.find(node => node.tag === "p" && node.text.startsWith("Transforming"))],
      [".home-hero-art", heroNodes.find(node => node.name === "Gradient 1 1")],
      [".home-intro", introReference],
      [".home-years", introNodes.find(node => node.tag === "h2" && node.text === "3")],
      ["#home-intro-title", introNodes.find(node => node.tag === "h1" && node.text === "Years of Experience")],
      [".home-biography", introNodes.find(node => node.tag === "h1" && node.text.trim().startsWith("Blending"))],
      [".home-disciplines", introNodes.find(node => node.name === "Service Pills")],
    ] as const;

    const measurements = [];
    for (const [selector, source] of targets) {
      const actual = await page.locator(selector).boundingBox();
      if (!source || !actual) throw new Error("Missing measurement for " + selector);
      const delta = { x: actual.x - source.rect.x, y: actual.y - source.rect.y, width: actual.width - source.rect.width, height: actual.height - source.rect.height };
      measurements.push({ selector, source: source.rect, actual, delta });
    }
    const pillsStart = introNodes.findIndex(node => node.name === "Service Pills");
    const pillsSource = introNodes.slice(pillsStart + 1, pillsStart + 43).filter(node => node.name === "Container");
    const pills = page.locator(".home-disciplines .discipline-tag");
    await expect(pills).toHaveCount(pillsSource.length);
    const pillMeasurements = [];
    for (const [index, source] of pillsSource.entries()) {
      const actual = (await pills.nth(index).boundingBox())!;
      const delta = { x: actual.x - source.rect.x, y: actual.y - source.rect.y, width: actual.width - source.rect.width, height: actual.height - source.rect.height };
      expect(actual.x).toBeGreaterThanOrEqual(0);
      expect(actual.x + actual.width).toBeLessThanOrEqual(width);
      const narrowWrap = width === 320 && source.text.startsWith("No-Code Builder");
      const afterNarrowWrap = width === 320 && index > 11;
      if (!narrowWrap) {
        expect(Math.max(Math.abs(delta.x), Math.abs(delta.width), Math.abs(delta.height)), source.text).toBeLessThanOrEqual(1);
        if (!afterNarrowWrap) expect(Math.abs(delta.y), source.text).toBeLessThanOrEqual(1);
      }
      pillMeasurements.push({ label: source.text, source: source.rect, actual, delta });
    }
    const thumbnailMeasurements = [];
    if (width >= 1728) {
      const thumbs = page.locator(".home-hero-projects img");
      const sourceThumbs = heroNodes.filter(node => node.name === "small");
      await expect(thumbs).toHaveCount(sourceThumbs.length);
      for (const [index, source] of sourceThumbs.entries()) {
        const actual = (await thumbs.nth(index).boundingBox())!;
        const axes = ["x", "y", "width", "height"] as const;
        expect(Math.max(...axes.map(axis => Math.abs(actual[axis] - source.rect[axis])))).toBeLessThanOrEqual(1);
        thumbnailMeasurements.push({ source: source.rect, actual });
      }
    }
    await writeFile(path.join(output, "geometry.json"), JSON.stringify({ sections: measurements, pills: pillMeasurements, thumbnails: thumbnailMeasurements }, null, 2));
    const capture = (state: string) => referenceManifest.captures.find(item => item.route === "/" && item.width === width && item.state === state)!;
    const heroSource = verifyReference(capture("settled-above-fold"));
    const introSource = verifyReference(capture("revealed-full-page"));
    await sharp(heroSource).extract({ left: 0, top: 0, width, height }).toFile(path.join(output, "hero-source.png"));
    await sharp(introSource).extract({ left: 0, top: height, width, height: Math.round(introReference.rect.height) }).toFile(path.join(output, "intro-source.png"));

    await page.locator(".home-hero").screenshot({ path: path.join(output, "hero-preview.png"), style: "nextjs-portal { visibility: hidden; }" });
    await page.locator(".home-intro").screenshot({ path: path.join(output, "intro-preview.png"), style: ".site-header, nextjs-portal { visibility: hidden; }" });
    await expect(page.getByRole("heading", { name: "Create with Kate" })).toBeVisible();
    await expect(page.locator("main > section").nth(0)).toHaveAttribute("aria-labelledby", "home-title");
    await expect(page.locator("main > section").nth(1)).toHaveAttribute("aria-labelledby", "home-intro-title");
    await expect(page.locator(".home-disciplines li")).toHaveCount(14);
    await expect(page.locator(".home-hero-projects")).toBeVisible({ visible: width >= 1728 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    for (const target of measurements.filter(row => width !== 320 || ![".home-intro", ".home-disciplines"].includes(row.selector))) {
      expect(Math.max(...Object.values(target.delta).map(Math.abs)), target.selector).toBeLessThanOrEqual(1);
    }
  });
}
