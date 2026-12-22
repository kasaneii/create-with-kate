import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { expect, test } from "@playwright/test";
import { referenceManifest, referenceViewports, verifyReference } from "../helpers/references";

type Rect = { x: number; y: number; width: number; height: number };
type AuditNode = { tag: string; name: string | null; text: string; rect: Rect; style: { lineHeight: string } };
type Target = [name: string, selector: string, source: AuditNode | undefined];

const resumeIds = ["intro", "about", "work", "experience", "contract", "education", "skills", "stack", "recommendations", "contact"];

function contactTargets(nodes: AuditNode[]): Target[] {
  const name = (label: string) => nodes.find(node => node.name === label);
  return [
    ["Hero", ".contact-page-hero", name("Hero")],
    ["Top", ".contact-page-top", name("Top")],
    ["Preview", ".contact-page-preview", name("Left")],
    ["Action list", ".contact-page-actions", name("Lists")],
    ["Status", ".contact-page-status", name("L") ?? name("M") ?? name("S")],
    ["Heading", "#contact-page-title", name("Text")],
    ["Graphic", ".contact-page-graphic", name("FAQ")],
    ["Ticker", ".home-contact-ticker", name("Ticker")],
    ["Footer grid", ".footer-grid", nodes.find(node => node.name === "Container" && node.text.startsWith("Create with Kate"))],
    ...nodes.filter(node => node.tag === "a").slice(0, 5).map((node, i): Target => [
      "Contact action " + (i + 1), ".contact-page-actions li:nth-child(" + (i + 1) + ") a", node,
    ]),
  ];
}

function resumeTargets(nodes: AuditNode[]): Target[] {
  const sections = nodes.filter(node => node.tag === "section");
  return [
    ["Resume content", ".resume-content", nodes[0]],
    ...resumeIds.flatMap((id, i): Target[] => [
      [id, ".resume-content > #" + id, sections[i]],
      [id + " content", ".resume-content > #" + id + " > .resume-inner", nodes[nodes.indexOf(sections[i]!) + 2]],
    ]),
    ["Profile", ".resume-profile", nodes.find(node => node.name === "header")],
    ["Portrait", ".resume-portrait", nodes.find(node => node.name === "Photo")],
    ...nodes.filter(node => node.tag === "a" && /^(IEMOP|Pink Parlour|Oh! Japan|LumenVoice)\n/.test(node.text))
      .slice(0, 4).map((node, i): Target => ["Work card " + (i + 1), ".resume-work-card:nth-child(" + (i + 1) + ")", node]),
    ...nodes.filter(node => node.tag === "a" && node.name === "Social Link Normal").map((node, i): Target => [
      "Resume contact action " + (i + 1), ".resume-actions li:nth-child(" + (i + 1) + ") a", node,
    ]),
  ];
}

for (const route of ["/contact", "/resume"] as const) {
  const key = route.slice(1);
  for (const { width, height } of referenceViewports) {
    test(key + " geometry at " + width + "px", async ({ page }) => {
      const capture = referenceManifest.captures.find(item => item.route === route && item.width === width && item.state === "revealed-full-page");
      if (!capture) throw new Error("Missing original for " + route + " " + width);
      const ref = verifyReference(capture);
      const audit = JSON.parse(await readFile("docs/migration/evidence/viewports/" + key + "/" + width + ".json", "utf8")) as {
        nodes: AuditNode[];
        scroll: { width: number; height: number };
      };
      await page.setViewportSize({ width, height });
      // Compare the audited flow boxes without the live Footer release.
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const local = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight }));
      expect(local.width).toBe(width);

      const targets = route === "/contact" ? contactTargets(audit.nodes) : resumeTargets(audit.nodes);
      const measures = await Promise.all(targets.map(async ([name, selector, node]) => {
        if (!node) throw new Error("Missing audited " + name);
        const actual = await page.locator(selector).boundingBox();
        if (!actual) throw new Error("Missing implementation " + name);
        const source = node.rect;
        const delta = { x: actual.x-source.x, y: actual.y-source.y, width: actual.width-source.width, height: actual.height-source.height };
        return { name, source, actual, delta };
      }));
      if (route === "/resume") await expect(page.locator(".site-footer")).toHaveCount(0);
      // Phase 7A.2: without motion the Contact footer keeps its static 170px overlap
      // (the source's top-of-page release state) but no longer reserves 170px of blank
      // space after itself. With motion the page height equals the source exactly
      // (phase-7a2.spec.ts, eleven widths).
      const staticOverlap = route === "/contact" ? 170 : 0;
      expect(Math.abs(local.height - (audit.scroll.height - staticOverlap))).toBeLessThanOrEqual(1);

      const typography = [];
      if (route === "/resume") {
        const about = audit.nodes.filter(node => node.tag === "p" && (node.text.startsWith("I am a Design-Driven") || node.text.startsWith("I don't just build")));
        expect(about).toHaveLength(2);
        for (const [index, source] of about.entries()) {
          const actual = await page.locator(".resume-about-copy p").nth(index).evaluate(el => ({
            height: el.getBoundingClientRect().height,
            lineHeight: parseFloat(getComputedStyle(el).lineHeight),
          }));
          const expectedLines = Math.round(source.rect.height / parseFloat(source.style.lineHeight));
          expect(Math.round(actual.height / actual.lineHeight)).toBe(expectedLines);
          expect(Math.abs(actual.height - source.rect.height)).toBeLessThanOrEqual(1);
          typography.push({ label: "About paragraph " + (index + 1), expectedLines, ...actual });
        }
      }
      const output = path.join(".git", "phase6f", "visual", key, String(width));
      await mkdir(output, { recursive: true });
      await writeFile(path.join(output, "geometry.json"), JSON.stringify({ width, sourcePage: audit.scroll, local, measures, typography }, null, 2));
      for (const measure of measures) {
        for (const [coordinate, value] of Object.entries(measure.delta)) {
          expect(Math.abs(value), measure.name + " " + coordinate).toBeLessThanOrEqual(1);
        }
      }
      if (width === 1920 || width === 390) {
        const preview = await page.screenshot({ fullPage: true, style: "nextjs-portal { visibility: hidden; }" });
        await writeFile(path.join(output, "preview.png"), preview);
        const size = Math.min(650, width);
        const column = (input: string | Buffer) => sharp(input).resize(size).png().toBuffer({ resolveWithObject: true });
        const [left, right] = await Promise.all([column(ref), column(preview)]);
        await sharp({ create: { width: size * 2 + 8, height: Math.max(left.info.height, right.info.height), channels: 3, background: "#e2e2e7" } })
          .composite([{ input: left.data, left: 0, top: 0 }, { input: right.data, left: size + 8, top: 0 }])
          .png().toFile(path.join(output, "comparison.png"));
      }
    });
  }
}
