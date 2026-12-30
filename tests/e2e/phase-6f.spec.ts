import type { Locator, Page } from "@playwright/test";
import { test, expect } from "../helpers/browser";

const field = (page: Page) => page.locator(".playground-field");
const matrix = (node: Locator) => node.evaluate(el => {
  const { m41, m42, a } = new DOMMatrix(getComputedStyle(el).transform);
  return { x: m41, y: m42, scale: a };
});
const offset = (page: Page) => matrix(page.locator(".playground-tiles"));
const ready = async (page: Page) => {
  await page.waitForLoadState("load");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", /smooth|native/);
};
const go = async (page: Page, route: string) => {
  await page.goto(route);
  await ready(page);
};
const menu = async (page: Page, route: string) => {
  await page.locator(".menu-trigger").press("Enter");
  await page.locator('.menu-list a[href="' + route + '"]').press("Enter");
  await expect(page).toHaveURL(new RegExp(route + "$"));
  await ready(page);
};
const stationary = async (page: Page) => {
  const position = await offset(page);
  await page.waitForTimeout(180);
  expect(await offset(page)).toEqual(position);
  expect(await page.evaluate(() => [scrollX, scrollY])).toEqual([0, 0]);
  await expect(page.locator(".playground-tiles")).toHaveCSS("filter", "none");
};

test("Contact header, stationary title, five masked actions, reversible preview and strip", async ({ page, browserName }) => {
  await go(page, "/contact");
  await expect(page.locator(".site-header")).toHaveCSS("transform", "none");
  await expect(page.locator("#contact-page-title")).toHaveCSS("transform", "none");
  const links = page.locator(".contact-page-action");
  for (const link of await links.all()) {
    const label = link.locator("span span").first();
    await link.hover();
    await expect.poll(async () => Math.abs((await matrix(label)).y + 27.6)).toBeLessThan(1);
    await page.mouse.move(1, 1);
  }
  const blur = page.locator('[data-motion-target="viewport-blur"]');
  await expect(blur.locator("span")).toHaveCount(8);
  await expect(blur).toHaveCSS("height", "150px");
  if (browserName === "webkit") {
    // Default WebKit skips anchors on Tab. Use keyboard modality on the focused link.
    await links.nth(1).focus();
    await page.keyboard.press("ArrowRight");
  } else {
    await links.first().focus();
    await page.keyboard.press("Tab");
  }
  await expect(blur).toBeHidden();
  await expect(links.nth(1)).toBeFocused();
  await expect.poll(async () => (await matrix(links.nth(1).locator("span span").first())).y).toBeLessThan(-27);
  for (const y of [300, 1200, 0]) {
    await page.evaluate(y => scrollTo(0, y), y);
    await expect.poll(async () => Math.abs((await matrix(page.locator(".contact-preview-layer"))).y + y / 10)).toBeLessThan(1);
    if (y === 1200) await expect.poll(async () => (await matrix(page.locator(".home-contact-strip"))).x).toBeLessThan(-3);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".home-track-copy")).toHaveCount(0);
  await expect(page.locator(".contact-preview-layer")).toHaveCSS("transform", "none");
  await expect(links.nth(1).locator("span span").first()).toHaveCSS("transform", "none");
});

test("Resume fades once, work and profile respond, copy restores and failure announces", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator.clipboard, "writeText", { value: async () => {
      if (document.body.dataset.copied) throw new Error("denied");
      document.body.dataset.copied = "true";
    } });
  });
  await go(page, "/resume");
  await expect(page.locator(".resume-intro .resume-inner")).toHaveCSS("opacity", "1");
  const portfolio = page.locator(".resume-profile-actions a").first();
  await portfolio.hover();
  await expect(portfolio).toHaveCSS("color", "rgb(29, 100, 255)");
  const cv = page.locator(".resume-profile-actions a").nth(1);
  await cv.hover();
  await expect(cv).toHaveCSS("color", "rgb(29, 100, 255)");
  const copy = page.locator(".resume-copy-email");
  await copy.press("Enter");
  await expect(copy).toHaveText("Copied!");
  await expect(copy).toHaveText("hello@katepearzel.com");
  await copy.press("Enter");
  await expect(page.locator(".resume-copy-status")).toHaveText("Copy unavailable");
  const card = page.locator(".resume-work-card").first();
  await card.hover();
  await expect(card.locator(".resume-work-content")).toHaveCSS("background-color", "rgb(29, 100, 255)");
  const heading = page.locator("#education .resume-heading");
  await heading.evaluate(n => n.scrollIntoView({ block: "center" }));
  await expect.poll(() => heading.evaluate(n => +getComputedStyle(n).opacity), { intervals: [25] }).toBeLessThan(.98);
  await expect(heading).toHaveCSS("opacity", "1");
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(180);
  await heading.evaluate(n => n.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(200);
  await expect(heading).not.toHaveAttribute("style", /opacity/);
  await expect(page.locator(".site-footer")).toHaveCount(0);
});

test("Resume all eight sections support activation and retain focus with the audited offsets", async ({ page }) => {
  await go(page, "/resume");
  const toggle = page.locator(".resume-nav-toggle");
  const ids = ["about", "work", "experience", "education", "skills", "stack", "contact", "intro"];
  for (const [index, id] of ids.entries()) {
    // The source keeps the tablet/desktop navigation open after each selection.
    if (await toggle.getAttribute("aria-expanded") !== "true") await toggle.press("Enter");
    const action = page.locator('.resume-navigation a[href="#' + id + '"]');
    if (index % 2) await action.click();
    else await action.press("Enter");
    const section = page.locator("#" + id);
    await expect(section).toBeFocused();
    await expect(page).toHaveURL(new RegExp("#" + id + "$"));
    await expect.poll(() => section.evaluate(n => {
      const y = n.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(n).scrollMarginTop);
      return Math.abs(scrollY - Math.max(0, Math.min(y, document.documentElement.scrollHeight - innerHeight)));
    })).toBeLessThanOrEqual(1);
  }
  await expect(page.locator("[data-source-asset=asset-294]")).toHaveAttribute("href", "/media/documents/kate-pearzel-cayabyab-cv.pdf");
});

test("Playground interpolates to the drag target, coasts to a bounded stop and releases capture", async ({ page }) => {
  await go(page, "/playground");
  await expect(field(page)).toHaveCSS("transform", "none");
  await page.mouse.move(300, 350);
  await page.mouse.down();
  await page.mouse.move(420, 430, { steps: 4 });
  await expect(field(page)).toHaveAttribute("data-panning", "true");
  await expect.poll(() => offset(page)).toEqual({ x: 120, y: 80, scale: 1 });
  await page.mouse.up();
  await expect(field(page)).toHaveAttribute("data-panning", "false");
  await expect.poll(async () => (await offset(page)).x).toBeGreaterThan(120);
  await page.waitForTimeout(1100);
  const end = await offset(page);
  expect(end.x).toBeLessThanOrEqual(540);
  expect(end.y).toBeGreaterThan(80);
  expect(end.y).toBeLessThanOrEqual(500);
  await page.mouse.move(1, 1);
  await stationary(page);
  await page.reload();
  await ready(page);
  await expect.poll(() => offset(page)).toEqual({ x: 0, y: 0, scale: 1 });
});

test("Playground wheel easing, capped displacement, blur and cancellation stop at rest", async ({ page }) => {
  await go(page, "/playground");
  const plot = field(page);
  await plot.evaluate(n => n.dispatchEvent(new WheelEvent("wheel", { deltaX: 60, deltaY: 2000, cancelable: true, bubbles: true })));
  await expect.poll(async () => (await offset(page)).y, { intervals: [15] }).toBeLessThan(0);
  await expect.poll(() => offset(page)).toEqual({ x: -24, y: -48, scale: 1 });
  await stationary(page);
  for (const action of ["pointercancel", "blur", "lostpointercapture"]) {
    await plot.evaluate(n => n.addEventListener("pointerdown", e => n.setAttribute("data-test-id", String((e as PointerEvent).pointerId)), { once: true }));
    await page.mouse.move(400, 340);
    await page.mouse.down();
    await page.mouse.move(480, 390);
    await expect(plot).toHaveAttribute("data-panning", "true");
    await plot.evaluate((n, action) => {
      const pointerId = Number(n.getAttribute("data-test-id"));
      if (!n.hasPointerCapture(pointerId)) throw new Error("missing capture");
      if (action === "blur") window.dispatchEvent(new Event("blur"));
      else n.dispatchEvent(new PointerEvent(action, { pointerId }));
      if (n.hasPointerCapture(pointerId)) throw new Error("capture leaked");
    }, action);
    await page.mouse.up();
    await expect(plot).toHaveAttribute("data-panning", "false");
    await stationary(page);
  }
  await plot.focus();
  for (let i = 0; i < 22; i++) await page.keyboard.press("ArrowRight");
  await expect(page.locator('.playground-tile[data-column="22"]')).not.toHaveCount(0);
  await page.setViewportSize({ width: 390, height: 900 });
  await expect(page.locator(".playground-tile").first()).toHaveCSS("width", "200px");
  await expect.poll(() => page.locator(".playground-tile").evaluateAll(nodes => nodes.some(n => {
    const { x, y } = n.getBoundingClientRect();
    return x >= 0 && x < 264 && y >= 75 && y < 339;
  }))).toBe(true);
  await stationary(page);
});

test("live reduction settles motion, keeps direct field pan and Resume keyboard navigation", async ({ page }) => {
  await go(page, "/playground");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "native");
  await expect(field(page)).toHaveCSS("transform", "none");
  await field(page).press("ArrowLeft");
  await expect.poll(() => offset(page)).toEqual({ x: 364, y: 0, scale: 1 });
  await stationary(page);
  await menu(page, "/resume");
  await page.locator(".resume-nav-toggle").press("Enter");
  await page.locator('.resume-navigation [href="#skills"]').press("Enter");
  await expect(page.locator("#skills")).toBeInViewport();
  await expect(page.locator("#skills .resume-heading")).toHaveCSS("opacity", "1");
  await expect(page.locator(".resume-work-card[style]")).toHaveCount(0);
});

test("Playground touch release and inertia use the isolated field", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "Touch movement uses Chromium CDP");
  await page.setViewportSize({ width: 390, height: 900 });
  await go(page, "/playground");
  const session = await context.newCDPSession(page);
  await session.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
  await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 260, y: 450 }] });
  for (const x of [230, 200, 170]) await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: 450 }] });
  await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await expect.poll(async () => (await offset(page)).x).toBeLessThan(-90);
  await expect(field(page)).toHaveAttribute("data-panning", "false");
  await page.waitForTimeout(1100);
  await stationary(page);
  await session.detach();
});

test("two client cycles release Contact triggers, field gesture ownership and Resume observers", async ({ page }) => {
  test.skip(process.env.PW_SERVER_MODE === "production", "Requires the development-only motion counter fixture");
  await go(page, "/foundation-validation");
  type Probes = { __motionCounts(): number[]; __trackCounts(): number[] };
  const counts = () => page.evaluate(() => {
    const probe = window as unknown as Probes;
    return [...probe.__motionCounts(), ...probe.__trackCounts()];
  });
  await page.getByText("Visit Work").click();
  await expect(page).toHaveURL(/\/work$/);
  for (let i = 0; i < 2; i++) {
    await menu(page, "/contact");
    await expect.poll(counts).toEqual([2, 0, 1, 0, 1]);
    await page.mouse.move(300, 330);
    await page.mouse.wheel(0, 420);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100);
    await menu(page, "/playground");
    await expect.poll(counts).toEqual([0, 0, 0, 0, 0]);
    await field(page).evaluate(n => n.dispatchEvent(new WheelEvent("wheel", { deltaY: 100, cancelable: true, bubbles: true })));
    await expect.poll(async () => (await offset(page)).y).toBe(-40);
    await page.mouse.move(300, 330);
    await page.mouse.down();
    await page.mouse.move(390, 450);
    await menu(page, "/resume");
    await page.mouse.up();
    await expect.poll(counts).toEqual([0, 0, 0, 0, 0]);
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    await page.mouse.wheel(0, 420);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100);
  }
});
