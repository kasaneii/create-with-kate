import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { expect, test } from "@playwright/test";
import { referenceManifest, referenceViewports, verifyReference } from "../helpers/references";
import { sharedCtaExpectation } from "../helpers/shared-cta";

// Measure the untransformed frames independently of entrance progress.
test.use({ reducedMotion: "reduce" });

type Rect = { x: number; y: number; width: number; height: number };
type AuditNode = { tag: string; name: string | null; href: string | null; text: string; rect: Rect };

for (const route of ["work", "case-study"]) {
  for (const viewport of referenceViewports) {
    const { width } = viewport;
    test(route + " listing geometry at " + width + "px", async ({ page }) => {
      const routePath = "/" + route;
      const output = path.join(".git", "phase6e1", "visual", route, String(width));
      const auditFile = "docs/migration/evidence/viewports/" + route + "/" + width + ".json";
      const audit = JSON.parse(await readFile(auditFile, "utf8")) as { nodes: AuditNode[]; scroll: { height: number } };
      const capture = referenceManifest.captures.find(item => item.route === routePath && item.width === width && item.state === "revealed-full-page");
      if (!capture) throw new Error("Missing original listing comparison");
      const reference = verifyReference(capture);
      await mkdir(output, { recursive: true });
      await page.setViewportSize({ width: capture.width, height: capture.height });
      await page.goto(routePath);
      await page.evaluate(() => document.fonts.ready);

      const measures: { name: string; actual: Rect; source: Rect; delta: Rect }[] = [];
      const measure = (name: string, actual: Rect | null, source?: AuditNode, expected?: Rect) => {
        if (!actual || !source) throw new Error("Missing geometry for " + name);
        const r = expected ?? source.rect;
        measures.push({ name, source: r, actual, delta: {
          x: actual.x - r.x, y: actual.y - r.y, width: actual.width - r.width, height: actual.height - r.height,
        } });
      };
      const contact = audit.nodes.findIndex(node => node.name === "CTA");
      const footer = audit.nodes.slice(contact).find(node => node.text?.startsWith("Create with Kate"));
      // D080: the CTA and the footer after it follow the approved shared CTA; Phase 7A.2
      // gives both listings the source /work framing of it.
      const sharedCta = sharedCtaExpectation(width, audit.nodes[contact]!.rect, "work");
      for (const [name, locator, node] of [
        ["hero", ".listing-hero", audit.nodes.find(el => el.name === "Hero")],
        ["heading", ".listing-hero h1", audit.nodes.find(el => el.tag === "h1")],
        ["listing", ".listing-projects", audit.nodes.find(el => el.name === (route === "work" ? "Works" : "Case Studies"))],
        ["contact", ".home-contact", audit.nodes[contact]],
        ["footer", ".site-footer", footer],
      ] as const) {
        measure(name, await page.locator(locator).boundingBox(), node, name === "contact" ? sharedCta.contact : name === "footer" ? sharedCta.footer : undefined);
      }

      const sourceIndexes = audit.nodes.flatMap((node, index) => node.tag === "a" && node.href?.includes(".website/" + route + "/") ? [index] : []);
      const cards = page.locator(".listing-card-link");
      await expect(cards).toHaveCount(sourceIndexes.length);
      for (const [i, start] of sourceIndexes.entries()) {
        const card = cards.nth(i);
        const source = audit.nodes[start]!;
        const slug = new URL(source.href!).pathname.split("/").at(-1)!;
        await expect(card).toHaveAttribute("href", new URL(source.href!).pathname + new URL(source.href!).hash);
        measure(slug, await card.boundingBox(), source);
        const children = audit.nodes.slice(start + 1, sourceIndexes[i + 1] ?? contact);
        for (const [selector, dataName] of route === "work"
          ? [[".listing-work-media", "Top"], [".listing-work-preview", "Inner Video"]]
          : [[".listing-case-primary", "241shots so"]]) {
          measure(slug + " " + dataName, await card.locator(selector!).boundingBox(), children.find(node => node.name === dataName));
        }
        if (route === "case-study" && width >= 810) {
          const artwork = children.filter(node => node.tag === "img" && node.rect.width >= 200);
          measure(slug + " side artwork", await card.locator(".listing-case-side").boundingBox(), artwork[1]);
          if (width >= 1728) {
            measure(slug + " widescreen video", await card.locator(".listing-case-secondary").boundingBox(), children.find(node => node.name === "Inner Video"));
          }
        }
      }
      const geometry = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight }));
      expect(geometry.width).toBe(width);
      await writeFile(path.join(output, "geometry.json"), JSON.stringify({ viewport, originalPageHeight: audit.scroll.height, pageHeight: geometry.height, measures }, null, 2));
      if (width === 1920 || width === 390) {
        const preview = await page.screenshot({ fullPage: true, style: "nextjs-portal { visibility: hidden; }" });
        await writeFile(path.join(output, "preview.png"), preview);
        const column = (input: string | Buffer) => sharp(input).resize(Math.min(width, 620)).png().toBuffer({ resolveWithObject: true });
        const [left, right] = await Promise.all([column(reference), column(preview)]);
        await sharp({ create: { width: left.info.width + right.info.width + 8, height: Math.max(left.info.height, right.info.height), channels: 3, background: "#e2e2e7" } })
          .composite([{ input: left.data, left: 0, top: 0 }, { input: right.data, left: left.info.width + 8, top: 0 }])
          .png().toFile(path.join(output, "comparison.png"));
      }
      for (const item of measures) {
        expect.soft(Math.max(...Object.values(item.delta).map(Math.abs)), item.name).toBeLessThanOrEqual(1);
      }
    });
  }
}
