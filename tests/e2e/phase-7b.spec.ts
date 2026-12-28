import type { CDPSession, Page } from "@playwright/test";
import { expect, test } from "../helpers/browser";

// Phase 7B: cursor, touch and device interactions. Everything here is browser
// emulation (desktop engines with emulated touch, viewport and media). It is not
// physical-device coverage; the manual checklist lives in PHASE-7B-REPORT.md.

async function home(page: Page) {
  await page.goto("/");
  await expect(page.locator(".home-loader")).toBeHidden();
  await expect(page.locator(".home-title")).toHaveCSS("transform", "none");
}

const scrollTop = (page: Page) => page.evaluate(() => Math.round(scrollY));

test("the pointer dot follows the mouse across the homepage, above the header, blur and menu", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await home(page);
  const dot = page.locator(".pointer-dot");
  await expect(dot).toHaveAttribute("aria-hidden", "true");
  await expect(dot).toHaveCSS("pointer-events", "none");

  // Source: a 16px #7c7c7c circle at the pointer minus (9, 11), normal blending,
  // native cursor kept, direct tracking with no easing.
  await page.mouse.move(600, 400);
  await expect(dot).toHaveCSS("opacity", "1");
  await expect(dot).toHaveCSS("background-color", "rgb(124, 124, 124)");
  await expect(dot).toHaveCSS("mix-blend-mode", "normal");
  expect(await dot.boundingBox()).toEqual({ x: 591, y: 389, width: 16, height: 16 });
  expect(await page.evaluate(() => getComputedStyle(document.body).cursor)).toBe("auto");

  // The dot covers the hotspot but never takes the element under the pointer.
  const identity = (await page.locator(".header-identity").boundingBox())!;
  // WebKit reports whole-pixel pointer coordinates, so aim at a whole pixel.
  const point = [Math.round(identity.x + identity.width / 2), Math.round(identity.y + identity.height / 2)] as const;
  await page.mouse.move(...point);
  await expect.poll(async () => (await dot.boundingBox())?.x).toBeCloseTo(point[0] - 9, 0);
  expect(await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest("a")?.className, point)).toBe("header-identity");

  // Whole homepage, not only the Hero, at the same viewport position while scrolling.
  for (const top of [2500, 9000]) {
    await page.evaluate(y => window.scrollTo(0, y), top);
    await page.mouse.move(700, 500);
    await expect.poll(async () => (await dot.boundingBox())?.y).toBeCloseTo(489, 1);
    await expect(dot).toHaveCSS("opacity", "1");
  }

  // Above the modal menu: hiding the dot changes the pixels over the opaque panel.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator(".menu-trigger").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.locator(".menu-list ul")).toHaveCSS("opacity", "1");
  await expect(page.locator(".menu-panel")).toHaveCSS("transform", "none");
  await page.mouse.move(1150, 600, { steps: 3 });
  await expect(dot).toHaveCSS("opacity", "1");
  expect(await dot.evaluate(element => element.matches(":popover-open"))).toBe(true);
  const clip = { x: 1141, y: 589, width: 16, height: 16 };
  const withDot = await page.screenshot({ clip });
  await dot.evaluate(element => { element.style.visibility = "hidden"; });
  const withoutDot = await page.screenshot({ clip });
  await dot.evaluate(element => { element.style.visibility = ""; });
  expect(withDot.equals(withoutDot)).toBe(false);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();

  // Leaving the document or the window hides it; returning shows it again.
  await page.mouse.move(400, 300);
  await expect(dot).toHaveCSS("opacity", "1");
  await page.evaluate(() => document.documentElement.dispatchEvent(new PointerEvent("pointerout", { bubbles: true, pointerType: "mouse" })));
  await expect(dot).toHaveCSS("opacity", "0");
  await page.mouse.move(420, 320);
  await expect(dot).toHaveCSS("opacity", "1");
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await expect(dot).toHaveCSS("opacity", "0");
  await page.mouse.move(440, 340);
  await expect(dot).toHaveCSS("opacity", "1");

  // Hybrid devices: touch input hides the dot instead of moving it.
  await page.evaluate(() => window.dispatchEvent(new PointerEvent("pointerdown", { clientX: 100, clientY: 100, pointerType: "touch" })));
  await expect(dot).toHaveCSS("opacity", "0");
  expect((await dot.boundingBox())?.x).toBe(431);

  // Text selection still works through the decorative layer.
  const statement = (await page.locator(".home-statement").boundingBox())!;
  await page.mouse.move(statement.x + 4, statement.y + 12);
  await page.mouse.down();
  await page.mouse.move(statement.x + statement.width - 4, statement.y + 12, { steps: 6 });
  await page.mouse.up();
  expect((await page.evaluate(() => String(getSelection()))).length).toBeGreaterThan(5);
});

test("only the homepage renders the pointer dot", async ({ page }) => {
  for (const route of ["/work", "/case-study", "/contact", "/resume", "/playground", "/work/alex-carter"]) {
    await page.goto(route);
    await page.mouse.move(500, 400);
    await expect(page.locator(".pointer-dot")).toHaveCount(0);
  }
});

test("touch-only and reduced-motion visitors keep the native cursor alone", async ({ browser, baseURL, browserName }) => {
  // Firefox has no isMobile emulation, so its touch context still reports a fine pointer.
  const touch = browserName === "firefox"
    ? { hasTouch: true, viewport: { width: 390, height: 844 } }
    : { hasTouch: true, isMobile: true, deviceScaleFactor: 3, viewport: { width: 390, height: 844 } };
  const touchContext = await browser.newContext(touch);
  try {
    const page = await touchContext.newPage();
    await page.goto(baseURL!);
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    await expect(page.locator(".home-loader")).toBeHidden();
    await page.touchscreen.tap(200, 400);
    await expect(page.locator(".pointer-dot")).toHaveCSS("opacity", "0");
    if (browserName !== "firefox") await expect(page.locator(".pointer-dot")).toBeHidden();
  } finally {
    await touchContext.close();
  }

  const reducedContext = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  try {
    const page = await reducedContext.newPage();
    await page.goto(baseURL!);
    // The provider marks hydration; the dot's media listeners mount in the same pass.
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "native");
    const dot = page.locator(".pointer-dot");
    await page.mouse.move(500, 400);
    await expect(dot).toBeHidden();
    // Live preference changes add and remove the listeners.
    await page.emulateMedia({ reducedMotion: "no-preference" });
    // The media change event arrives asynchronously; the popover opens as the listeners attach.
    await expect.poll(() => dot.evaluate(element => element.matches(":popover-open"))).toBe(true);
    await page.mouse.move(520, 420);
    await expect(dot).toHaveCSS("opacity", "1");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(dot).toBeHidden();
    await page.mouse.move(540, 440);
    await expect(dot).toBeHidden();
  } finally {
    await reducedContext.close();
  }
});

test("keyboard, focus and scrollbar scrolling interrupt the remaining wheel glide", async ({ page, browserName }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/work");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(700, 450);
  const html = page.locator("html");
  const glide = async (delta: number) => {
    for (let i = 0; i < 3; i++) {
      await page.mouse.wheel(0, delta);
      await page.waitForTimeout(45);
    }
    await expect(html).toHaveClass(/lenis-smooth/);
  };
  const settle = () => expect(html).not.toHaveClass(/lenis-smooth/, { timeout: 8000 });

  // Lenis smoothing is unchanged: a wheel gesture still glides (about two seconds).
  await glide(240);
  await page.keyboard.press("End");
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  await expect.poll(() => scrollTop(page)).toBeGreaterThanOrEqual(max - 2);
  await settle();

  await glide(-240);
  await page.keyboard.press("Home");
  await expect.poll(() => scrollTop(page)).toBe(0);
  await settle();

  // A swallowed key would leave the page at the glide target, 720px down.
  for (const key of ["PageDown", "Space"]) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(() => scrollTop(page)).toBe(0);
    await glide(240);
    await page.keyboard.press(key);
    await expect.poll(() => scrollTop(page), { message: key }).toBeGreaterThan(780);
    await settle();
  }

  // Tab focus scrolling keeps the newly focused link in view. WebKit does not tab
  // to links by default, so it checks the keys and scrollbar only.
  const links = page.locator("footer a[href]");
  const count = browserName === "webkit" ? 0 : await links.count();
  if (count) {
    await links.nth(count - 2).focus();
    await expect(links.nth(count - 2)).toBeInViewport();
    await settle();
    await glide(-240);
    await page.keyboard.press("Tab");
    await expect(links.nth(count - 1)).toBeFocused();
    await page.waitForTimeout(2500);
    await expect(links.nth(count - 1)).toBeInViewport();
  }

  // Pressing the page scrollbar (right of the client area) stops the glide at once.
  await page.evaluate(() => window.scrollTo(0, 0));
  await settle();
  await glide(240);
  await page.evaluate(() => document.documentElement.dispatchEvent(new PointerEvent("pointerdown", {
    bubbles: true, button: 0, pointerType: "mouse", clientX: document.documentElement.clientWidth + 2, clientY: 300,
  })));
  await expect(html).not.toHaveClass(/lenis-smooth/, { timeout: 500 });
});

// Source arrow: the up-right icon rests turned 45° clockwise (pointing right).
const restingArrow = "matrix(0.707107, 0.707107, -0.707107, 0.707107, 0, 0)";

test("the Resume work-card arrow rests pointing right and turns up-right on hover and focus", async ({ page, browser, baseURL, browserName }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/resume");
  const card = page.locator(".resume-work-card").first();
  const arrow = card.locator(".resume-work-content svg");
  await card.scrollIntoViewIfNeeded();
  await expect(arrow).toHaveCSS("transform", restingArrow);
  // 18px icon centred on the card title, as in the source.
  const [icon, title] = [(await arrow.boundingBox())!, (await card.locator("h3").boundingBox())!];
  expect(icon.width).toBeCloseTo(25.46, 1);
  expect(icon.y + icon.height / 2).toBeCloseTo(title.y + title.height / 2, 0);
  // Sampled source turn: .3s, cubic-bezier(.45, 0, .55, 1), counter-clockwise to 0°.
  expect(await arrow.evaluate(element => getComputedStyle(element).transition)).toContain("transform 0.3s cubic-bezier(0.45, 0, 0.55, 1)");
  await card.hover();
  await expect(arrow).toHaveCSS("transform", "none");
  await page.mouse.move(5, 450);
  await expect(arrow).toHaveCSS("transform", restingArrow);

  // Keyboard focus shows the same turn. WebKit does not tab to links by default.
  if (browserName !== "webkit") {
    await page.locator(".resume-view-work").focus();
    await page.keyboard.press("Tab");
    await expect(card).toBeFocused();
    await expect(arrow).toHaveCSS("transform", "none");
  }

  // Reduced motion keeps both orientations but switches without a turn.
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  try {
    const reduced = await context.newPage();
    await reduced.goto(baseURL + "/resume");
    const still = reduced.locator(".resume-work-card").first();
    await still.scrollIntoViewIfNeeded();
    await expect(still.locator("svg")).toHaveCSS("transform", restingArrow);
    expect(await still.locator("svg").evaluate(element => getComputedStyle(element).transitionDuration)).toBe("0s");
    await still.hover();
    await expect(still.locator("svg")).toHaveCSS("transform", "none");
  } finally {
    await context.close();
  }
});

test("Resume work and action cards keep hover for fine pointers only", async ({ page, browser, baseURL, browserName }) => {
  const blue = "rgb(29, 100, 255)";
  const outline = "rgb(170, 170, 170) 0px 0px 0px 1px inset";
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/resume");
  const card = page.locator(".resume-work-card").first();
  const action = page.locator(".resume-action-card").first();
  await card.scrollIntoViewIfNeeded();
  await card.hover();
  await expect(card.locator(".resume-work-content")).toHaveCSS("background-color", blue);
  await action.scrollIntoViewIfNeeded();
  await action.hover();
  await expect(action).toHaveCSS("box-shadow", outline);

  // Firefox cannot emulate a coarse-only pointer, so the touch half runs in Chromium and WebKit.
  if (browserName === "firefox") return;
  const context = await browser.newContext({ hasTouch: true, isMobile: true, deviceScaleFactor: 3, viewport: { width: 390, height: 844 } });
  try {
    const touch = await context.newPage();
    await touch.goto(baseURL + "/resume");
    await touch.evaluate(() => document.addEventListener("click", event => {
      if ((event.target as Element).closest(".resume-work-card, .resume-action-card")) event.preventDefault();
    }, true));
    // The source's card variants ignore taps, so nothing sticks after one.
    for (const [locator, property, idle] of [
      [touch.locator(".resume-work-card").first(), "background-color", "rgba(0, 0, 0, 0)"],
      [touch.locator(".resume-action-card").first(), "box-shadow", "none"],
    ] as const) {
      await locator.scrollIntoViewIfNeeded();
      await locator.tap();
      const target = property === "background-color" ? locator.locator(".resume-work-content") : locator;
      await touch.waitForTimeout(500);
      await expect(target).toHaveCSS(property, idle);
    }
    await expect(touch.locator(".resume-work-card").first().locator("svg")).toHaveCSS("transform", restingArrow);
    await expect(touch).toHaveURL(/\/resume$/);
  } finally {
    await context.close();
  }
});

async function swipe(cdp: CDPSession, page: Page, x: number, from: number, to: number) {
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y: from }] });
  for (let step = 1; step <= 8; step++) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: from + (to - from) * step / 8 }] });
    await page.evaluate(() => new Promise(requestAnimationFrame));
  }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await page.waitForTimeout(400);
}

test("the touch menu locks the page, scrolls its panel, survives rotation and rapid taps", async ({ browser, baseURL, browserName }) => {
  test.skip(browserName !== "chromium", "Touch gestures use Chromium CDP");
  const context = await browser.newContext({ hasTouch: true, isMobile: true, deviceScaleFactor: 3, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await page.goto(baseURL + "/work");
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    await swipe(cdp, page, 200, 700, 200);
    await expect.poll(() => scrollTop(page)).toBeGreaterThan(300);
    const reading = await scrollTop(page);

    const trigger = page.getByRole("button", { name: "Open menu" });
    const dialog = page.getByRole("dialog");
    const close = dialog.getByRole("button", { name: "Close menu", exact: true });
    await trigger.tap();
    await expect(dialog).toBeVisible();
    await expect(close).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("hidden");
    await swipe(cdp, page, 200, 700, 200);
    expect(await scrollTop(page)).toBe(reading);
    await close.tap();
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
    expect(await scrollTop(page)).toBe(reading);

    // Landscape: the panel scrolls natively inside the dialog while the page stays put.
    // Phase 7C.1: returning to portrait after scrolling the panel keeps the reading position.
    await trigger.tap();
    await expect(dialog).toBeVisible();
    const panel = page.locator(".menu-panel");
    await expect(panel).toHaveCSS("transform", "none");
    await page.setViewportSize({ width: 844, height: 390 });
    await expect(close).toBeInViewport();
    await expect.poll(() => panel.evaluate(element => element.scrollHeight > element.clientHeight)).toBe(true);
    await swipe(cdp, page, 420, 340, 60);
    await expect.poll(() => panel.evaluate(element => element.scrollTop)).toBeGreaterThan(0);
    expect(await scrollTop(page)).toBe(reading);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(844);
    await page.setViewportSize({ width: 390, height: 844 });
    await expect.poll(() => scrollTop(page)).toBe(reading);
    await close.tap();
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
    expect(await scrollTop(page)).toBe(reading);

    // Rapid taps where the trigger and close control overlap settle into one consistent state.
    const box = (await trigger.boundingBox())!;
    for (let tap = 0; tap < 7; tap++) {
      await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
      await page.waitForTimeout(90);
    }
    await page.waitForTimeout(1500);
    const open = await dialog.isVisible();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe(open ? "hidden" : "");
    await expect(page.locator("html")).toHaveClass(open ? /lenis-stopped/ : /^(?!.*lenis-stopped)/);
    if (open) await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
    await expect(page.locator("html")).not.toHaveClass(/lenis-stopped/);
    const settled = await scrollTop(page);
    await swipe(cdp, page, 200, 600, 300);
    await expect.poll(() => scrollTop(page)).toBeGreaterThan(settled);
    await cdp.detach();
  } finally {
    await context.close();
  }
});

test("toolbar-sized height changes and landscape keep the header, Hero minimum, blur and zoom", async ({ page }) => {
  // D083: the Hero keeps its 630px minimum; otherwise it fills the small viewport (svh).
  for (const [width, height] of [[390, 664], [390, 745], [390, 844], [844, 390], [1024, 600]] as const) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.locator(".home-loader")).toBeHidden();
    expect.soft((await page.locator(".home-hero").boundingBox())!.height, `${width}x${height} Hero`).toBeCloseTo(Math.max(630, height), 0);
    await page.evaluate(() => window.scrollTo(0, 1500));
    await expect.poll(async () => (await page.locator(".site-header").boundingBox())?.y, `${width}x${height} header`).toBe(20);
    const blur = (await page.locator("[data-motion-target='viewport-blur']").boundingBox())!;
    expect.soft(blur.y + blur.height, `${width}x${height} blur`).toBeCloseTo(height, 0);
    expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), `${width}x${height} overflow`).toBe(width);
  }
  // Pinch zoom and user scaling stay available.
  const viewport = await page.locator("meta[name='viewport']").getAttribute("content");
  expect(viewport).toBe("width=device-width, initial-scale=1");
});
