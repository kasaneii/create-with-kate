import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { expect, test } from "../helpers/browser";

// Phase 7A.1: the shared homepage CTA on project routes, the source Resume
// navigation, the Contact gradient and the persistent global header.
const widths = [1920, 1440, 1280, 1024, 768, 430, 390, 375, 320];
const height = (width: number) => width > 768 ? 1000 : 900;
const manifest = JSON.parse(readFileSync("docs/migration/route-manifest.json", "utf8")) as { routes: { route: string; status: number }[] };
const routes = manifest.routes.filter(entry => entry.status === 200).map(entry => entry.route);
const projectRoutes = routes.filter(route => /^\/(work|case-study)(\/|$)/.test(route));

async function ready(page: Page, route: string) {
  await page.goto(route);
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", /smooth|native/);
  await page.evaluate(() => document.fonts.ready);
  await page.locator(".site-header").evaluate(node => Promise.all(node.getAnimations().map(animation => animation.finished)));
}

// Geometry of the CTA relative to its own section, so routes can be compared.
const ctaGeometry = (page: Page) => page.evaluate(() => {
  const section = document.querySelector(".home-contact")!;
  const box = (selector: string) => {
    const node = section.querySelector(selector)!.getBoundingClientRect();
    const frame = section.getBoundingClientRect();
    return [node.x - frame.x, node.y - frame.y, node.width, node.height].map(value => Math.round(value));
  };
  return {
    section: Math.round(section.getBoundingClientRect().height),
    art: box(".home-contact-art img"),
    title: box(".home-contact-title"),
    labels: box(".home-contact-labels"),
    booking: box(".booking-link-contact"),
    ticker: box(".home-contact-ticker"),
  };
});

// Phase 7A.2 (D081): all sixteen project routes use the listing variant. It keeps the
// homepage content geometry but has its own section height, gradient crop and ticker
// offset (verified against the source in phase-7a2.spec.ts), identical on every route.
const content = ({ title, labels, booking }: Awaited<ReturnType<typeof ctaGeometry>>) => ({ title, labels, booking });

test("all sixteen project routes render the approved shared CTA in its listing variant", async ({ page }) => {
  test.setTimeout(240_000);
  expect(projectRoutes).toHaveLength(16);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await ready(page, "/");
  const home = await ctaGeometry(page);
  await ready(page, "/work");
  const listing = await ctaGeometry(page);
  for (const route of projectRoutes) {
    await ready(page, route);
    const cta = page.locator(".home-contact");
    await expect.soft(cta, route).toHaveCount(1);
    await expect.soft(cta.locator(".home-contact-art img"), route).toHaveAttribute("src", /\/media\/home\/contact-gradient-\d+\.webp$/);
    await expect.soft(cta.locator(".home-contact-art"), route).not.toHaveAttribute("data-media-state");
    await expect.soft(cta.locator(".home-contact-labels li"), route).toHaveCount(6);
    await expect.soft(cta.locator(".home-contact-ticker-track").first().locator("[data-source-asset]"), route).toHaveCount(9);
    // Phase 7D.3: the ticker now shows the source portraits (D091).
    await expect.soft(cta.locator(".home-contact-ticker"), route).not.toHaveAttribute("data-media-state");
    await expect.soft(cta.locator(".home-contact-ticker-track").first().locator("img[data-source-asset]"), route).toHaveCount(9);
    await expect.soft(cta.getByRole("heading", { name: "Get in Touch" }), route).toBeVisible();
    await expect.soft(cta.locator(".booking-link-contact"), route).toHaveAttribute("href", "https://cal.com/katepearzel/call");
    const geometry = await ctaGeometry(page);
    expect.soft(content(geometry), route).toEqual(content(home));
    expect.soft(geometry, route).toEqual(listing);
  }
});

test("the project-route CTA keeps the homepage content at every reference width", async ({ page }) => {
  test.setTimeout(300_000);
  for (const width of widths) {
    await page.setViewportSize({ width, height: height(width) });
    await ready(page, "/");
    const home = await ctaGeometry(page);
    let listing: Awaited<ReturnType<typeof ctaGeometry>> | undefined;
    for (const route of ["/work", "/case-study/molly", "/work/alex-carter"]) {
      await ready(page, route);
      const geometry = await ctaGeometry(page);
      listing ??= geometry;
      expect.soft(content(geometry), route + " at " + width).toEqual(content(home));
      expect.soft(geometry, route + " at " + width).toEqual(listing);
      expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), route + " overflow at " + width).toBe(width);
    }
  }
});

test("a Work detail CTA runs the homepage strip, booking hover and keyboard access", async ({ page }) => {
  await ready(page, "/work/pink-parlour");
  const strip = page.locator(".home-contact-strip");
  await strip.scrollIntoViewIfNeeded();
  await expect.poll(() => strip.evaluate(node => new DOMMatrix(getComputedStyle(node).transform).m41)).toBeLessThan(-3);
  const booking = page.locator(".booking-link-contact");
  await booking.hover();
  await expect(booking.locator(".booking-contact-people")).toHaveCSS("opacity", "1");
  await page.mouse.move(1, 1);
  await booking.focus();
  await expect(booking).toBeFocused();
  await expect(booking).toHaveAttribute("href", "https://cal.com/katepearzel/call");
});

test("the shared CTA title enters at phone width on a case-study listing", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await ready(page, "/case-study");
  const title = page.locator(".home-contact-title");
  await title.scrollIntoViewIfNeeded();
  await expect(title).toBeInViewport();
  await expect.poll(() => title.evaluate(node => getComputedStyle(node).transform)).toBe("none");
});

// Source-measured Resume navigation boxes: [x, y, width, height].
const resumeSource: Record<number, { open: number[]; toggle: number[] }> = {
  1440: { open: [457.3, 16, 525.5, 36], toggle: [698.5, 18, 32, 32] },
  1024: { open: [284.5, 16, 454.9, 36], toggle: [491.7, 18, 32, 32] },
  390: { open: [85, 16, 220, 344], toggle: [179, 32, 32, 32] },
};

const box = async (page: Page, selector: string) => {
  const rect = (await page.locator(selector).boundingBox())!;
  return [rect.x, rect.y, rect.width, rect.height];
};

test("the Resume navigation reproduces the source closed and open layouts", async ({ page }) => {
  for (const width of [1440, 1024, 390]) {
    await page.setViewportSize({ width, height: height(width) });
    await ready(page, "/resume");
    const toggle = page.getByRole("button", { name: "Resume sections" });
    const nav = page.getByRole("navigation", { name: "Resume sections" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(nav).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(nav).toBeVisible();
    await expect(nav.getByRole("link")).toHaveText(["Intro", "About", "Work", "Experience", "Education", "Skills", "Stack", "Contact"]);
    await expect.poll(() => page.locator(".resume-navigation").evaluate(node => node.getAnimations({ subtree: true }).length)).toBe(0);
    const source = resumeSource[width]!;
    const open = await box(page, ".resume-navigation");
    const control = await box(page, ".resume-nav-toggle");
    open.forEach((value, index) => expect(Math.abs(value - source.open[index]!), "open " + width).toBeLessThanOrEqual(1.5));
    control.forEach((value, index) => expect(Math.abs(value - source.toggle[index]!), "toggle " + width).toBeLessThanOrEqual(1.5));
    await expect(page.locator(".resume-navigation")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(toggle).toHaveCSS("background-color", "rgb(244, 244, 247)");
  }
});

test("Resume links never overlap the toggle or the global header at any reference width", async ({ page }) => {
  test.setTimeout(120_000);
  for (const width of widths) {
    await page.setViewportSize({ width, height: height(width) });
    await ready(page, "/resume");
    await page.getByRole("button", { name: "Resume sections" }).click();
    await expect.poll(() => page.locator(".resume-navigation").evaluate(node => node.getAnimations({ subtree: true }).length)).toBe(0);
    const overlaps = await page.evaluate(() => {
      const rect = (node: Element) => node.getBoundingClientRect();
      const hit = (a: DOMRect, b: DOMRect) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      const links = [...document.querySelectorAll(".resume-navigation a")].map(rect);
      const toggle = rect(document.querySelector(".resume-nav-toggle")!);
      const panel = rect(document.querySelector(".resume-navigation")!);
      const header = [...document.querySelectorAll(".site-header .header-location, .site-header .header-actions")]
        .filter(node => getComputedStyle(node).display !== "none").map(rect);
      return {
        toggle: links.filter(link => hit(link, toggle)).length,
        links: links.filter((link, index) => links.some((other, j) => j !== index && hit(link, other))).length,
        header: innerWidth >= 810 ? header.filter(item => hit(item, panel)).length : 0,
        inside: links.every(link => link.left >= panel.left && link.right <= panel.right),
      };
    });
    expect(overlaps, "at " + width).toEqual({ toggle: 0, links: 0, header: 0, inside: true });
  }
});

test("Resume selection keeps the source state per layout and all eight anchors work", async ({ page }) => {
  await ready(page, "/resume");
  const toggle = page.getByRole("button", { name: "Resume sections" });
  const nav = page.getByRole("navigation", { name: "Resume sections" });
  await toggle.click();
  await nav.getByRole("link", { name: "Education" }).click();
  await expect(page).toHaveURL(/#education$/);
  await expect(page.locator("#education")).toBeFocused();
  await expect(nav).toBeVisible();
  await nav.getByRole("link", { name: "Contact" }).press("Escape");
  await expect(nav).toBeHidden();
  await expect(toggle).toBeFocused();
  await page.setViewportSize({ width: 390, height: 900 });
  for (const id of ["intro", "about", "work", "experience", "education", "skills", "stack", "contact"]) {
    await toggle.press("Enter");
    await nav.locator('a[href="#' + id + '"]').press("Enter");
    await expect(page).toHaveURL(new RegExp("#" + id + "$"));
    await expect(page.locator("#" + id)).toBeFocused();
    await expect(nav).toBeHidden();
  }
});

test("the Resume navigation switches state instantly with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await ready(page, "/resume");
  await page.getByRole("button", { name: "Resume sections" }).click();
  expect(await page.locator(".resume-navigation").evaluate(node => node.getAnimations({ subtree: true }).length)).toBe(0);
  await expect(page.getByRole("navigation", { name: "Resume sections" })).toBeVisible();
});

const contactRise = (width: number) => width >= 1728 ? 400 : width >= 810 ? 200 : 100;

test("the Contact gradient is the inverted asset-025 layer measured from the source", async ({ page }) => {
  test.setTimeout(120_000);
  for (const width of widths) {
    await page.setViewportSize({ width, height: height(width) });
    await ready(page, "/contact");
    const art = page.locator(".contact-page-art");
    await expect(art.locator("img")).toHaveAttribute("src", /\/media\/home\/testimonials-transition-\d+\.webp$/);
    await expect(art).toHaveCSS("rotate", "180deg");
    const geometry = await page.evaluate(() => {
      const band = document.querySelector(".contact-page-graphic")!.getBoundingClientRect();
      const layer = document.querySelector(".contact-page-art")!.getBoundingClientRect();
      return { rise: band.top - layer.top, width: layer.width, height: layer.height, scrollWidth: document.documentElement.scrollWidth };
    });
    expect(Math.abs(geometry.rise - contactRise(width)), "rise at " + width).toBeLessThanOrEqual(.5);
    expect(Math.abs(geometry.width - width)).toBeLessThanOrEqual(.5);
    expect(Math.abs(geometry.height - width * 1802 / 3952)).toBeLessThanOrEqual(.5);
    expect(geometry.scrollWidth).toBe(width);
  }
  // The hero stays above the rising layer; the Ticker covers its lower edge.
  const order = await page.evaluate(() => {
    const band = document.querySelector(".contact-page-graphic")!;
    const layer = document.querySelector(".contact-page-art")!;
    const ticker = document.querySelector(".contact-page .home-contact-ticker")!;
    const hero = document.querySelector(".contact-page-hero")!;
    const style = getComputedStyle(layer);
    const pointer = style.pointerEvents;
    // Hit testing skips pointer-events: none, so expose the layer for this probe only.
    (layer as HTMLElement).style.pointerEvents = "auto";
    const top = band.getBoundingClientRect().top;
    scrollTo(0, scrollY + top - innerHeight / 2);
    const y = band.getBoundingClientRect().top;
    const above = document.elementsFromPoint(innerWidth / 2, y - 20);
    const below = document.elementsFromPoint(innerWidth / 2, ticker.getBoundingClientRect().top + 2);
    const index = (stack: Element[], node: Element) => stack.findIndex(item => node.contains(item));
    (layer as HTMLElement).style.removeProperty("pointer-events");
    return {
      heroAbove: index(above, hero) >= 0 && index(above, hero) < index(above, layer),
      tickerAbove: index(below, layer) < 0 || index(below, ticker) < index(below, layer),
      pointer,
    };
  });
  expect(order).toEqual({ heroAbove: true, tickerAbove: true, pointer: "none" });
  await expect(page.getByRole("heading", { name: "Contact Now" })).toBeVisible();
});

const headerHit = (page: Page) => page.evaluate(() => {
  const trigger = document.querySelector(".menu-trigger")!.getBoundingClientRect();
  const hit = document.elementFromPoint(trigger.x + trigger.width / 2, trigger.y + trigger.height / 2);
  const header = document.querySelector(".site-header")!;
  return { hit: !!hit?.closest(".site-header"), top: Math.round(header.getBoundingClientRect().top), position: getComputedStyle(header).position, blend: getComputedStyle(header).mixBlendMode, count: document.querySelectorAll(".site-header").length };
});

for (const width of [1440, 390]) {
  test("the global header stays fixed and reachable on all twenty routes at " + width + "px", async ({ page }) => {
    test.setTimeout(240_000);
    expect(routes).toHaveLength(20);
    await page.setViewportSize({ width, height: height(width) });
    for (const route of routes) {
      await ready(page, route);
      for (const fraction of [0, .5, 1]) {
        await page.evaluate(share => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * share), fraction);
        await page.waitForTimeout(400);
        const state = await headerHit(page);
        expect.soft(state, route + " at " + fraction).toEqual({ hit: true, top: 20, position: "fixed", blend: "difference", count: 1 });
      }
    }
  });
}

test("the menu opens above inner-page content from a scrolled position and restores it", async ({ page }) => {
  await ready(page, "/work/alex-carter");
  await page.evaluate(() => scrollTo(0, 2000));
  await page.waitForTimeout(600);
  const before = await page.evaluate(() => scrollY);
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Main navigation" });
  await expect(dialog).toBeVisible();
  const top = await page.evaluate(() => document.elementFromPoint(innerWidth - 40, innerHeight / 2)?.closest("dialog")?.id);
  expect(top).toBe("site-menu");
  await page.getByRole("button", { name: "Close menu" }).press("Enter");
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  expect(Math.abs(await page.evaluate(() => scrollY) - before)).toBeLessThanOrEqual(1);
});

test("Resume links accept focus in the same frame the navigation opens", async ({ page }) => {
  await ready(page, "/resume");
  await page.getByRole("button", { name: "Resume sections" }).press("Enter");
  // Without waiting for the fade: the links must already be in the tab order.
  expect(await page.evaluate(() => {
    const link = document.querySelector<HTMLAnchorElement>('.resume-navigation a[href="#about"]')!;
    link.focus();
    return document.activeElement === link;
  })).toBe(true);
});

test("Resume section links stay reachable without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  try {
    await page.goto("/resume");
    const nav = page.getByRole("navigation", { name: "Resume sections" });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole("link")).toHaveCount(8);
    await nav.getByRole("link", { name: "Skills" }).click();
    await expect(page).toHaveURL(/#skills$/);
  } finally {
    await context.close();
  }
});
