import type { Locator } from "@playwright/test";
import { expect, test } from "../helpers/browser";

const matrix = (node: Locator) => node.evaluate(el => {
  const value = getComputedStyle(el).transform;
  const m = new DOMMatrix(value === "none" ? undefined : value);
  return { x: m.e, y: m.f, scale: m.a, sin: m.b };
});

for (const [route, count] of [["work", 11], ["case-study", 3]] as const) {
  const work = route === "work";
  test(route + " masked entry, reversible wide layers, keyboard, resize and reduction", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1000 });
    await page.addInitScript(() => document.addEventListener("animationstart", e => {
      if (e.animationName === "listing-rise") Reflect.set(window, "enteredListing", true);
    }));
    await page.goto("/" + route);
    const heading = page.locator(".listing-hero h1");
    await expect.poll(() => page.evaluate(() => Reflect.get(window, "enteredListing"))).toBe(true);
    await expect(heading).toHaveCSS("transform", "none");
    await expect(heading).toHaveCSS("opacity", "1");
    const link = page.locator(".listing-card-link").first();
    const layer = link.locator(work ? ".listing-work-preview" : ".listing-case-secondary");
    const main = link.locator(work ? ".listing-work-poster" : ".listing-case-primary");
    const label = link.locator(work ? "h2 span" : ".listing-case-side");
    const height = () => link.evaluate(el => getComputedStyle(el).height);
    const originalHeight = await height();
    const size = (await layer.boundingBox())!.height;
    await link.hover();
    async function active() {
      if (work) {
        await expect(layer).toHaveCSS("opacity", "1");
        await expect(main).toHaveCSS("filter", "blur(10px)");
        await expect.poll(async () => (await matrix(label)).y).toBe(-29);
        expect((await matrix(main)).scale).toBe(1);
        expect(Math.abs((await layer.boundingBox())!.height - 396.14)).toBeLessThan(1);
      } else {
        await expect.poll(async () => (await matrix(layer)).x).toBe(-200);
        expect((await matrix(main)).sin).toBeCloseTo(.01745, 4);
        expect((await matrix(label)).sin).toBeCloseTo(-.05234, 4);
      }
    }
    await active();
    expect(await height()).toBe(originalHeight);
    await page.mouse.move(1, 1);
    if (work) {
      await expect(layer).toHaveCSS("opacity", "0");
      await expect.poll(async () => (await matrix(main)).scale).toBeCloseTo(1.1, 5);
      expect((await layer.boundingBox())!.height).toBeCloseTo(size, 1);
    } else await expect.poll(async () => (await matrix(layer)).x).toBe(0);
    await page.keyboard.press("Tab");
    await link.focus();
    await active();
    await page.setViewportSize({ width: 1727, height: 1000 });
    await expect(main).toHaveCSS("transform", "none");
    if (work) await expect(layer).toHaveCSS("opacity", "0");
    const booking = page.locator(".booking-link-contact");
    await booking.hover();
    await expect(booking.locator(".booking-contact-people")).toHaveCSS("opacity", "1");
    await expect(page.locator(".home-contact-title")).toHaveCSS("transform", "none");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1920, height: 1000 });
    await link.hover();
    await expect(main).toHaveCSS("transform", "none");
    await expect(page.locator(".listing-roles-copy,.home-track-copy")).toHaveCount(0);
    await expect(page.locator("main video,main iframe")).toHaveCount(0);
    await expect(heading).toHaveCSS("animation-name", "none");
    await link.press("Enter");
    await expect(page.locator("#hero")).toBeVisible();
    await expect(page).toHaveURL(new RegExp("/" + route + "/[^/]+#hero$"));
  });

  test(route + " actual destinations, history, restoration and replay", async ({ page, baseURL }) => {
    test.setTimeout(150_000);
    await page.setViewportSize({ width: 1920, height: 1000 });
    await page.goto("/" + route);
    const links = page.locator(".listing-card-link");
    await expect(links).toHaveCount(count);
    const paths = await links.evaluateAll(nodes => nodes.map(a => a.getAttribute("href")));
    expect(new Set(paths).size).toBe(count);
    for (const [i, path] of paths.entries()) {
      await test.step(String(path), async () => {
        await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
        await page.evaluate(() => document.fonts.ready);
        const link = links.nth(i);
        await link.evaluate(a => a.scrollIntoView({ block: "center" }));
        await expect(link).toBeInViewport();
        const y = await page.evaluate(() => scrollY);
        expect(y).toBeGreaterThan(0);
        if (i % 2) await link.press("Enter");
        else await link.click();
        await expect(page).toHaveURL(baseURL! + path);
        await expect(page.locator("#hero")).toBeVisible();
        await page.waitForLoadState("load");
        await page.evaluate(() => document.fonts.ready);
        await page.goBack();
        await expect(page).toHaveURL(baseURL + "/" + route);
        await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
        const error = () => page.evaluate(top => Math.abs(scrollY - top), y);
        await expect.poll(error).toBeLessThanOrEqual(1);
        await expect(link).toBeInViewport();
        await expect(page.locator(".listing-hero h1")).toHaveCSS("transform", "none");
        expect(await error()).toBeLessThanOrEqual(1);
        if (i === 1) {
          await page.goForward();
          await page.waitForLoadState("load");
          await page.evaluate(() => document.fonts.ready);
          await expect(page).toHaveURL(baseURL! + path);
          // goBack can resolve before the cross-document traversal commits (see 5c).
          await page.goBack();
          await expect(page).toHaveURL(baseURL + "/" + route);
          await page.waitForLoadState("load");
          await expect.poll(error).toBeLessThanOrEqual(1);
          await page.waitForLoadState("load");
          await page.evaluate(() => document.fonts.ready);
          await page.reload();
          await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
          await expect.poll(error).toBeLessThanOrEqual(1);
        }
      });
    }
  });

  test(route + " touch navigation without hover or overflow", async ({ browser, baseURL }) => {
    const p = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 900 } });
    const errors: string[] = [];
    p.on("pageerror", e => errors.push(e.message));
    try {
      await p.goto(baseURL + "/" + route + "#hero");
      const link = p.locator(".listing-card-link").first();
      await link.hover();
      await expect(link.locator(work ? ".listing-work-poster" : ".listing-case-primary")).toHaveCSS("transform", "none");
      if (work) await expect(link.locator(".listing-work-preview")).toHaveCSS("opacity", "0");
      expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
      const path = await link.getAttribute("href");
      await link.tap();
      await expect(p).toHaveURL(baseURL! + path);
      await p.waitForLoadState("load");
      await p.evaluate(() => document.fonts.ready);
      await p.goBack();
      await expect(p).toHaveURL(baseURL + "/" + route + "#hero");
      await expect(link).toBeInViewport();
      expect(errors).toEqual([]);
    } finally {
      await p.close();
    }
  });
}

test("role tracks pause outside view and release on preference, breakpoint and route changes", async ({ page }) => {
  test.skip(process.env.PW_SERVER_MODE === "production", "Requires the development-only motion counter fixture");
  await page.goto("/foundation-validation");
  await page.waitForFunction(() => typeof Reflect.get(window, "__trackCounts") === "function");
  const counts = () => page.evaluate(() => Reflect.get(window, "__trackCounts")() as number[]);
  for (let i = 0; i < 2; i++) {
    await page.getByRole("link", { name: "Visit Work" }).click();
    await expect.poll(counts).toEqual([11, 1]);
    const track = page.locator(".listing-roles-track").first();
    await track.evaluate(el => el.scrollIntoView({ block: "center" }));
    const start = (await matrix(track)).x;
    await expect.poll(async () => (await matrix(track)).x).toBeLessThan(start - 3);
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect(track).not.toBeInViewport();
    await page.waitForTimeout(250);
    const paused = (await matrix(track)).x;
    await page.waitForTimeout(250);
    expect((await matrix(track)).x).toBe(paused);
    await page.setViewportSize({ width: i ? 1440 : 1920, height: 1000 });
    await expect.poll(counts).toEqual([11, 1]);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect.poll(counts).toEqual([0, 0]);
    await expect(track).toHaveCSS("transform", "none");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect.poll(counts).toEqual([11, 1]);
    await page.goBack();
    await expect.poll(counts).toEqual([0, 0]);
  }
});
