import type { CDPSession, Page } from "@playwright/test";
import { expect, test } from "../helpers/browser";

// Phase 7C.1: Playground viewport and gestures, and the menu lock across rotation.
// Everything here is browser emulation. Desktop engines resolve vh, svh, lvh and
// dvh to the same height, so real toolbar behavior stays on the device checklist
// in PHASE-7C1-REPORT.md.

const field = (page: Page) => page.getByRole("region", { name: "Artwork field" });
const offset = (page: Page) => page.locator(".playground-tiles").evaluate(node => ({
  x: Math.round(parseFloat((node as HTMLElement).style.getPropertyValue("--field-x"))),
  y: Math.round(parseFloat((node as HTMLElement).style.getPropertyValue("--field-y"))),
}));

// The visible field (from its top to the bottom of the clipped page) must lie inside
// the rendered tile window, and the document itself must not scroll.
const layout = (page: Page) => page.evaluate(() => {
  const main = document.querySelector("main")!.getBoundingClientRect();
  const area = document.querySelector(".playground-field")!.getBoundingClientRect();
  const tiles = [...document.querySelectorAll(".playground-tile")].map(tile => tile.getBoundingClientRect());
  const covered = Math.min(...tiles.map(tile => tile.left)) <= 0 && Math.min(...tiles.map(tile => tile.top)) <= area.top &&
    Math.max(...tiles.map(tile => tile.right)) >= innerWidth && Math.max(...tiles.map(tile => tile.bottom)) >= main.bottom;
  const root = document.documentElement;
  return {
    main: Math.round(main.height), fieldTop: Math.round(area.top), viewport: innerHeight, covered,
    scroll: [scrollX, scrollY, root.scrollWidth - innerWidth, root.scrollHeight - innerHeight],
  };
});

async function open(page: Page) {
  await page.goto("/playground");
  // CDP dispatch bypasses Playwright actionability. Wait for hydration first.
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", /smooth|native/);
  await expect(field(page)).toHaveCSS("opacity", "1");
}

test("Playground follows the visible viewport through toolbar, rotation and window resizes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page);
  expect(await page.evaluate(() => CSS.supports("height", "100dvh"))).toBe(true);
  await expect(field(page)).toHaveCSS("touch-action", "pinch-zoom");

  // Keyboard pans one pitch per arrow (264px below 810px).
  await field(page).focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowDown");
  await expect.poll(() => offset(page)).toEqual({ x: -264, y: -264 });

  // Toolbar-sized height changes, both orientations, tablets, a short window and desktop.
  for (const [width, height] of [[390, 764], [390, 844], [844, 390], [932, 430], [1024, 1366], [1366, 1024], [320, 480], [1920, 1080]] as const) {
    await page.setViewportSize({ width, height });
    await expect.poll(async () => (await layout(page)).viewport).toBe(height);
    await expect.poll(async () => (await layout(page)).covered, { message: width + "x" + height }).toBe(true);
    const state = await layout(page);
    expect(state.main).toBe(height);
    expect(state.fieldTop).toBe(75);
    expect(state.scroll).toEqual([0, 0, 0, 0]);
    expect(await offset(page)).toEqual({ x: -264, y: -264 });
  }
});

test("Playground keeps browser zoom, ignores secondary buttons and never selects or follows links", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page);
  await field(page).evaluate(node => {
    node.dataset.prevented = "";
    window.addEventListener("wheel", event => { node.dataset.prevented += event.defaultPrevented ? "1" : "0"; }, { passive: true });
  });
  await page.mouse.move(720, 600);

  // Ctrl+wheel (also a trackpad pinch) is left to the browser and does not pan.
  await page.keyboard.down("Control");
  await page.mouse.wheel(0, 100);
  await page.keyboard.up("Control");
  await expect(field(page)).toHaveAttribute("data-prevented", "0");
  await page.waitForTimeout(300);
  expect(await offset(page)).toEqual({ x: 0, y: 0 });
  // Firefox applies that zoom (to 90%) per site and keeps it for every later page on this origin in
  // the same browser, which shifted pointer input in later tests. Restore 100% (Phase 7D.3 closure).
  // Ctrl+0 does not reach the browser here, so reverse the step with the opposite Ctrl+wheel.
  await page.keyboard.down("Control");
  await page.mouse.wheel(0, -100);
  await page.keyboard.up("Control");
  await expect.poll(() => page.evaluate(() => innerWidth)).toBe(1440);
  expect(await offset(page)).toEqual({ x: 0, y: 0 });

  // Middle and right buttons do not start a drag.
  for (const button of ["middle", "right"] as const) {
    await page.mouse.down({ button });
    await page.mouse.move(660, 560, { steps: 4 });
    await page.mouse.up({ button });
    await page.keyboard.press("Escape");
  }
  expect(await offset(page)).toEqual({ x: 0, y: 0 });

  // A drag that ends over a header link neither navigates nor selects the title.
  const identity = (await page.locator(".header-identity").boundingBox())!;
  const x = Math.round(identity.x + identity.width / 2);
  await page.mouse.move(x, 500);
  await page.mouse.down();
  await page.mouse.move(x, Math.round(identity.y + identity.height / 2), { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(/\/playground$/);
  expect(await page.evaluate(() => getSelection()?.toString())).toBe("");
  // WebKit otherwise selects the title when a drag leaves the field.
  await page.mouse.move(720, 600);
  await page.mouse.down();
  await page.mouse.move(720, 2, { steps: 10 });
  await page.mouse.move(1430, 2, { steps: 5 });
  await page.mouse.up();
  expect(await page.evaluate(() => getSelection()?.toString())).toBe("");
  await expect(field(page)).toHaveAttribute("data-panning", "false");
});

async function touch(cdp: CDPSession, type: "touchStart" | "touchMove" | "touchEnd", points: { x: number; y: number; id?: number }[]) {
  await cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points });
}

test("two fingers zoom the page while one finger still pans the field", async ({ browser, baseURL, browserName }) => {
  test.skip(browserName !== "chromium", "Multi-touch dispatch uses Chromium CDP");
  const context = await browser.newContext({ hasTouch: true, isMobile: true, deviceScaleFactor: 3, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto(baseURL + "/playground");
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    await expect(field(page)).toHaveCSS("opacity", "1");
    const cdp = await context.newCDPSession(page);
    await field(page).evaluate(node => {
      node.dataset.cancels = "0";
      node.addEventListener("pointercancel", () => { node.dataset.cancels = String(Number(node.dataset.cancels) + 1); });
    });

    // One finger: a 1:1 drag, then release travel.
    await touch(cdp, "touchStart", [{ x: 250, y: 500 }]);
    for (let step = 1; step <= 6; step++) {
      await touch(cdp, "touchMove", [{ x: 250 - step * 10, y: 500 }]);
      await page.evaluate(() => new Promise(requestAnimationFrame));
    }
    await expect(field(page)).toHaveAttribute("data-panning", "true");
    await touch(cdp, "touchEnd", []);
    await expect(field(page)).toHaveAttribute("data-panning", "false");
    await expect.poll(async () => (await offset(page)).x).toBeLessThan(-60);
    await page.waitForTimeout(1200);
    const rest = await offset(page);

    // Two fingers: the browser takes the pinch, cancels the drag pointer and zooms.
    await touch(cdp, "touchStart", [{ x: 200, y: 500, id: 1 }]);
    await touch(cdp, "touchStart", [{ x: 200, y: 500, id: 1 }, { x: 250, y: 600, id: 2 }]);
    for (let step = 1; step <= 5; step++) {
      await touch(cdp, "touchMove", [{ x: 200 - step * 8, y: 500 - step * 8, id: 1 }, { x: 250 + step * 8, y: 600 + step * 8, id: 2 }]);
      await page.evaluate(() => new Promise(requestAnimationFrame));
    }
    await touch(cdp, "touchEnd", []);
    await expect(field(page)).toHaveAttribute("data-cancels", /[1-9]/);
    await expect(field(page)).toHaveAttribute("data-panning", "false");
    expect(await page.evaluate(() => visualViewport!.scale)).toBeGreaterThan(1.5);
    await page.waitForTimeout(1200);
    const after = await offset(page);
    // Only the movement before the browser claimed the gesture reaches the field, with no release travel.
    expect(Math.abs(after.x - rest.x)).toBeLessThan(20);
    expect(Math.abs(after.y - rest.y)).toBeLessThan(20);
    expect(await page.evaluate(() => [scrollX, scrollY])).toEqual([0, 0]);
    await cdp.detach();
  } finally {
    await context.close();
  }
});

test("a touch drag keeps capture through an orientation change and releases cleanly", async ({ browser, baseURL, browserName }) => {
  test.skip(browserName !== "chromium", "Touch dispatch uses Chromium CDP");
  const context = await browser.newContext({ hasTouch: true, isMobile: true, deviceScaleFactor: 3, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(String(error)));
    await page.goto(baseURL + "/playground");
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    await expect(field(page)).toHaveCSS("opacity", "1");
    const cdp = await context.newCDPSession(page);
    await touch(cdp, "touchStart", [{ x: 200, y: 500 }]);
    for (let step = 1; step <= 4; step++) await touch(cdp, "touchMove", [{ x: 200 - step * 10, y: 500 }]);
    await expect(field(page)).toHaveAttribute("data-panning", "true");

    await page.setViewportSize({ width: 844, height: 390 });
    await expect.poll(async () => (await layout(page)).covered).toBe(true);
    await expect(field(page)).toHaveAttribute("data-panning", "true");
    for (let step = 1; step <= 4; step++) await touch(cdp, "touchMove", [{ x: 160 - step * 10, y: 300 + step * 10 }]);
    await touch(cdp, "touchEnd", []);
    await expect(field(page)).toHaveAttribute("data-panning", "false");
    await page.waitForTimeout(1200);
    const state = await layout(page);
    expect(state.covered).toBe(true);
    expect(state.main).toBe(390);
    expect(state.scroll).toEqual([0, 0, 0, 0]);
    expect(errors).toEqual([]);
    await cdp.detach();
  } finally {
    await context.close();
  }
});

test("menu navigation after a rotation with the menu open starts the next page at the top", async ({ browser, baseURL, browserName }) => {
  test.skip(browserName !== "chromium", "Rotation anchoring is Chromium mobile emulation");
  const context = await browser.newContext({ hasTouch: true, isMobile: true, deviceScaleFactor: 3, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto(baseURL + "/work");
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    await page.evaluate(() => window.scrollTo(0, 485));
    await expect.poll(() => page.evaluate(() => Math.round(scrollY))).toBe(485);
    await page.getByRole("button", { name: "Open menu" }).tap();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(page.locator(".menu-panel")).toHaveCSS("transform", "none");
    await page.setViewportSize({ width: 844, height: 390 });
    await page.setViewportSize({ width: 390, height: 844 });
    await expect.poll(() => page.evaluate(() => Math.round(scrollY))).toBe(485);
    await dialog.getByRole("link", { name: "Contact", exact: true }).tap();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(dialog).toBeHidden();
    await expect.poll(() => page.evaluate(() => Math.round(scrollY))).toBe(0);
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
  } finally {
    await context.close();
  }
});
