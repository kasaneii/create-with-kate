import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { expect, test } from "@playwright/test";
import { referenceManifest, referenceViewports, verifyReference } from "../helpers/references";
import { sharedCtaExpectation } from "../helpers/shared-cta";

// Compare stationary layout separately from the reversible project transforms.
test.use({ reducedMotion: "reduce" });

type Rect = { x: number; y: number; width: number; height: number };
type Node = { name: string | null; tag: string; text: string; rect: Rect; style: { transform: string; lineHeight: string } };

const batchOne = [
  "/work/pruvia-marketing",
  "/work/riceville-autobody-trailer-llc",
  "/work/jaruda-aesthetics",
  "/work/sevendollarsites"
] as const;
const batchTwo = [
  "/work/the-builder-brand",
  "/work/twlvone",
  "/work/pink-parlour",
  "/work/maxsupport"
] as const;
const batchThree = ["/work/lumenvoice", "/work/techsourcify", "/case-study/molly", "/case-study/oh-japan"] as const;
const batches = { phase5c1: batchOne, phase5c2: batchTwo, phase5c3: batchThree };
const routes = ["/work/alex-carter", "/case-study/upcountry-manpower-agency", ...batchOne, ...batchTwo, ...batchThree] as const;

for (const route of routes) {
  const key = route.slice(1).replace("/", "--");
  const work = route.startsWith("/work/");
  const batch = Object.entries(batches).find(([, pages]) => pages.some(item => item === route))?.[0];
  for (const viewport of referenceViewports) {
    const { width } = viewport;
    test(key + " at " + width + "px", async ({ page }) => {
      const capture = referenceManifest.captures.find(item => item.route === route && item.width === width && item.state === "revealed-full-page");
      if (!capture) throw new Error("Missing original capture");
      const reference = verifyReference(capture);
      const audit = JSON.parse(await readFile("docs/migration/evidence/viewports/" + key + "/" + width + ".json", "utf8")) as {
        nodes: Node[];
        scroll: { width: number; height: number };
      };
      const output = path.join(".git", "phase6e2", "visual", key, String(width));
      await mkdir(output, { recursive: true });
      await page.setViewportSize({ width, height: capture.height });
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const viewportSize = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight }));
      expect(viewportSize.width).toBe(width);
      const nodes = audit.nodes;
      const find = (name: string) => nodes.find(node => node.name === name);
      const related = find("More projects")!;
      const relatedShift = Number(related.style.transform.split(",").at(-1)?.replace(")", "")) || 0;
      const ctaIndex = nodes.findIndex(node => node.name === "CTA");
      const footer = nodes.slice(ctaIndex).find(node => node.text?.startsWith("Create with Kate"));
      const locators = [
        ["title", "#project-title", nodes.find(node => node.tag === "h1"), 0],
        ["core", ".detail-core", find("Core Info"), 0],
        ["related", ".detail-related", related, -relatedShift],
        ["contact", ".home-contact", find("CTA"), 0],
        ["footer", ".site-footer", footer, 0],
        ...(work && batch ? [["project navigation", ".detail-project-nav", find("Navigations"), -relatedShift]] as const : []),
        ...(work ? [
          ["panel", ".detail-work-panel", find("Details"), 0],
          ["cover", ".detail-media-cover", find("Full"), 0],
          ["overview", ".detail-work-overview", find("Project description"), 0],
          ["outcome grid", ".detail-outcomes", find("Project info"), 0],
          ["gallery", ".detail-gallery", find("Gallery"), 0],
        ] as const : [
          ["hero", ".detail-case-hero", find("Hero"), 0],
          ["case overview", ".detail-editorial-overview", find("Overview"), 0],
          ["case panel", ".detail-case-panel", find("Details"), 0],
          ["opening", ".detail-gallery:first-child", find("Collection 1"), 0],
          ["challenges", ".detail-editorial-feature:first-of-type", find("Challenges"), 0],
          ["closing", ".detail-gallery:nth-child(3)", find("Collection 2"), 0],
          ["final", ".detail-editorial-feature:last-child", find("Final thoughts"), 0],
        ] as const),
      ] as const;
      const measures = [];
      // D080: the CTA and the footer after it follow the approved homepage CTA.
      // D081: every project route uses the listing variant, referenced to the source /work CTA.
      const sharedCta = sharedCtaExpectation(width, find("CTA")!.rect, "work");
      for (const [name, selector, sourceNode, offset] of locators) {
        if (!sourceNode) throw new Error("Missing source " + name);
        const actual = await page.locator(selector).boundingBox();
        if (!actual) throw new Error("Missing implementation " + name);
        const source = name === "contact" ? sharedCta.contact : name === "footer" ? sharedCta.footer : sourceNode.rect;
        measures.push({ name, source, actual, delta: { x: actual.x - source.x, y: actual.y - source.y - offset, width: actual.width - source.width, height: actual.height - source.height } });
      }
      const relatedIndex = nodes.indexOf(related);
      const links = nodes.slice(relatedIndex, ctaIndex).filter(node => node.tag === "a" && node.rect.height > 200);
      for (const [i, node] of links.entries()) {
        const actual = (await page.locator(".detail-related .listing-card-link").nth(i).boundingBox())!;
        const source = node.rect;
        measures.push({ name: "related card " + (i + 1), source, actual, delta: { x: actual.x - source.x, y: actual.y - source.y + relatedShift, width: actual.width - source.width, height: actual.height - source.height } });
      }
      const media = page.locator(".detail-media");
      if (work) {
        const galleryFrames = nodes.slice(0, relatedIndex).filter(node => ["Full", "2 col", "BG"].includes(node.name ?? ""));
        const frames = [0, 1, 2, 4, 5, 6];
        for (const [i, frame] of frames.entries()) {
          const sourceNode = galleryFrames[i];
          if (!sourceNode) throw new Error("Missing work frame " + i);
          const actual = (await media.nth(frame).boundingBox())!;
          const source = sourceNode.rect;
          const isPair = sourceNode.name === "2 col";
          measures.push({ name: "gallery frame " + (i + 1), source, actual, delta: { x: actual.x - source.x, y: actual.y - source.y, width: actual.width - (isPair ? (source.width - 24) / 2 : source.width), height: actual.height - source.height } });
        }
      }
      // D062 and D063 approve readable two-line titles at these widths.
      const titleReflow = (
        ((route === "/work/maxsupport" || route === "/work/lumenvoice") && width === 320)
        || (route === "/work/techsourcify" && width <= 390)
      ) ? 48 : 0;
      for (const { name, delta } of measures) {
        expect(Math.abs(delta.x), name + " left edge").toBeLessThanOrEqual(1);
        expect(Math.abs(delta.width), name + " width").toBeLessThanOrEqual(1);
        const title = name === "title";
        expect(Math.abs(delta.y - (title ? 0 : titleReflow)), name + " top edge").toBeLessThanOrEqual(1);
        expect(Math.abs(delta.height - (title ? titleReflow : 0)), name + " height").toBeLessThanOrEqual(1);
      }
      const copyTargets: [name: string, selector: string, source: Node | undefined][] = work ?
        ["Project Overview", "Problem", "Solution", "Impact"].map((label, index) => {
          const labelIndex = nodes.findIndex(node => node.tag === "p" && node.text === label);
          if (labelIndex < 0) throw new Error("Missing audited label " + label);
          const value = nodes.slice(labelIndex + 1).find(node => node.tag === "p");
          return [label, index === 0 ? ".detail-work-overview > p" : ".detail-outcomes dd", value];
        }) : [
          ["Overview", ".detail-editorial-overview"],
          ["Challenges", ".detail-editorial-feature:first-of-type"],
          ["Final thoughts", ".detail-editorial-feature:last-child"],
        ].flatMap(([name, selector]): [string, string, Node | undefined][] => {
          const start = nodes.findIndex(node => node.name === name);
          const group = nodes.slice(start, start + 12);
          return [
            [name + " lead", selector + " .detail-editorial-lead", group.find(node => node.tag === "h3")],
            [name + " body", selector + " .detail-editorial-copy > p:not(.detail-editorial-lead)", group.find(node => node.tag === "p" && node.text.length > 100)],
          ];
        });
      const textMeasures = [];
      for (const [name, selector, source] of copyTargets) {
        if (!source) throw new Error("Missing audited text " + name);
        const prefix = source.text.slice(0, 100);
        const actual = await page.locator(selector).filter({ hasText: prefix }).evaluate(el => {
          const { width, height } = el.getBoundingClientRect();
          return { width, height, lineHeight: parseFloat(getComputedStyle(el).lineHeight) };
        });
        const expectedLines = Math.round(source.rect.height / parseFloat(source.style.lineHeight));
        const actualLines = Math.round(actual.height / actual.lineHeight);
        expect(actualLines, name + " line count").toBe(expectedLines);
        expect(Math.abs(actual.width - source.rect.width), name + " text width").toBeLessThanOrEqual(1);
        expect(Math.abs(actual.height - source.rect.height), name + " text height").toBeLessThanOrEqual(1);
        textMeasures.push({ name, source: { ...source.rect, lines: expectedLines }, actual: { ...actual, lines: actualLines } });
      }
      const facts = await page.locator(".detail-core > div").first().boundingBox();
      const core = measures.find(item => item.name === "core");
      expect(facts!.width).toBeLessThanOrEqual(core!.actual.width);
      await writeFile(path.join(output, "geometry.json"), JSON.stringify({
        width, sourcePage: audit.scroll, viewportSize, relatedShift, titleReflow, measures, textMeasures,
      }, null, 2));
      const compare = width === 1920 || width === 390 || titleReflow > 0 || (route === "/work/pink-parlour" && width === 375);
      if (compare || (route === "/case-study/upcountry-manpower-agency" && width < 810)) {
        const preview = await page.screenshot({ fullPage: true, style: "nextjs-portal { visibility: hidden; }" });
        await writeFile(path.join(output, "preview.png"), preview);
        if (route === "/case-study/upcountry-manpower-agency" && width < 810) {
          const original = await sharp(reference).metadata();
          const height = Math.min(capture.height, original.height);
          const [before, after] = await Promise.all([
            sharp(reference).extract({ left: 0, top: 0, width: original.width, height }).png().toBuffer(),
            sharp(preview).extract({ left: 0, top: 0, width, height }).png().toBuffer(),
          ]);
          await sharp({ create: { width: original.width + width + 8, height, channels: 3, background: "#e2e2e7" } })
            .composite([{ input: before, left: 0, top: 0 }, { input: after, left: original.width + 8, top: 0 }])
            .png().toFile(path.join(output, "overflow-before-after.png"));
        }
        if (compare) {
          const scale = Math.min(1, 650 / width);
          const column = async (input: string | Buffer) => {
            const image = sharp(input);
            const { width: imageWidth } = await image.metadata();
            return image.resize(Math.round(scale * imageWidth)).png().toBuffer({ resolveWithObject: true });
          };
          const [left, right] = await Promise.all([column(reference), column(preview)]);
          await sharp({ create: { width: left.info.width + right.info.width + 8, height: Math.max(left.info.height, right.info.height), channels: 3, background: "#e2e2e7" } })
            .composite([{ input: left.data, left: 0, top: 0 }, { input: right.data, left: left.info.width + 8, top: 0 }])
            .png().toFile(path.join(output, "comparison.png"));
        }
      }
    });
  }
}
