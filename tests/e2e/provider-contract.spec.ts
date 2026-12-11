import { test, expect } from "../helpers/browser";

test("ScrollTrigger follows Lenis and overlay locks release correctly", async ({ page }) => {
  test.skip(process.env.PW_SERVER_MODE === "production", "Temporary fixture is never part of production.");
  await page.goto("/foundation-validation");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await page.mouse.move(500, 500);
  await page.mouse.wheel(0, 500);
  await expect.poll(async () => Number(await page.getByTestId("trigger-progress").textContent())).toBeGreaterThan(0.3);
  await page.getByRole("button", { name: "Lock test scroll" }).click();
  const lockedAt = await page.evaluate(() => scrollY);
  await page.mouse.move(500, 500);
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => scrollY)).toBeCloseTo(lockedAt, 0);
  await page.getByRole("button", { name: "Release test scroll" }).click();
  await page.getByRole("button", { name: "Move test scroll" }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(1200);
  await expect.poll(async () => Number(await page.getByTestId("trigger-progress").textContent())).toBe(1);
});

test("preference-driven teardown leaves no duplicate wheel listener", async ({ page }) => {
  await page.addInitScript(() => {
    const active = new Set<EventListenerOrEventListenerObject>();
    const add = EventTarget.prototype.addEventListener;
    const remove = EventTarget.prototype.removeEventListener;
    EventTarget.prototype.addEventListener = function(type, callback, options) {
      if (this === window && type === "wheel" && callback) active.add(callback);
      return add.call(this, type, callback, options);
    };
    EventTarget.prototype.removeEventListener = function(type, callback, options) {
      if (this === window && type === "wheel" && callback) active.delete(callback);
      return remove.call(this, type, callback, options);
    };
    Object.defineProperty(window, "__testWheelListeners", { get: () => active.size });
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  const listeners = () => page.evaluate(() => Reflect.get(window, "__testWheelListeners") as number);
  const activeCount = await listeners();
  expect(activeCount).toBeGreaterThan(0);
  for (let cycle = 0; cycle < 3; cycle++) {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "native");
    expect(await listeners()).toBe(activeCount - 1);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    expect(await listeners()).toBe(activeCount);
  }
});
