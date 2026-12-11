import { test, expect, addScrollableTestContent } from "../helpers/browser";
import { referenceViewports } from "../helpers/references";

test("root responds, hydrates and applies Tailwind without horizontal overflow", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Create with Kate" })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  expect(await page.locator("main").evaluate(element => getComputedStyle(element).display)).toBe("flex");
  expect(await page.locator("h1").evaluate(element => parseFloat(getComputedStyle(element).fontSize))).toBe(36);
  for (const viewport of referenceViewports) {
    await page.setViewportSize(viewport);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("wheel smoothing initializes and keyboard scrolling remains native", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await addScrollableTestContent(page);
  await page.mouse.move(100, 100);
  await page.mouse.wheel(0, 600);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(400);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.keyboard.press("PageDown");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
});

test("reduced motion and repeated preference changes clean up the smoothing lifecycle", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "native");
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
  await addScrollableTestContent(page);
  await page.keyboard.press("PageDown");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
  for (let cycle = 0; cycle < 3; cycle++) {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    await expect(page.locator("html")).toHaveClass(/lenis/);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "native");
    await expect(page.locator("html")).not.toHaveClass(/lenis/);
  }
});

test("native nested scrolling and same-page anchors remain usable", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await addScrollableTestContent(page);
  await page.evaluate(() => {
    const box = document.createElement("div");
    box.id = "nested-scroll-test";
    box.dataset.nativeScroll = "";
    Object.assign(box.style, { position: "fixed", top: "10px", right: "10px", width: "160px", height: "120px", overflow: "auto", overscrollBehavior: "contain" });
    box.innerHTML = '<div style="height:800px">Nested scroll fixture</div>';
    document.body.append(box);
    const target = document.createElement("section");
    target.id = "anchor-test";
    target.tabIndex = -1;
    target.textContent = "Anchor fixture";
    document.body.append(target);
    const link = document.createElement("a");
    link.href = "#anchor-test";
    link.id = "anchor-link-test";
    link.textContent = "Anchor fixture link";
    document.querySelector("main")?.prepend(link);
  });
  await page.locator("#nested-scroll-test").hover();
  await page.mouse.wheel(0, 300);
  await expect.poll(() => page.locator("#nested-scroll-test").evaluate(element => element.scrollTop)).toBeGreaterThan(100);
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await page.locator("#anchor-link-test").click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(1000);
});

test("server content remains usable without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const response = await page.goto(baseURL!);
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Create with Kate" })).toBeVisible();
  await context.close();
});
