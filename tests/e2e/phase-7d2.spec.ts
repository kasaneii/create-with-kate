import type { Locator, Page } from "@playwright/test";
import { expect, test } from "../helpers/browser";

// Phase 7D.2 (D089): exact Phosphor core 2.1.1 drawings replace the provisional
// icons. Each check pins the path data, rendered box, tint and rotation measured
// on the original Framer site, and confirms no icon is fetched from Framer.

const path = {
  arrowUpRight: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z",
  arrowUpRightBold: "M204,64V168a12,12,0,0,1-24,0V93L72.49,200.49a12,12,0,0,1-17-17L163,76H88a12,12,0,0,1,0-24H192A12,12,0,0,1,204,64Z",
  arrowUp: "M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z",
  arrowUpBold: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z",
  x: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z",
  sealCheck: "M225.86,102.82c",
  mapPin: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Z",
  linkSimple: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64",
  downloadSimple: "M224,144v64a8,8,0,0,1-8,8H40",
  copy: "M216,32H88a8,8,0,0,0-8,8V80H40",
  dribbble: "M128,24A104,104,0,1,0,232,128",
  linkedin: "M216,24H40A16,16,0,0,0,24,40V216",
};
const grey = "rgb(124, 124, 124)";
const iconTint = "rgb(89, 89, 89)";
const turned45 = "matrix(0.707107, 0.707107, -0.707107, 0.707107, 0, 0)";

async function expectIcon(svg: Locator, d: string, size: number, color: string) {
  await expect(svg).toHaveAttribute("viewBox", "0 0 256 256");
  await expect(svg).toHaveAttribute("aria-hidden", "true");
  expect(await svg.locator("path").getAttribute("d")).toMatch(new RegExp("^" + d.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  await expect(svg).toHaveCSS("width", size + "px");
  await expect(svg).toHaveCSS("height", size + "px");
  await expect(svg).toHaveCSS("color", color);
}

function trackFramerIcons(page: Page) {
  const requests: string[] = [];
  page.on("request", request => { if (/phosphor|framer\.com|framerusercontent/.test(request.url())) requests.push(request.url()); });
  return requests;
}

test("Resume icons use the exact Phosphor drawings, sizes and tints", async ({ page }) => {
  const external = trackFramerIcons(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/resume");
  const intro = page.locator("#intro");
  await expectIcon(intro.locator(".resume-profile-meta .resume-place-icon"), path.mapPin, 14, iconTint);
  await expectIcon(intro.getByRole("link", { name: "Visit my portfolio" }).locator("svg"), path.linkSimple, 16, grey);
  await expectIcon(intro.locator(".resume-download-icon"), path.downloadSimple, 16, grey);
  await expectIcon(intro.locator(".resume-copy-icon"), path.copy, 16, iconTint);
  await expectIcon(intro.getByRole("link", { name: "Dribbble" }).locator("svg"), path.dribbble, 16, iconTint);
  await expectIcon(intro.getByRole("link", { name: "LinkedIn" }).locator("svg"), path.linkedin, 16, iconTint);
  await expectIcon(page.locator(".resume-view-work svg"), path.arrowUpRight, 16, iconTint);
  await expectIcon(page.locator(".resume-timeline .resume-place-icon").first(), path.mapPin, 14, grey);
  // The old placeholders are gone: no "?" glyph, no pseudo-element squares.
  await expect(intro.locator(".resume-download-icon")).not.toHaveText("?");
  expect(await page.locator(".resume-place").first().evaluate(element => getComputedStyle(element, "::before").content)).toBe("none");

  // Stack rows: a 16px arrow centred in an 18px slot, 4px after the name; blue on hover.
  const row = page.locator(".resume-stack a").first();
  const arrow = row.locator(".resume-tool-name svg");
  await expectIcon(arrow, path.arrowUpRight, 16, grey);
  await expect(arrow).toHaveCSS("margin-left", "1px");
  await row.scrollIntoViewIfNeeded();
  await row.hover();
  await expect(arrow).toHaveCSS("color", "rgb(29, 100, 255)");

  // Contact cards: Phosphor ArrowUp turned 45° clockwise, unchanged on hover.
  const card = page.locator(".resume-action-card").first();
  const up = card.locator("svg");
  await expectIcon(up, path.arrowUp, 20, grey);
  await expect(up).toHaveCSS("rotate", "45deg");
  await card.scrollIntoViewIfNeeded();
  await card.hover();
  await expect(up).toHaveCSS("rotate", "45deg");
  expect((await up.boundingBox())!.width).toBeCloseTo(28.28, 1);
  expect(external).toEqual([]);
});

test("the Resume work-card arrow is the Phosphor ArrowUpRight with the approved turn", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/resume");
  const card = page.locator(".resume-work-card").first();
  const arrow = card.locator(".resume-work-content svg");
  await card.scrollIntoViewIfNeeded();
  await expectIcon(arrow, path.arrowUpRight, 18, grey);
  await expect(arrow).toHaveCSS("transform", turned45);
  // Source measurements at 1440px: rotated box 25.5px at (302.3, 267.9) in the card.
  const [icon, box] = [(await arrow.boundingBox())!, (await card.boundingBox())!];
  expect(icon.x - box.x).toBeCloseTo(302.3, 0);
  expect(icon.y - box.y).toBeCloseTo(267.9, 0);
  await card.hover();
  await expect(arrow).toHaveCSS("transform", "none");
  await expect(arrow).toHaveCSS("color", "rgb(10, 10, 10)");
});

test("the Resume menu toggle draws the Phosphor X and keeps its turn", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/resume");
  const toggle = page.getByRole("button", { name: "Resume sections" });
  const icon = toggle.locator("svg");
  expect(await icon.locator("path").getAttribute("d")).toBe(path.x);
  await expect(icon).toHaveCSS("width", "16px");
  await expect(icon).toHaveCSS("rotate", "45deg");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(icon).toHaveCSS("rotate", "none");
});

test("homepage Testimonials badges use the filled Phosphor SealCheck", async ({ page }) => {
  const external = trackFramerIcons(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const badges = page.locator(".home-testimonial-badge");
  await expect(badges).toHaveCount(6);
  await expectIcon(badges.first(), path.sealCheck, 20, "rgb(0, 153, 255)");
  expect(external).toEqual([]);
});

test("Recent works hover arrows match the source at 1920px", async ({ page, browser, baseURL }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("/");
  await expect(page.locator(".home-loader")).toBeHidden();
  const view = page.locator(".home-recent-view").first();
  const live = page.locator(".home-recent-facts dd .text-link").first();
  const viewArrow = view.locator(".home-recent-arrow");
  const liveArrow = live.locator(".home-recent-arrow");
  expect(await viewArrow.locator("path").getAttribute("d")).toBe(path.arrowUpBold);
  expect(await liveArrow.locator("path").getAttribute("d")).toBe(path.arrowUpRightBold);
  await view.scrollIntoViewIfNeeded();
  await page.mouse.move(5, 5);
  await expect(viewArrow).toHaveCSS("opacity", "0");
  await expect(viewArrow).toHaveCSS("rotate", "90deg");
  const offset = async (arrow: Locator, host: Locator) => (await arrow.boundingBox())!.x - (await host.boundingBox())!.x;
  expect(await offset(viewArrow, view)).toBeCloseTo(-16, 0);
  await view.hover();
  await expect(viewArrow).toHaveCSS("opacity", "1");
  await expect.poll(() => offset(viewArrow, view)).toBeCloseTo(-8, 0);
  await live.hover();
  await expect(liveArrow).toHaveCSS("opacity", "1");
  await expect.poll(() => offset(liveArrow, live)).toBeCloseTo(0, 0);

  // Reduced motion keeps the approved static links: no arrow, no slide.
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1920, height: 1080 } });
  try {
    const reduced = await context.newPage();
    await reduced.goto(baseURL + "/");
    await expect(reduced.locator(".home-recent-view .home-recent-arrow").first()).toBeHidden();
  } finally {
    await context.close();
  }
});

// D090: below 1728px the source runs the same hover at 11px for every width
// (measured at 1440, 1200, 1000, 810, 809, 600 and 390): an 11px arrow moves from
// -11px to 0 in front of both links, the text slides 11px and stays ink.
for (const width of [1440, 1000, 810, 600, 390]) {
  test(`Recent works hover arrows match the source at ${width}px with a mouse`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator(".home-loader")).toBeHidden();
    const ink = "rgb(23, 23, 23)";
    for (const host of [page.locator(".home-recent-view").first(), page.locator(".home-recent-facts dd .text-link").first()]) {
      const arrow = host.locator(".home-recent-arrow");
      const text = host.locator("> span");
      await host.scrollIntoViewIfNeeded();
      await page.mouse.move(2, 2);
      await expect(arrow).toHaveCSS("opacity", "0");
      await expect(arrow).toHaveCSS("width", "11px");
      const dx = async (locator: Locator) => (await locator.boundingBox())!.x - (await host.boundingBox())!.x;
      await expect.poll(() => dx(arrow)).toBeCloseTo(-11, 0);
      await expect.poll(() => dx(text)).toBeCloseTo(0, 0);
      // The arrow top sits 2.2px below the text top at rest, as measured on the source.
      const textTop = await text.evaluate(element => { const range = document.createRange(); range.selectNodeContents(element); return range.getBoundingClientRect().y; });
      // Glyph boxes differ by about 1px between engines; the source was measured in Chromium.
      if (browserName === "chromium") expect((await arrow.boundingBox())!.y - textTop).toBeCloseTo(2.2, 0);
      await host.hover();
      await expect(arrow).toHaveCSS("opacity", "1");
      await expect.poll(() => dx(arrow)).toBeCloseTo(0, 0);
      await expect.poll(() => dx(text)).toBeCloseTo(11, 0);
      await expect(host).toHaveCSS("color", ink);
      await expect(arrow).toHaveCSS("color", ink);
    }
  });
}

test("Recent works hover arrows follow keyboard focus and never stick on touch", async ({ page, browser, baseURL }) => {
  await page.setViewportSize({ width: 1000, height: 900 });
  await page.goto("/");
  await expect(page.locator(".home-loader")).toBeHidden();
  const view = page.locator(".home-recent-view").first();
  await view.focus();
  await expect(view).toBeFocused();
  await expect(view.locator(".home-recent-arrow")).toHaveCSS("opacity", "1");
  await expect(view).toHaveCSS("color", "rgb(23, 23, 23)");

  const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  try {
    const touch = await context.newPage();
    await touch.goto(baseURL + "/");
    expect(await touch.evaluate(() => matchMedia("(hover: hover) and (pointer: fine)").matches)).toBe(false);
    const link = touch.locator(".home-recent-view").first();
    await link.scrollIntoViewIfNeeded();
    await expect(link.locator(".home-recent-arrow")).toBeHidden();
    await expect(link.locator("> span")).toHaveCSS("transform", "none");
  } finally {
    await context.close();
  }
});

test("Resume social hover, location tint and copy icon match the source", async ({ page }) => {
  const blue = "rgb(29, 100, 255)";
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/resume");
  const intro = page.locator("#intro");
  // Source profile location text: rgb(138,138,145); the timeline locations stay muted.
  await expect(intro.locator(".resume-profile-meta.resume-place")).toHaveCSS("color", "rgb(138, 138, 145)");
  await expect(page.locator(".resume-timeline .resume-place").first()).toHaveCSS("color", grey);
  // The copy icon sits at the source position (x 374 at 1440px, 108 at 390px).
  const copyIcon = intro.locator(".resume-copy-icon");
  expect((await copyIcon.boundingBox())!.x).toBeCloseTo(374, 0);

  // From 810px the source turns both the text and the icon blue on hover.
  const dribbble = intro.getByRole("link", { name: "Dribbble" });
  await dribbble.hover();
  await expect(dribbble).toHaveCSS("color", blue);
  await expect(dribbble.locator("svg")).toHaveCSS("color", blue);

  // Below 810px the source has no hover change; keyboard focus still shows blue.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.mouse.move(2, 2);
  expect((await copyIcon.boundingBox())!.x).toBeCloseTo(108, 0);
  const linkedin = intro.getByRole("link", { name: "LinkedIn" });
  await linkedin.scrollIntoViewIfNeeded();
  await linkedin.hover();
  await expect(linkedin).toHaveCSS("color", grey);
  await expect(linkedin.locator("svg")).toHaveCSS("color", iconTint);
  // A key press first puts every engine in keyboard modality, so focus() matches :focus-visible.
  await page.keyboard.press("Shift");
  await linkedin.focus();
  await expect(linkedin).toBeFocused();
  expect(await linkedin.evaluate(element => element.matches(":focus-visible"))).toBe(true);
  await expect(linkedin.locator("svg")).toHaveCSS("color", blue);
});

test("the Contact page keeps its own action arrow", async ({ page }) => {
  await page.goto("/contact");
  const icon = page.locator(".contact-page-action svg").first();
  await expect(icon).toHaveAttribute("viewBox", "0 0 24 24");
});
