import { mkdir } from "node:fs/promises";
import type { Page } from "@playwright/test";
import { expect, test } from "../helpers/browser";

const evidence = ".git/phase6f/interactions";
const screenshot = { style: "nextjs-portal { visibility: hidden; }" };
const offset = (page: Page) => page.locator(".playground-tiles").evaluate(node => ({
  x: parseFloat((node as HTMLElement).style.getPropertyValue("--field-x")),
  y: parseFloat((node as HTMLElement).style.getPropertyValue("--field-y")),
}));
const field = (page: Page) => page.getByRole("region", { name: "Artwork field" });

// Playwright's wheel API is translated by each browser into a native event.
async function wheelMovement(page: Page, x: number, y: number) {
  await field(page).evaluate(node => {
    node.removeAttribute("data-test-wheel");
    node.addEventListener("wheel", event => {
      const wheel = event as WheelEvent;
      const mode = wheel.deltaMode;
      const units = mode === WheelEvent.DOM_DELTA_LINE ? [16, 16]
        : mode === WheelEvent.DOM_DELTA_PAGE ? [node.clientWidth, node.clientHeight] : [1, 1];
      node.setAttribute("data-test-wheel", JSON.stringify([wheel.deltaX * units[0]!, wheel.deltaY * units[1]!]));
    }, { once: true });
  });
  await page.mouse.wheel(x, y);
  await expect(field(page)).toHaveAttribute("data-test-wheel", /^\[/);
  const [pixelX, pixelY] = JSON.parse((await field(page).getAttribute("data-test-wheel"))!) as [number, number];
  const pan = (delta: number) => Math.max(-120, Math.min(120, delta)) * 0.4;
  return { x: pan(pixelX), y: pan(pixelY) };
}

test("Playground supports desktop pointer capture, both axes, wheel pan and ordinary image clicks", async ({ page }) => {
  // Reduced motion preserves the original direct displacement contract.
  // The normal-motion release trajectory is checked in phase-6f.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1920, height: 1000 });
  expect((await page.goto("/playground"))?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Playground" })).toBeVisible();
  await expect(field(page)).toHaveCSS("cursor", "grab");
  await page.mouse.move(700, 450);
  await page.mouse.down();
  await expect(field(page)).toHaveCSS("cursor", "grabbing");
  await page.mouse.move(845, 560, { steps: 8 });
  await expect.poll(() => offset(page)).toEqual({ x: 145, y: 110 });
  await page.mouse.up();
  await expect(field(page)).toHaveCSS("cursor", "grab");
  await page.mouse.move(950, 620);
  await expect.poll(() => offset(page)).toEqual({ x: 145, y: 110 });
  const wheel = await wheelMovement(page, 70, 50);
  expect(wheel.x).toBeGreaterThan(0);
  expect(wheel.y).toBeGreaterThan(0);
  await expect.poll(() => offset(page)).toEqual({ x: 145 - wheel.x, y: 110 - wheel.y });
  await page.mouse.click(950, 620);
  await expect(page).toHaveURL(/\/playground$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await page.evaluate(() => [window.scrollX, window.scrollY])).toEqual([0, 0]);
  await mkdir(evidence, { recursive: true });
  await page.screenshot({ ...screenshot, path: evidence + "/desktop-drag-and-wheel.png" });
});

test("Playground handles mobile touch movement and cancellation", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "Native touch dispatch uses Chromium CDP");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("/playground");
  // CDP dispatch bypasses Playwright actionability. Wait for hydration first.
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "native");
  const session = await context.newCDPSession(page);
  await session.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
  await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 180, y: 450 }] });
  await expect(field(page)).toHaveAttribute("data-panning", "true");
  await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 90, y: 370 }] });
  await expect.poll(() => offset(page)).toEqual({ x: -90, y: -80 });
  await session.send("Input.dispatchTouchEvent", { type: "touchCancel", touchPoints: [] });
  await expect(field(page)).toHaveAttribute("data-panning", "false");
  await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 100, y: 390 }] });
  await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 112, y: 412 }] });
  await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await expect.poll(() => offset(page)).toEqual({ x: -78, y: -58 });
  expect(await page.evaluate(() => [window.scrollX, window.scrollY, document.documentElement.scrollWidth])).toEqual([0, 0, 390]);
  await session.detach();
  await mkdir(evidence, { recursive: true });
  await page.screenshot({ ...screenshot, path: evidence + "/mobile-touch.png" });
});

test("Playground keyboard pans beyond a viewport with reduced motion and leaves focus navigation available", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/playground");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "native");
  await field(page).focus();
  await expect(field(page)).toHaveAccessibleDescription(/arrow keys/i);
  for (let index = 0; index < 12; index++) await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowDown");
  await expect.poll(() => offset(page)).toEqual({ x: -4368, y: -364 });
  await expect(page.locator('.playground-tile[data-column="12"][data-row="1"]')).toHaveCount(1);
  await expect(page.locator('.playground-tile[data-column="0"][data-row="0"]')).toHaveCount(0);
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowUp");
  await expect.poll(() => offset(page)).toEqual({ x: -4004, y: 0 });
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("Playground lets Lenis resume normal document scrolling and reentry handles each wheel gesture once", async ({ page }) => {
  await page.goto("/playground");
  const openMenu = async () => page.getByRole("button", { name: "Open menu" }).click();
  for (let visit = 0; visit < 2; visit++) {
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    await expect.poll(() => offset(page)).toEqual({ x: 0, y: 0 });
    await page.mouse.move(500, 400);
    const wheel = await wheelMovement(page, 0, 100);
    expect(wheel.y).toBeGreaterThan(0);
    await expect.poll(() => offset(page)).toEqual({ x: 0, y: -wheel.y });
    await openMenu();
    await page.getByRole("link", { name: "Contact", exact: true }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    await page.mouse.move(500, 400);
    await page.mouse.wheel(0, 500);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100);
    await openMenu();
    await page.getByRole("link", { name: "Playground", exact: true }).click();
    await expect(page).toHaveURL(/\/playground$/);
  }
});

test("Playground's title and initial composition render without client scripts", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 900 } });
  try {
    const page = await context.newPage();
    expect((await page.goto(baseURL + "/playground"))?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "Playground" })).toBeVisible();
    await expect(page.locator('.playground-tile[data-column="0"][data-row="0"] .playground-artwork'))
      .toHaveAttribute("data-source-asset", "asset-223");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  } finally {
    await context.close();
  }
});
