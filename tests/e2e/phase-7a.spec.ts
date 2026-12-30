import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { expect, test } from "../helpers/browser";

// Phase 7A responsive audit regressions. Everything here is browser emulation
// (viewport size, device scale and injected text styles in desktop engines). It is
// not physical-device coverage; real touch, toolbars and safe areas belong to 7B.
const manifest = JSON.parse(readFileSync("docs/migration/route-manifest.json", "utf8")) as { routes: { route: string; status: number }[] };
const routes = manifest.routes.filter(entry => entry.status === 200).map(entry => entry.route);
const projectRoutes = routes.filter(route => /^\/(work|case-study)(\/|$)/.test(route));
const representative = ["/", "/work", "/case-study", "/contact", "/resume", "/playground", "/work/alex-carter", "/case-study/oh-japan"];

// The nine Phase 1 widths are covered by phase-5f. These are the Phase 7A extended
// widths and the widths either side of the source breakpoints (360, 810, 1200, 1728).
const extended = [2560, 1728, 1600, 1536, 1366, 1200, 1023, 834, 820, 810, 809, 767, 600, 480, 414, 360];
const boundaries = [1729, 1727, 1201, 1199, 811, 361, 359];
const height = (width: number) => width >= 1024 ? 1000 : 900;

async function ready(page: Page, route: string) {
  await page.goto(route);
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", /smooth|native/);
  await page.evaluate(() => document.fonts.ready);
}

const documentWidth = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth);

for (const width of [...extended, ...boundaries]) {
  test(`no horizontal overflow, persistent header, blur and CTA variant at ${width}px`, async ({ page, browserName }) => {
    test.setTimeout(240_000);
    expect(routes).toHaveLength(20);
    await page.setViewportSize({ width, height: height(width) });
    // Chromium checks all twenty routes; Firefox and WebKit check the eight templates.
    for (const route of browserName === "chromium" ? routes : representative) {
      await ready(page, route);
      expect.soft(await documentWidth(page), `${route} top`).toBe(width);
      // Run scroll-driven states (reveals, sticky sections, footer release) to the end.
      await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      await page.waitForTimeout(250);
      expect.soft(await documentWidth(page), `${route} end`).toBe(width);
      // D080: the header stays fixed across the full width on every route (after its entrance).
      await expect.poll(() => page.locator(".site-header").evaluate(node => {
        const box = node.getBoundingClientRect();
        return { position: getComputedStyle(node).position, left: Math.round(box.left), right: Math.round(box.right), top: Math.round(box.top) };
      }), `${route} header`).toEqual({ position: "fixed", left: 0, right: width, top: 20 });
      await expect.soft(page.locator('[data-motion-target="viewport-blur"]'), route).toHaveCount(route === "/resume" ? 0 : 1);
      if (projectRoutes.includes(route) || route === "/") {
        await expect.soft(page.locator(".home-contact"), route).toHaveAttribute("data-contact-variant", route === "/" ? "default" : "listing");
      }
    }
  });
}

// Single-line labels: [height of the No-Code pill / height of a one-word pill].
test("the widest Introduction pill keeps one line from 360px and the approved wrap below", async ({ page }) => {
  for (const width of [375, 364, 361, 360, 359, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await ready(page, "/");
    const pills = page.locator(".home-disciplines .discipline-tag");
    // The pills have an entrance: measure them in view, once their transform has settled.
    await pills.last().scrollIntoViewIfNeeded();
    await expect.poll(() => pills.evaluateAll(nodes => nodes.every(node => getComputedStyle(node.parentElement!).transform === "none" && getComputedStyle(node).transform === "none"))).toBe(true);
    const [wide, short] = await Promise.all([
      pills.filter({ hasText: "No-Code Builder" }).evaluate(node => node.getBoundingClientRect()),
      pills.filter({ hasText: "Responsive" }).evaluate(node => node.getBoundingClientRect().height),
    ]);
    if (width >= 360) {
      expect.soft(wide.height, `${width}px`).toBe(short);
      // It may run into the left gutter, as on the source, but never past the viewport.
      expect.soft(wide.left, `${width}px`).toBeGreaterThanOrEqual(10);
    } else {
      // D047: the approved narrow-phone wrap keeps the 16px gutter.
      expect.soft(wide.height, `${width}px`).toBeGreaterThan(short);
      expect.soft(Math.round(wide.left), `${width}px`).toBe(16);
    }
  }
});

test("footer labels stay on one line like the source and keep clear of the tile edge", async ({ page }) => {
  for (const width of [430, 390, 375, 360, 349, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await ready(page, "/contact");
    const labels = await page.locator(".footer-tile").evaluateAll(tiles => tiles.map(tile => {
      const label = tile.firstElementChild as HTMLElement;
      const range = document.createRange();
      range.selectNodeContents(label);
      const text = range.getBoundingClientRect();
      return { name: label.textContent, lines: Math.round(text.height / parseFloat(getComputedStyle(label).lineHeight)), gap: tile.getBoundingClientRect().right - text.right };
    }));
    for (const label of labels) {
      // At 320px only "Peek at my code" is wider than the tile allows; the source lets
      // it overrun the tile there, which is not reproduced.
      const wraps = width === 320 && label.name === "Peek at my code";
      expect.soft(label.lines, `${label.name} at ${width}px`).toBe(wraps ? 2 : 1);
      expect.soft(label.gap, `${label.name} at ${width}px`).toBeGreaterThanOrEqual(8);
    }
  }
});

test("project card titles keep one line down to 359px and never meet the category", async ({ page }) => {
  for (const width of [375, 361, 360, 359, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await ready(page, "/work");
    const meta = await page.locator(".listing-work-meta").evaluateAll(rows => rows.map(row => {
      const title = row.querySelector("h2")!;
      const category = row.querySelector(".listing-work-industry")!;
      const range = document.createRange();
      range.selectNodeContents(title);
      const text = range.getBoundingClientRect();
      return { name: title.textContent, lines: Math.round(text.height / parseFloat(getComputedStyle(title).lineHeight)), gap: category.getBoundingClientRect().left - text.right };
    }));
    expect(meta.length).toBeGreaterThan(0);
    for (const row of meta) {
      if (width >= 359) expect.soft(row.lines, `${row.name} at ${width}px`).toBe(1);
      expect.soft(row.gap, `${row.name} at ${width}px`).toBeGreaterThanOrEqual(8);
    }
  }
});

test("enlarged text spacing does not make Contact scroll sideways", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: height(width) });
    await ready(page, "/contact");
    // WCAG 1.4.12 text spacing. Contact geometry at default settings is covered by
    // the Phase 5D visual and Phase 7A.2 footer checks.
    await page.addStyleTag({ content: "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}" });
    expect.soft(await documentWidth(page), `${width}px`).toBe(width);
    await expect(page.locator(".contact-page-heading h1")).toHaveText("Contact Now");
  }
});

// Landscape phones, short desktop windows and browser zoom (zoom changes the CSS
// viewport: 1280px at 200% and 400% is 640px and 320px at DPR 2 and 4).
const viewports = [
  { width: 844, height: 390, scale: 1 }, { width: 667, height: 375, scale: 1 },
  { width: 1024, height: 600, scale: 1 }, { width: 1440, height: 600, scale: 1 },
  { width: 640, height: 500, scale: 2 }, { width: 320, height: 250, scale: 4 },
];
for (const viewport of viewports) {
  test(`landscape, short and zoomed viewport ${viewport.width}x${viewport.height}@${viewport.scale}: no overflow and a reachable menu`, async ({ browser }) => {
    test.setTimeout(180_000);
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, deviceScaleFactor: viewport.scale });
    const page = await context.newPage();
    for (const route of representative) {
      await ready(page, route);
      expect.soft(await documentWidth(page), route).toBe(viewport.width);
      await page.locator(".menu-trigger").click();
      await expect(page.locator(".menu-close")).toBeFocused();
      // Poll: the menu links have an entrance animation.
      await expect.soft.poll(() => page.locator(".menu-panel").evaluate(panel => {
        const close = document.querySelector(".menu-close")!.getBoundingClientRect();
        const unreachable = [];
        for (const link of panel.querySelectorAll("a")) {
          link.scrollIntoView({ block: "nearest" });
          const box = link.getBoundingClientRect();
          if (box.top < -1 || box.bottom > innerHeight + 1 || box.right > innerWidth + 1 || box.width === 0) unreachable.push(link.textContent);
        }
        return { closeVisible: close.top >= 0 && close.bottom <= innerHeight && close.right <= innerWidth, unreachable };
      }), route).toEqual({ closeVisible: true, unreachable: [] });
      await page.keyboard.press("Escape");
      await expect(page.locator(".menu-trigger")).toBeFocused();
    }
    await context.close();
  });
}

test("the tablet header (810-1199px) shows the source's left identity without location or clock", async ({ page }) => {
  for (const width of [809, 810, 1024, 1199, 1200]) {
    await page.setViewportSize({ width, height: height(width) });
    // The resize can start a width-specific font on the page still open; let it finish before
    // navigating, so the next goto does not abort it (Firefox reported that as a failed download).
    await page.evaluate(async () => { void document.body.offsetHeight; await document.fonts.ready; });
    await ready(page, "/work/alex-carter");
    const header = await page.locator(".site-header").evaluate(node => {
      const visible = (selector: string) => {
        const element = node.querySelector<HTMLElement>(selector)!;
        return getComputedStyle(element).display !== "none" && element.getBoundingClientRect().width > 0;
      };
      const identity = node.querySelector(".header-identity")!;
      const box = identity.getBoundingClientRect();
      return { location: visible(".header-location"), contact: visible(".header-contact"), identityAtLeft: Math.round(box.left) === 16, identitySize: getComputedStyle(identity).fontSize };
    });
    const expected = width < 810 ? { location: false, contact: false, identityAtLeft: true, identitySize: "12px" }
      : width < 1200 ? { location: false, contact: true, identityAtLeft: true, identitySize: "14px" }
      : { location: true, contact: true, identityAtLeft: false, identitySize: "16px" };
    expect.soft(header, `${width}px`).toEqual(expected);
  }
});

test("Resume bullet items keep 21px lines in every engine", async ({ page }) => {
  await page.setViewportSize({ width: 767, height: 900 });
  await ready(page, "/resume");
  const heights = await page.locator(".resume-bullets li").evaluateAll(items => items.map(item => item.getBoundingClientRect().height));
  expect(heights.length).toBeGreaterThan(10);
  // Every item is a whole number of 21px lines (Firefox's bullet font made it 1.7px taller).
  expect(heights.filter(value => Math.abs(value / 21 - Math.round(value / 21)) > .02)).toEqual([]);
});
