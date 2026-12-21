import type { Locator, Page } from "@playwright/test";
import { expect, test } from "../helpers/browser";

const matrix = (node: Locator) => node.evaluate(el => {
  const m = new DOMMatrix(getComputedStyle(el).transform);
  return { scale: m.a, x: m.e, y: m.f };
});

// Re-evaluate after responsive fonts and the resize refresh have both painted.
async function settleLayout(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}

async function move(page: Page, selector: string, offset = 0) {
  const y = await page.locator(selector).first().evaluate((el, offset) => {
    const top = Math.round(el.getBoundingClientRect().top + scrollY + offset);
    scrollTo(0, top);
    return Math.min(top, document.documentElement.scrollHeight - innerHeight);
  }, offset);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(y);
}

test("wide artwork and Services reverse, technology settles without moving boundaries", async ({ page }) => {
  await page.setViewportSize({ width: 1727, height: 1000 });
  await page.goto("/#main-content");
  await page.evaluate(() => document.fonts.ready);
  const ticker = page.locator(".home-recent-ticker");
  const wrap = ticker.locator(".home-recent-ticker-columns");
  const side = ticker.locator(".home-recent-ticker-column").first();
  await expect(ticker).toBeHidden();
  await page.setViewportSize({ width: 1728, height: 1000 });
  await expect.poll(async () => (await matrix(wrap)).scale).toBe(1.5);
  await expect.poll(async () => (await matrix(side)).y).toBe(100);
  await expect(ticker).toHaveCSS("overflow", "clip");
  const intro = page.locator(".home-services-intro");
  const media = page.locator(".home-service-art").first();
  const tech = page.locator(".home-technology-inner");
  expect((await matrix(intro)).y).toBe(160);
  expect((await matrix(media)).scale).toBeCloseTo(1.2, 5);
  expect((await matrix(tech)).y).toBe(-570);
  await settleLayout(page);
  await move(page, ".home-recent-ticker");
  // Check the scroll position again after the columns have moved. WebKit
  // previously anchored to a transformed column, shifting the page 15px.
  await expect.poll(async () => (await matrix(side)).y).toBeCloseTo(-31, 0);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await expect.poll(async () => Math.abs((await ticker.boundingBox())!.y)).toBeLessThanOrEqual(1);
  await expect.poll(async () => (await matrix(side)).y).toBeCloseTo(-31, 0);
  await move(page, "#services", 600);
  await expect.poll(async () => (await matrix(wrap)).scale).toBe(1);
  await expect.poll(async () => (await matrix(intro)).y).toBe(0);
  await expect.poll(async () => (await matrix(media)).scale).toBe(1);
  await move(page, "#techstack");
  await expect.poll(async () => Math.abs((await matrix(tech)).y)).toBeLessThan(1);
  await expect(page.locator("[data-roll]")).toHaveCount(15);
  const tool = page.locator(".home-tool-link").first();
  await tool.hover();
  await expect.poll(() => tool.evaluate(el => getComputedStyle(el, "::before").backgroundColor)).toBe("rgb(29, 100, 255)");
  await move(page, ".home-recent-ticker", -950);
  await expect.poll(async () => (await matrix(side)).y).toBe(100);
  await expect.poll(async () => (await matrix(intro)).y).toBe(160);
  await page.setViewportSize({ width: 1727, height: 1000 });
  await expect(ticker).toBeHidden();
  await expect(wrap).toHaveCSS("transform", "none");
});

test("testimonial and CTA tracks pause outside view, on document hide and on reduction", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/#services");
  const reviews = page.locator(".home-review-track");
  const strip = page.locator(".home-contact-strip");
  await expect(reviews).toHaveCSS("opacity", "0");
  await expect(page.locator("#services")).toBeInViewport();
  await move(page, ".home-testimonials", 1000);
  await expect(reviews).toHaveCSS("opacity", "1");
  const sticky = page.locator(".home-testimonial-stage");
  expect((await sticky.boundingBox())!.y).toBe(0);
  await expect.poll(async () => (await matrix(reviews)).x).toBeLessThan(-10);
  expect((await matrix(strip)).x).toBe(0);
  const visibility = (hidden: boolean) => page.evaluate(value => {
    Object.defineProperty(document, "hidden", { configurable: true, value });
    document.dispatchEvent(new Event("visibilitychange"));
  }, hidden);
  await visibility(true);
  const stop = (await matrix(reviews)).x;
  await page.waitForTimeout(200);
  expect((await matrix(reviews)).x).toBe(stop);
  await visibility(false);
  await expect.poll(async () => (await matrix(reviews)).x).toBeLessThan(stop);
  await move(page, "#home-contact", 500);
  await expect.poll(async () => (await matrix(strip)).x).toBeLessThan(-5);
  const out = (await matrix(reviews)).x;
  await page.waitForTimeout(200);
  expect((await matrix(reviews)).x).toBe(out);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".home-track-copy")).toHaveCount(0);
  for (const node of [reviews, strip, page.locator(".home-technology-inner"), page.locator("footer.site-footer")]) {
    await expect(node).toHaveCSS("transform", "none");
  }
  await expect(reviews).toHaveCSS("opacity", "1");
  await expect(sticky).toHaveCSS("position", "static");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(reviews.locator(".home-track-copy")).toHaveCount(1);
  await expect(strip.locator(".home-track-copy")).toHaveCount(2);
});

test("contact fragment, static gradient, booking focus and footer release", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/#cta");
  const title = page.locator("#home-contact-title");
  await expect(page.locator(".home-intro")).toHaveCSS("position", "sticky");
  await expect(title).toBeInViewport();
  await expect.poll(async () => (await matrix(title)).scale).toBe(1);
  await expect(title).toBeInViewport();
  const art = page.locator(".home-contact-art");
  // Phase 6H: the owner-cleared original (asset-033) replaces the fitted CSS field.
  const gradient = () => art.locator("img").evaluate(img => img.getAttribute("src") + " " + getComputedStyle(img).objectFit);
  const initial = await gradient();
  expect(initial).toContain("contact-gradient");
  expect(initial).toContain("cover");
  expect(initial).not.toContain("framerusercontent");
  const booking = page.locator(".booking-link-contact");
  await booking.hover();
  await expect(booking.locator(".booking-contact-people")).toHaveCSS("opacity", "1");
  await page.mouse.move(0, 0);
  await expect(booking.locator(".booking-contact-label")).toHaveCSS("opacity", "1");
  await page.keyboard.press("Shift");
  await booking.focus();
  await expect(booking).toBeFocused();
  await expect(booking.locator(".booking-contact-people")).toHaveCSS("opacity", "1");
  expect(await gradient()).toBe(initial);
  const footer = page.locator(".site-footer");
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(async () => (await matrix(footer)).y).toBe(0);
  const tile = footer.locator("a").first();
  await tile.focus();
  await expect(tile).toBeFocused();
  await expect.poll(async () => (await matrix(tile.locator(".footer-icon"))).scale).toBeCloseTo(-1, 4);
  await move(page, "#techstack");
  await expect.poll(async () => (await matrix(footer)).y).toBe(-170);
  await expect(title).toHaveCSS("transform", "none");
});

// Phase 7A.1: every route with the shared homepage CTA uses its footer release; only
// Contact, which has no CTA, keeps the ticker-driven release.
test("shared Footer keeps six links, rotation and the CTA release, Resume stays standalone", async ({ page }) => {
  for (const path of ["/work", "/case-study", "/work/alex-carter", "/case-study/upcountry-manpower-agency", "/contact"]) {
    await page.goto(path);
    await settleLayout(page);
    const footer = page.locator(".site-footer");
    await expect(footer.locator("a")).toHaveCount(6);
    await expect.poll(async () => (await matrix(footer)).y).toBe(-170);
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect.poll(() => page.evaluate(() => Math.abs(document.documentElement.scrollHeight - innerHeight - scrollY))).toBeLessThanOrEqual(1);
    // Firefox stops a fraction of a pixel short of a fractional maximum scroll; where the
    // release ends at that clamped maximum (case studies) up to .06px remains (Phase 7A.1).
    await expect.poll(async () => Math.abs((await matrix(footer)).y)).toBeLessThanOrEqual(.1);
    const tile = footer.locator(".footer-tile").last();
    await tile.hover();
    await expect.poll(async () => (await matrix(tile.locator(".footer-icon"))).scale).toBeCloseTo(-1, 4);
    await page.mouse.move(1, 1);
    await expect.poll(async () => (await matrix(tile.locator(".footer-icon"))).scale).toBeCloseTo(1, 4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1440);
  }
  await page.goto("/resume");
  await expect(page.locator(".site-footer")).toHaveCount(0);
});

test("touch widths preserve scrolling, readable cards and reduced-motion links", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 900 } });
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  try {
    await page.goto(baseURL + "/#techstack");
    await expect(page.locator(".home-testimonial-stage")).toHaveCSS("position", "sticky");
    await expect(page.locator("#techstack")).toBeInViewport();
    await expect(page.locator(".home-service-copy p").first()).toHaveCSS("transform", "none");
    for (const width of [390, 375, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await settleLayout(page);
      await move(page, ".home-testimonials", 950);
      const cards = await page.locator(".home-testimonial-card").evaluateAll(nodes => nodes.map(el => el.getBoundingClientRect().toJSON()));
      expect(cards.every(c => c.x >= 0 && c.right <= width)).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(".home-track-copy")).toHaveCount(0);
    await page.locator(".site-footer a").last().tap();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    expect(errors).toEqual([]);
  } finally {
    await page.close();
  }
});
