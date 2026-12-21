import type { Locator, Page } from "@playwright/test";
import { expect, test } from "../helpers/browser";

async function ready(page: Page) {
  await page.waitForLoadState("load");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await page.evaluate(() => document.fonts.ready);
}

const transform = (element: Locator) => element.evaluate(el => {
  const raw = getComputedStyle(el).transform;
  const m = new DOMMatrix(raw === "none" ? undefined : raw);
  return { scale: m.a, y: m.f };
});

for (const [name, route, distance, triggers] of [
  ["Alex", "/work/alex-carter", 570, 9],
  // Phase 7A.1: the shared homepage CTA adds the footer release on case studies.
  ["Upcountry", "/case-study/upcountry-manpower-agency", 870, 7],
] as const) {
  const work = name === "Alex";

  test(name + " entrance, reversible gallery, link states and reduction", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1000 });
    await page.addInitScript(() => {
      const observer = new MutationObserver(() => {
        const letters = document.querySelectorAll("#project-title [data-glyph]");
        if (!letters.length) return;
        Reflect.set(window, "letterCount", letters.length);
        observer.disconnect();
      });
      observer.observe(document, { childList: true, subtree: true });
    });
    await page.goto(route);
    await ready(page);
    await expect.poll(() => page.evaluate(() => Reflect.get(window, "letterCount"))).toBe(work ? 10 : 23);
    await expect(page.locator("[data-glyph]")).toHaveCount(0);
    const related = page.locator(".detail-related");
    const body = page.locator(".detail-work-container,.detail-case-body");
    const cover = page.locator(".detail-media-layer").first();
    await expect.poll(async () => (await transform(related)).y).toBe(-distance);
    const start = (await related.boundingBox())!.y + distance;
    const original = (await transform(cover)).scale;
    expect(original).toBeGreaterThan(1);
    const live = page.locator(".detail-core a");
    await live.hover();
    await expect.poll(() => live.evaluate(el => Math.abs(parseFloat(getComputedStyle(el, "::after").width)
      - el.getBoundingClientRect().width))).toBeLessThan(1);
    await page.mouse.move(0, 0);
    await page.evaluate(y => scrollTo(0, y + 550), start);
    await expect.poll(async () => (await transform(body)).scale).toBeCloseTo(.9, 4);
    await expect.poll(async () => (await transform(related)).y).toBe(0);
    expect((await transform(cover)).scale).toBe(1);
    const link = related.locator(".listing-card-link").first();
    await link.hover();
    await expect(link.locator(".listing-work-preview")).toHaveCSS("opacity", "1");
    await page.mouse.move(0, 0);
    await expect(link.locator(".listing-work-preview")).toHaveCSS("opacity", "0");
    await page.keyboard.press("Tab");
    await link.focus();
    await expect(link.locator(".listing-work-preview")).toHaveCSS("opacity", "1");
    await page.setViewportSize({ width: 1440, height: 1000 });
    await expect(link.locator(".listing-work-preview")).toHaveCSS("opacity", work ? "0" : "1");
    await page.evaluate(() => scrollTo(0, 0));
    await expect.poll(async () => (await transform(related)).y).toBe(-distance);
    await expect.poll(async () => (await transform(body)).scale).toBe(1);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(".listing-roles-copy,.home-track-copy")).toHaveCount(0);
    for (const el of [body, cover, related]) await expect(el).toHaveCSS("transform", "none");
    await expect(page.locator("main video, main iframe")).toHaveCount(0);
    await link.focus();
    await expect(link).toBeFocused();
    await expect(link.locator(".listing-work-preview")).toHaveCSS("opacity", "0");
  });

  test(name + " direct fragment, keyboard activation, history and reload", async ({ page, browserName }) => {
    await page.goto(route + "#hero");
    await ready(page);
    await expect(page.locator("#hero")).toBeInViewport();
    const target = page.locator(work ? 'a[rel="next"]' : ".detail-related .listing-card-link").first();
    const path = await target.getAttribute("href");
    await target.evaluate(el => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(1500);
    await target.focus();
    // A large jump can move the related card again as the project recedes.
    // Settle the focused link before measuring the actual departure position.
    await target.evaluate(el => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(1300);
    const y = await page.evaluate(() => scrollY);
    expect(y).toBeGreaterThan(1000);
    await target.press("Enter");
    await expect(page).toHaveURL(u => u.pathname + u.hash === path);
    await ready(page);
    const restored = async () => {
      await ready(page);
      await expect.poll(() => page.evaluate(top => Math.abs(scrollY - top), y)).toBeLessThanOrEqual(1);
      await expect(target).toBeInViewport();
      await page.waitForTimeout(300);
      expect(Math.abs(await page.evaluate(() => scrollY) - y)).toBeLessThanOrEqual(1);
    };
    await page.goBack();
    await restored();
    await page.goForward();
    await ready(page);
    await expect(page).toHaveURL(u => u.pathname + u.hash === path);
    await page.goBack();
    await restored();
    await page.reload();
    if (browserName === "webkit") {
      // Like the production baseline, WebKit follows an explicit fragment on reload.
      await ready(page);
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      await expect(page.locator("#hero")).toBeInViewport();
      await page.goto("about:blank");
      await page.goto(route);
      await ready(page);
      await page.evaluate(top => scrollTo(0, top), y);
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(y);
      await page.waitForTimeout(350);
      await page.reload();
    }
    await restored();
  });

  test(name + " client reentry cleans up triggers and running tracks", async ({ page }) => {
    test.skip(process.env.PW_SERVER_MODE === "production", "Requires the development-only motion counter fixture");
    await page.goto("/foundation-validation");
    await page.waitForFunction(() => typeof Reflect.get(window, "__motionCounts") === "function");
    const counts = () => page.evaluate(() => [
      Reflect.get(window, "__motionCounts")()[0], ...Reflect.get(window, "__trackCounts")(),
    ]);
    for (let pass = 0; pass < 2; pass++) {
      await page.locator('a[href="' + route + '"]').click();
      await expect.poll(counts).toEqual([triggers, 2, 1]);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect.poll(counts).toEqual([0, 0, 0]);
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await expect.poll(counts).toEqual([triggers, 2, 1]);
      await page.goBack();
      await expect.poll(counts).toEqual([1, 0, 0]);
    }
  });

  test(name + " touch keeps related links static and usable", async ({ browser, baseURL }) => {
    const p = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 900 } });
    const errors: string[] = [];
    p.on("pageerror", e => errors.push(e.message));
    try {
      await p.goto(baseURL + route);
      await ready(p);
      const card = p.locator(".detail-related .listing-card-link").first();
      const href = await card.getAttribute("href");
      await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      await expect.poll(async () => (await transform(p.locator(".detail-related"))).y).toBe(0);
      await card.hover();
      await expect(card.locator(".listing-work-preview")).toHaveCSS("opacity", "0");
      expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
      await card.tap();
      await expect(p).toHaveURL(u => u.pathname + u.hash === href);
      await ready(p);
      expect(errors).toEqual([]);
    } finally {
      await p.close();
    }
  });
}
