import { expect, test } from "../helpers/browser";

for (const width of [1440, 768, 390]) {
  test("header and dialog motion settle and reverse at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width > 768 ? 1000 : 900 });
    await page.goto("/case-study");
    const header = page.locator(".site-header");
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    await expect(header).toHaveCSS("transform", "none");
    await expect(header).toHaveCSS("opacity", "1");
    await page.mouse.move(100, 350);
    await page.mouse.wheel(0, 600);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(300);
    expect((await header.boundingBox())?.y).toBeCloseTo(20, 0);

    const button = page.locator(".menu-trigger");
    const panel = page.locator(".menu-panel");
    const surface = page.locator(".menu-surface");
    await button.click();
    await expect(page.locator(".menu-close")).toBeFocused();
    await expect.poll(() => panel.evaluate(n => n.getBoundingClientRect().x)).toBeGreaterThan(width);
    await expect(panel).toHaveCSS("transform", "none");
    await expect(panel.locator("ul")).toHaveCSS("transform", "none");
    await expect(surface).toHaveCSS("opacity", "1");
    expect((await panel.boundingBox())?.width).toBeCloseTo(width >= 810 ? 500 : width, 0);
    expect((await panel.locator("a").first().boundingBox())?.x).toBeCloseTo(width >= 810 ? width - 428 : 56, 0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const locked = await page.evaluate(() => window.scrollY);
    await page.locator(".menu-close").click();
    await expect.poll(() => surface.evaluate(n => Number(getComputedStyle(n).opacity))).toBeLessThan(1);
    await expect(panel).toBeHidden();
    await expect(button).toBeFocused();
    expect(await page.evaluate(() => scrollY)).toBeCloseTo(locked, 0);
    await button.click();
    await page.keyboard.press("Tab");
    await expect(panel.locator("a").first()).toBeFocused();
    await expect(panel.locator("ul")).toHaveCSS("opacity", "1");
    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
  });
}

test("preference changes settle a moving dialog and keep nested scroll native", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 480 });
  await page.goto("/contact");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await expect(page.locator(".site-header")).toHaveCSS("transform", "none");
  await page.locator(".menu-trigger").click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "native");
  await expect(page.locator(".menu-panel")).toHaveCSS("transform", "none");
  await expect(page.locator(".menu-list ul")).toHaveCSS("opacity", "1");
  await page.mouse.move(200, 300);
  await page.mouse.wheel(0, 300);
  await expect.poll(() => page.locator(".menu-panel").evaluate(n => n.scrollTop)).toBeGreaterThan(0);
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await page.keyboard.press("Escape");
  await expect(page.locator(".menu-trigger")).toBeFocused();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await expect(page.locator("dialog")).toBeHidden();
  await expect(page.locator(".site-header")).toHaveCSS("transform", "none");
});

test("Resume fragment movement, focus, direct reload and history", async ({ page }) => {
  await page.goto("/resume");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await page.evaluate(() => document.fonts.ready);
  const target = page.locator("#experience");
  await page.locator(".resume-navigation summary").click();
  await page.locator('a[href="#experience"]').press("Enter");
  await expect(target).toBeFocused();
  await expect(page).toHaveURL(/#experience$/);
  const atExperience = () => expect.poll(() => target.evaluate(n => Math.abs(n.getBoundingClientRect().top - 40))).toBeLessThanOrEqual(1);
  await atExperience();
  await page.goBack();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goForward();
  await atExperience();
  await page.reload();
  await atExperience();
});

test("menu navigation restores scroll on return and releases the overlay", async ({ page }) => {
  await page.goto("/case-study");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await page.evaluate(() => window.scrollTo(0, 600));
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(600);
  await page.locator(".menu-trigger").press("Enter");
  await page.locator('.menu-list a[href="/playground"]').press("Enter");
  await expect(page).toHaveURL(/playground$/);
  await expect(page.locator(".playground-field")).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/case-study$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(600);
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
  await page.goForward();
  await expect(page.locator(".playground-field")).toBeVisible();
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test("both project wraparounds arrive at their hero", async ({ page }) => {
  await page.goto("/work/lumenvoice");
  for (const [rel, slug] of [["prev", "techsourcify"], ["next", "lumenvoice"]]) {
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    await page.waitForLoadState("load");
    await page.locator('a[rel="' + rel + '"]').click();
    await expect(page).toHaveURL(new RegExp("/work/" + slug + "#hero$"));
    await expect(page.locator("#hero h1")).toBeInViewport();
  }
});

test("script-free shared navigation exposes all six destinations", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 900 } });
  try {
    await page.goto(baseURL + "/work");
    await page.locator(".native-menu summary").click();
    await expect(page.locator(".native-menu a")).toHaveCount(6);
    await page.locator('.native-menu a[href="/contact"]').click();
    await expect(page).toHaveURL(/contact$/);
  } finally {
    await page.close();
  }
});

test("GSAP cleans up the fixture trigger and repeated menu timelines", async ({ page }) => {
  test.skip(process.env.PW_SERVER_MODE === "production", "Development probe only");
  await page.goto("/foundation-validation");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  const counts = () => page.evaluate(() => Reflect.get(window, "__motionCounts")() as number[]);
  await expect.poll(counts).toEqual([1, 0, 0]);
  await page.getByRole("link", { name: "Visit Work" }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect.poll(counts).toEqual([1, 0, 1]);
  for (let i = 0; i < 2; i++) {
    await page.locator(".menu-trigger").click();
    await expect.poll(counts).toEqual([1, 1, 1]);
    await page.keyboard.press("Escape");
    await expect.poll(counts).toEqual([1, 0, 1]);
  }
  await page.goBack();
  await expect.poll(counts).toEqual([1, 0, 0]);
});

test("the Work and Contact header scrolls with its page", async ({ page }) => {
  for (const route of ["/work", "/work/alex-carter", "/contact"]) {
    await page.goto(route);
    const header = page.locator(".site-header");
    await header.evaluate(node => node.getAnimations().forEach(animation => animation.finish()));
    await page.evaluate(() => scrollTo(0, 600));
    await expect.poll(() => header.evaluate(n => n.getBoundingClientRect().top + scrollY)).toBeCloseTo(20, 0);
    await expect(header).not.toBeInViewport();
  }
});
