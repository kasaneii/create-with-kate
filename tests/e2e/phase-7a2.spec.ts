import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { expect, test } from "../helpers/browser";

// Phase 7A.2: the listing CTA framing measured on the source /work page, used on all
// sixteen project routes (D081); the source bottom-edge blur on the same routes; and
// the source Contact footer ending.
const height = (width: number) => width > 768 ? 1000 : 900;
const manifest = JSON.parse(readFileSync("docs/migration/route-manifest.json", "utf8")) as { routes: { route: string; status: number }[] };
const projectRoutes = manifest.routes.filter(entry => entry.status === 200).map(entry => entry.route).filter(route => /^\/(work|case-study)(\/|$)/.test(route));

// Source /work CTA, relative to its own top (Chromium, 2026-12-21):
// [section height, gradient top, gradient height, title top, title height, label top, Book a call x, y].
const listingSource: Record<number, number[]> = {
  1920: [1536, -607.4, 2243.4, 200, 392.9, 592.6, 666.5, 697],
  1728: [1495.4, -423.7, 2019.1, 200, 352.3, 552, 570.5, 656.4],
  1600: [1375.8, -381.5, 1857.3, 200, 332, 532.3, 506.5, 636.8],
  1440: [1341.8, -369.6, 1811.5, 200, 298.2, 498.4, 426.5, 602.8],
  1280: [1307.9, -357.8, 1765.7, 200, 264.3, 464.5, 346.5, 568.9],
  1200: [1291, -351.8, 1742.8, 200, 247.3, 447.6, 306.5, 552],
  1024: [1253.7, -338.8, 1692.4, 200, 210.1, 410.3, 218.5, 514.7],
  810: [1208.3, -322.9, 1631.2, 200, 164.7, 364.9, 111.5, 469.3],
  768: [922.4, -176.7, 1199.1, 100, 159.2, 259.6, 224.5, 318.4],
  600: [886.7, -166, 1152.8, 100, 123.7, 223.9, 140.5, 282.7],
  430: [850.7, -155.2, 1105.8, 100, 87.7, 187.9, 55.5, 246.7],
  390: [842.2, -152.6, 1094.8, 100, 79.2, 179.4, 35.5, 238.2],
  375: [839, -151.7, 1090.7, 100, 76, 176.2, 28, 235],
  320: [827.3, -148.2, 1075.5, 100, 64.4, 164.5, 0.5, 223.3],
};

async function ready(page: Page, route: string) {
  await page.goto(route);
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", /smooth|native/);
  await page.evaluate(() => document.fonts.ready);
}

// The title has a scroll entrance on phones and from 1728px: measure it settled.
async function settledGeometry(page: Page) {
  const title = page.locator(".home-contact-title");
  await title.scrollIntoViewIfNeeded();
  await expect.poll(() => title.evaluate(node => getComputedStyle(node).transform)).toBe("none");
  return listingGeometry(page);
}

const listingGeometry = (page: Page) => page.evaluate(() => {
  const section = document.querySelector(".home-contact")!;
  const top = section.getBoundingClientRect().top;
  const rect = (selector: string) => section.querySelector(selector)!.getBoundingClientRect();
  const art = rect(".home-contact-art img"), title = rect(".home-contact-title"), label = rect(".home-contact-labels li"), booking = rect(".booking-link-contact");
  return [section.getBoundingClientRect().height, art.top - top, art.height, title.top - top, title.height, label.top - top, booking.left, booking.top - top];
});

test("listing and project-page CTAs reproduce the source /work framing at reference and intermediate widths", async ({ page }) => {
  test.setTimeout(480_000);
  for (const [width, source] of Object.entries(listingSource).map(([width, source]) => [Number(width), source] as const)) {
    await page.setViewportSize({ width, height: height(width) });
    for (const route of ["/work", "/case-study", "/work/alex-carter", "/case-study/oh-japan"]) {
      await ready(page, route);
      await expect(page.locator(".home-contact")).toHaveAttribute("data-contact-variant", "listing");
      const actual = await settledGeometry(page);
      actual.forEach((value, index) => expect.soft(Math.abs(value - source[index]!), `${route} at ${width}: value ${index} ${value} vs ${source[index]}`).toBeLessThanOrEqual(1));
      expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), `${route} overflow at ${width}`).toBe(width);
    }
  }
});

test("every project-route CTA starts with a clean full-width edge, with no gradient over the cards above", async ({ page }) => {
  test.setTimeout(240_000);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: height(width) });
    for (const route of width === 1440 ? projectRoutes : ["/work", "/case-study", "/work/alex-carter", "/case-study/oh-japan"]) {
      await ready(page, route);
      const cta = page.locator(".home-contact");
      await expect(cta).toHaveCSS("overflow-y", "clip");
      const top = await cta.evaluate(node => node.getBoundingClientRect().top + scrollY);
      await page.evaluate(y => scrollTo(0, y), Math.round(top - 400));
      await expect.poll(() => cta.evaluate(node => Math.round(node.getBoundingClientRect().top))).toBe(400);
      // Just above the CTA is the page itself; just below is the gradient, edge to edge.
      const probe = await page.evaluate(() => [8, innerWidth / 2, innerWidth - 8].map(x => ({
        above: !!document.elementFromPoint(x, 396)?.closest(".home-contact"),
        below: !!document.elementFromPoint(x, 404)?.closest(".home-contact"),
      })));
      expect(probe, route + " at " + width).toEqual(Array(3).fill({ above: false, below: true }));
    }
  }
});

test("all sixteen project routes use the listing variant and the homepage keeps its own framing", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await ready(page, "/");
  await expect(page.locator(".home-contact")).toHaveAttribute("data-contact-variant", "default");
  await expect(page.locator(".home-contact")).toHaveCSS("overflow-y", "visible");
  expect((await listingGeometry(page)).slice(0, 3).map(value => Math.round(value))).toEqual([1342, -638, 2079]);
  for (const route of projectRoutes) {
    await ready(page, route);
    await expect.soft(page.locator(".home-contact"), route).toHaveAttribute("data-contact-variant", "listing");
    expect.soft((await listingGeometry(page)).slice(0, 3).map(value => Math.round(value)), route).toEqual([1342, -370, 1811]);
  }
});

// Source /contact footer at the end of the page (Chromium, 2026-12-22):
// [document height, footer top, grid x, grid top, grid width, grid height, brand x, brand top].
const contactSource: Record<number, number[]> = {
  1920: [2786, 2121.7, 16, 2137.7, 1888, 632, 505.2, 2376.9],
  1440: [2671, 2007, 16, 2023, 1408, 632, 265.2, 2262.2],
  1280: [2645, 1980.7, 16, 1996.7, 1248, 632, 185.2, 2235.9],
  1024: [2603, 1938.6, 8, 1946.6, 1008, 648, 284.6, 2232.2],
  810: [2567, 1903.4, 8, 1911.4, 794, 648, 177.6, 2197],
  768: [2480, 1815.5, 8, 1823.5, 752, 648, 270.3, 2128.3],
  600: [2452, 1787.9, 8, 1795.9, 584, 648, 186.3, 2100.7],
  430: [2424, 1759.9, 8, 1767.9, 414, 648, 101.3, 2072.7],
  390: [2417, 1753.3, 8, 1761.3, 374, 648, 81.3, 2066.1],
  375: [2415, 1750.8, 8, 1758.8, 359, 648, 73.8, 2063.6],
  320: [2406, 1741.8, 8, 1749.8, 304, 648, 46.3, 2054.6],
};

const footerEnd = (page: Page) => page.evaluate(() => {
  const footer = document.querySelector(".site-footer")!, grid = footer.querySelector(".footer-grid")!, brand = footer.querySelector(".footer-brand")!;
  const box = (node: Element) => node.getBoundingClientRect();
  return [document.documentElement.scrollHeight, box(footer).top + scrollY, box(grid).x, box(grid).top + scrollY, box(grid).width, box(grid).height, box(brand).x, box(brand).top + scrollY];
});

test("the Contact footer ends where the source does, with no blank space below the cards", async ({ page }) => {
  test.setTimeout(240_000);
  for (const [width, source] of Object.entries(contactSource).map(([width, source]) => [Number(width), source] as const)) {
    await page.setViewportSize({ width, height: height(width) });
    await ready(page, "/contact");
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    // The release has fully played out at the end of the page.
    await expect.poll(() => page.locator(".site-footer").evaluate(node => new DOMMatrix(getComputedStyle(node).transform).m42), { timeout: 10_000 }).toBe(0);
    const actual = await footerEnd(page);
    actual.forEach((value, index) => expect.soft(Math.abs(value - source[index]!), `/contact at ${width}: value ${index} ${value} vs ${source[index]}`).toBeLessThanOrEqual(1));
    expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), "overflow at " + width).toBe(width);
  }
});

test("without motion the Contact footer keeps its static overlap and still leaves no blank space", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: height(width) });
    await ready(page, "/contact");
    const below = await page.evaluate(() => document.documentElement.scrollHeight - (document.querySelector(".footer-grid")!.getBoundingClientRect().bottom + scrollY));
    expect(Math.round(below), "at " + width).toBeLessThanOrEqual(16);
    const overlap = await page.evaluate(() => document.querySelector(".home-contact-ticker")!.getBoundingClientRect().bottom - document.querySelector(".site-footer")!.getBoundingClientRect().top);
    expect(Math.round(overlap), "at " + width).toBe(170);
  }
});

const blurLayers = (page: Page) => page.locator('[data-motion-target="viewport-blur"]').locator("span").evaluateAll(spans => spans.map(span => {
  const style = getComputedStyle(span);
  return style.backdropFilter || (style as CSSStyleDeclaration & { webkitBackdropFilter: string }).webkitBackdropFilter;
}));

test("the source bottom-edge blur is on both listings and all fourteen details, once, and not on Resume", async ({ page }) => {
  test.setTimeout(240_000);
  expect(projectRoutes).toHaveLength(16);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: height(width) });
    for (const route of projectRoutes) {
      await ready(page, route);
      const blur = page.locator('[data-motion-target="viewport-blur"]');
      await expect.soft(blur, route).toHaveCount(1);
      await expect.soft(blur, route).toHaveCSS("position", "fixed");
      await expect.soft(blur, route).toHaveCSS("pointer-events", "none");
      await expect.soft(blur, route).toHaveCSS("z-index", "9");
      expect.soft(await blurLayers(page), route).toEqual([.078125, .15625, .3125, .625, 1.25, 2.5, 5, 10].map(radius => `blur(${radius}px)`));
      // It stays at the bottom of the viewport throughout the page, not only in the CTA.
      for (const fraction of [0, .5]) {
        await page.evaluate(fraction => scrollTo(0, Math.round((document.documentElement.scrollHeight - innerHeight) * fraction)), fraction);
        const box = (await blur.boundingBox())!;
        expect.soft([box.x, box.y, box.width, box.height].map(Math.round), `${route} at ${width}, ${fraction}`).toEqual([0, height(width) - 150, width, 150]);
      }
    }
  }
  await ready(page, "/resume");
  await expect(page.locator('[data-motion-target="viewport-blur"]')).toHaveCount(0);
});

test("links and Book a call under the listing blur stay interactive", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await ready(page, "/work");
  // A project card link partly inside the bottom 150px receives the pointer there.
  const card = page.locator(".listing-card-link").nth(2);
  const top = await card.evaluate(node => node.getBoundingClientRect().top + scrollY);
  await page.evaluate(y => scrollTo(0, y), Math.round(top - 1000 + 60));
  await expect.poll(() => card.evaluate(node => Math.round(node.getBoundingClientRect().top))).toBeGreaterThan(850);
  const point = await card.evaluate(node => { const r = node.getBoundingClientRect(); return { x: r.left + r.width / 2, y: Math.min(r.top + 30, innerHeight - 10) }; });
  expect(await page.evaluate(({ x, y }) => !!document.elementFromPoint(x, y)?.closest(".listing-card-link"), point)).toBe(true);

  const booking = page.locator(".booking-link-contact");
  await expect(booking).toHaveAttribute("data-booking-ready", "");
  const bookingTop = await booking.evaluate(node => node.getBoundingClientRect().top + scrollY);
  await page.evaluate(y => scrollTo(0, y), Math.round(bookingTop - 1000 + 100));
  await expect.poll(() => booking.evaluate(node => node.getBoundingClientRect().top)).toBeGreaterThan(850);
  const target = await booking.evaluate(node => { const r = node.getBoundingClientRect(); return { x: r.left + r.width / 2, y: (r.top + innerHeight) / 2 }; });
  expect(await page.evaluate(({ x, y }) => !!document.elementFromPoint(x, y)?.closest(".booking-link-contact"), target)).toBe(true);
  await page.mouse.move(target.x, target.y);
  await expect(booking).not.toHaveAttribute("data-booking-state", "default");
});

test("the menu covers the blur, focus clears it and reduced motion removes it on project routes", async ({ page }) => {
  for (const route of ["/case-study", "/work/alex-carter"]) {
    await ready(page, route);
    const blur = page.locator('[data-motion-target="viewport-blur"]');
    await page.evaluate(() => scrollTo(0, 1200));
    await page.locator(".menu-trigger").click();
    await expect(page.locator(".menu-close")).toBeFocused();
    expect(await page.evaluate(() => document.elementFromPoint(innerWidth / 2, innerHeight - 20)?.closest(".site-menu") !== null), route).toBe(true);
    await page.locator(".menu-close").click();
    // The menu returns focus to its trigger when its close motion ends.
    await expect(page.locator(".menu-trigger")).toBeFocused();
    await expect(blur).toBeVisible();
    // Keyboard navigation: Tab until an element shows a focus ring (WebKit's Tab
    // skips links and, in development, passes through the Next.js indicator).
    const focusVisible = () => page.evaluate(() => document.activeElement!.matches(":focus-visible"));
    for (let i = 0; i < 4 && !await focusVisible(); i++) await page.keyboard.press("Tab");
    expect(await focusVisible(), route).toBe(true);
    await expect(blur).toBeHidden();
    await page.evaluate(() => (document.activeElement as HTMLElement).blur());
    await expect(blur).toBeVisible();
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await ready(page, "/work");
  await expect(page.locator('[data-motion-target="viewport-blur"]')).toBeHidden();
});
