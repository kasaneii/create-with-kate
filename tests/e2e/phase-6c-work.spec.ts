import type { Locator } from "@playwright/test";
import { expect, test } from "../helpers/browser";

const matrix = (element: Locator) => element.evaluate(el => {
  const m = new DOMMatrix(getComputedStyle(el).transform);
  return { scale: m.a, y: m.f };
});

test("Showreel grows on the existing track, reverses and leaves the Introduction release intact", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const reel = page.locator("#showreel");
  const frame = reel.locator(".home-showreel-frame");
  const title = reel.getByRole("heading");
  await expect.poll(async () => (await matrix(frame)).scale).toBeCloseTo(.1, 6);
  const start = Math.round((await reel.boundingBox())!.y);
  const history = page.locator(".home-work-history");
  const historyTitle = history.locator("h2");
  const recentTitle = page.locator("#works h2");
  await expect.poll(async () => (await matrix(historyTitle)).y).toBe(170);
  for (const [offset, scale, text] of [[0, .55, .85], [1000, 1, .7], [1300, 1, .7], [-1000, .1, 1]] as const) {
    const y = start + offset;
    await page.evaluate(top => scrollTo(0, top), y);
    await expect.poll(async () => Math.abs((await matrix(frame)).scale - scale)).toBeLessThan(.001);
    await expect.poll(async () => Math.abs((await matrix(title)).scale - text)).toBeLessThan(.001);
    expect(Math.abs((await history.boundingBox())!.y - (2000 - offset))).toBeLessThanOrEqual(1);
    expect(await page.evaluate(() => scrollY)).toBe(y);
    await expect.poll(async () => (await matrix(historyTitle)).y).toBe(offset < 0 ? 170 : 0);
    await expect.poll(async () => (await matrix(recentTitle)).y).toBe(offset < 1000 ? 170 : 0);
  }
  for (const [width, release] of [[1920, 18224.75], [1728, 17848.45]] as const) {
    await page.setViewportSize({ width, height: 1000 });
    const intro = page.locator(".home-intro");
    await expect(intro).toHaveCSS("position", "sticky");
    const measured = await intro.evaluate(el => el.parentElement!.getBoundingClientRect().bottom
      + scrollY - parseFloat(getComputedStyle(el).height));
    expect(Math.abs(measured - release)).toBeLessThanOrEqual(1);
    for (const top of [2900, Math.round(release + 100)]) {
      await page.evaluate(y => scrollTo(0, y), top);
      await expect.poll(async () => Math.abs((await intro.boundingBox())!.y
        - (234.736 + Math.min(0, measured - top)))).toBeLessThanOrEqual(1);
    }
    expect((await page.locator(".home-recent-ticker").boundingBox())!.height).toBeCloseTo(1421.203, 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

test("hover and keyboard reveal independently of media and leave card geometry unchanged", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/#works");
  const link = page.locator(".home-recent-preview").first();
  const poster = link.locator(".home-recent-poster");
  const video = link.locator(".home-recent-video");
  await expect(page.locator(".home-loader")).toBeHidden();
  await expect(page.locator(".home-recent h2")).toBeInViewport();
  await link.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await expect.poll(async () => (await matrix(poster)).scale).toBeCloseTo(1.1, 6);
  const width = (await link.boundingBox())!.width;
  await link.hover();
  await expect(video).toHaveCSS("opacity", "1");
  expect((await matrix(poster)).scale).toBe(1);
  expect((await video.boundingBox())!.width).toBeCloseTo(.7 * width, 0);
  expect((await link.boundingBox())!.width).toBeCloseTo(width, 3);
  await page.mouse.move(0, 0);
  await expect(video).toHaveCSS("opacity", "0");
  await expect.poll(async () => (await matrix(poster)).scale).toBeCloseTo(1.1, 6);
  await expect(page.locator("main video:not(.showreel-video), main iframe")).toHaveCount(0);
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/work\/sevendollarsites$/);
  await page.waitForLoadState("load");
  await page.evaluate(() => document.fonts.ready);
  await page.goBack();
  await expect(link).toBeVisible();
  await expect(page.locator(".home-title-window")).toHaveCount(3);
});

test("compact touch and reduced motion keep static frames, links and anchors available", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 900 } });
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.goto(baseURL + "/#showreel");
    await expect(page.locator("#showreel")).toBeInViewport();
    const frame = page.locator(".home-showreel-frame");
    expect((await frame.boundingBox())!.height).toBeCloseTo(270, 3);
    const link = page.locator(".home-recent-preview").first();
    await link.scrollIntoViewIfNeeded();
    await link.hover();
    await expect(link.locator(".home-recent-video")).toHaveCSS("opacity", "0");
    await link.tap();
    await expect(page).toHaveURL(/\/work\/sevendollarsites$/);
    await page.goBack();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1920, height: 1000 });
    await expect(frame).toHaveCSS("transform", "none");
    await expect(page.locator(".home-intro")).toHaveCSS("position", "relative");
    await expect(page.locator("#works h2")).toHaveCSS("transform", "none");
    await expect(link).toBeVisible();
    expect(errors).toEqual([]);
  } finally {
    await page.close();
  }
});

test("client navigation and breakpoint changes leave one set of section triggers", async ({ page }) => {
  test.skip(process.env.PW_SERVER_MODE === "production", "Development probe only");
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/foundation-validation");
  await page.waitForFunction(() => typeof Reflect.get(window, "__motionCounts") === "function");
  const counts = () => page.evaluate(() => Reflect.get(window, "__motionCounts")() as number[]);
  await expect.poll(counts).toEqual([1, 0, 0]);
  await page.getByRole("link", { name: "Visit Work" }).click();
  await expect.poll(counts).toEqual([1, 0, 1]);
  await page.locator(".header-identity").click();
  await expect(page.locator(".home-color-field canvas")).toHaveAttribute("data-state", "running");
  // 19 original triggers, Services title and 10 panel reveals, technology, reviews, three wide effects and the shared footer.
  await expect.poll(counts).toEqual([36, 0, 1]);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect.poll(counts).toEqual([30, 0, 1]);
  await expect(page.locator(".home-showreel-frame")).toHaveCSS("height", "500px");
  await page.setViewportSize({ width: 1920, height: 1000 });
  await expect.poll(counts).toEqual([36, 0, 1]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(counts).toEqual([0, 0, 0]);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect.poll(counts).toEqual([36, 0, 1]);
  await page.goBack();
  await expect.poll(counts).toEqual([1, 0, 1]);
  await page.goForward();
  await expect.poll(counts).toEqual([36, 0, 1]);
});
