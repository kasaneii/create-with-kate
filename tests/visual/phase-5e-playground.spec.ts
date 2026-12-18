import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { expect, test } from "../helpers/browser";
import { referenceManifest, referenceViewports, verifyReference } from "../helpers/references";

type Rect = { x: number; y: number; width: number; height: number };
type AuditNode = { tag: string; name: string | null; text: string; rect: Rect; style: { transform: string } };

for (const { width, height } of referenceViewports) {
  test("Playground settled geometry at " + width + "px", async ({ page }) => {
    const route = "/playground";
    const capture = referenceManifest.captures.find(item => item.route === route && item.width === width && item.state === "revealed-full-page");
    if (!capture) throw new Error("Missing original Playground screenshot at " + width);
    const sourceScreenshot = verifyReference(capture);
    const audit = JSON.parse(await readFile("docs/migration/evidence/viewports/playground/" + width + ".json", "utf8")) as {
      timestamp: string;
      nodes: AuditNode[];
      images: { src: string; rect: Rect }[];
    };
    const assetManifest = JSON.parse(await readFile("docs/migration/asset-manifest.json", "utf8")) as {
      assets: { id: string; sourceUrl: string }[];
    };
    const sourceAssets = new Map(assetManifest.assets.map(asset => [asset.sourceUrl, asset.id]));
    const sourceTiles = audit.nodes.filter(node => /^Image \d+$/.test(node.name ?? ""));
    expect(sourceTiles).toHaveLength(audit.images.length);

    await page.setViewportSize({ width, height });
    // Preserve the original displayed minute while letting GSAP advance.
    const time = new Date(audit.timestamp);
    time.setSeconds(0, 0);
    await page.clock.install({ time });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".site-header").evaluate(node => Promise.all(node.getAnimations().map(animation => animation.finished)));
    const field = page.getByRole("region", { name: "Artwork field" });
    const heading = page.getByRole("heading", { name: "Playground" });
    await expect(heading).toHaveCSS("font-weight", "400");
    await expect(heading).toHaveCSS("white-space", "nowrap");
    await expect(heading).toHaveCSS("font-family", /Instrument Serif/i);
    await expect(page.locator(".site-footer")).toHaveCount(0);

    await expect(field).toHaveCSS("transform", "none");
    await field.evaluate(node => Promise.all(node.getAnimations({ subtree: true }).map(animation => animation.finished)));
    const local = await page.evaluate(() => {
      const rect = (node: Element) => {
        const { x, y, width, height } = node.getBoundingClientRect();
        return { x, y, width, height };
      };
      const title = document.querySelector(".playground-title h1")!;
      const style = getComputedStyle(title);
      return {
        document: { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight },
        tiles: Array.from(document.querySelectorAll(".playground-tile"), tile => {
          const media = tile.firstElementChild!;
          return { tile: rect(tile), media: rect(media), asset: media.getAttribute("data-source-asset") };
        }),
        title: { fontSize: parseFloat(style.fontSize), letterSpacing: parseFloat(style.letterSpacing), lineHeight: parseFloat(style.lineHeight) },
      };
    });
    expect(local.document).toEqual({ width, height });
    expect(local.title.letterSpacing / local.title.fontSize).toBeCloseTo(-0.05, 4);
    expect(local.title.lineHeight / local.title.fontSize).toBeCloseTo(1.2, 4);

    const measurements: { name: string; source: Rect; actual: Rect; maxDelta: number }[] = [];
    function compare(name: string, source: Rect, actual: Rect | null | undefined) {
      if (!actual) throw new Error("Missing geometry for " + name);
      const maxDelta = Math.max(Math.abs(actual.x - source.x), Math.abs(actual.y - source.y),
        Math.abs(actual.width - source.width), Math.abs(actual.height - source.height));
      measurements.push({ name, source, actual, maxDelta });
    }
    const translateY = (node: AuditNode) => node.style.transform === "none" ? 0 : Number(node.style.transform.slice(7, -1).split(",")[5]);
    const fieldTop = sourceTiles.find(node => node.rect.x === 0 && node.rect.y > 0 && node.style.transform === "none")!.rect.y;
    compare("Viewport shell", audit.nodes[0]!.rect, await page.locator(".playground-page").boundingBox());
    compare("Viewport field", { ...audit.nodes[0]!.rect, y: fieldTop }, await field.boundingBox());
    compare("Heading", audit.nodes.find(node => node.tag === "p" && node.text === "Playground")!.rect, await heading.boundingBox());
    const menu = page.getByRole("button", { name: "Open menu" });
    const sourceMenu = audit.nodes.find(node => node.name === "Menu Button" && node.rect.y === 21)
      ?? audit.nodes.find(node => node.name === "Menu Button");
    if (sourceMenu) compare("Menu trigger", sourceMenu.rect, await menu.boundingBox());

    const sourceIdentity = audit.nodes.find(node => node.tag === "p" && /^Kate Pearzel(?: - Designer & Developer)?$/.test(node.text))!;
    const identity = page.locator(".header-identity span:visible");
    const locationLabel = page.locator(".header-location > span:first-child");
    const sourceLocation = audit.nodes.find(node => node.tag === "p" && node.text === "Based in PH");
    if (sourceLocation) {
      const clock = audit.nodes.find(node => node.name === "Timezone")!.text.split("\n").at(-1)!;
      await expect(page.locator(".site-header time")).toHaveText(clock);
      compare("Location", sourceLocation.rect, await locationLabel.boundingBox());
    } else {
      await expect(locationLabel).toBeHidden();
    }
    compare("Identity", sourceIdentity.rect, await identity.boundingBox());
    const sourceContact = audit.nodes.find(node => node.tag === "p" && node.text === "GET IN TOUCH");
    const contact = page.locator(".header-contact");
    if (sourceContact) {
      compare("Contact action", sourceContact.rect, await contact.boundingBox());
    } else {
      await expect(contact).toBeHidden();
    }

    let visibleTiles = 0;
    for (const [index, node] of sourceTiles.entries()) {
      const shift = translateY(node);
      const rect = { ...node.rect, y: node.rect.y - shift };
      if (rect.x >= width || rect.x + rect.width <= 0 || rect.y >= height || rect.y + rect.height <= fieldTop) continue;
      visibleTiles++;
      const sourceImage = audit.images[index]!;
      const asset = sourceAssets.get(sourceImage.src.split("?")[0]!);
      const match = local.tiles.find(entry => entry.tile.x === rect.x && entry.tile.y === rect.y);
      expect(match?.asset, "Asset at " + rect.x + ", " + rect.y).toBe(asset);
      compare("Tile " + index, rect, match?.tile);
      compare("Artwork " + index, { ...sourceImage.rect, y: sourceImage.rect.y - shift }, match?.media);
    }
    expect(visibleTiles).toBeGreaterThan(1);

    const output = path.join(".git", "phase6f", "visual", "playground", String(width));
    await mkdir(output, { recursive: true });
    await writeFile(path.join(output, "geometry.json"), JSON.stringify({ width, height, visibleTiles, measurements, title: local.title }, null, 2));
    for (const measure of measurements) expect(measure.maxDelta, measure.name).toBeLessThanOrEqual(1);
    if (width === 1920 || width === 390) {
      const preview = await page.screenshot({ style: "nextjs-portal { visibility: hidden; }" });
      await writeFile(path.join(output, "preview.png"), preview);
      const size = Math.min(650, width);
      const left = await sharp(sourceScreenshot).resize(size).png().toBuffer({ resolveWithObject: true });
      const right = await sharp(preview).resize(size).png().toBuffer();
      await sharp({ create: { width: size * 2, height: left.info.height, channels: 3, background: "#f4f4f7" } })
        .composite([{ input: left.data, left: 0, top: 0 }, { input: right, left: size, top: 0 }])
        .png().toFile(path.join(output, "source-and-preview.png"));
    }
  });
}
