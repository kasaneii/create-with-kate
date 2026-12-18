import { expect, test } from "../helpers/browser";

test("tablet menu captions control the link baseline without moving desktop or narrowing mobile", async ({ page }) => {
  await page.goto("/work");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await page.locator(".menu-trigger").press("Enter");
  for (const width of [1200, 1199, 1024, 810, 809, 390, 320]) {
    await page.setViewportSize({ width, height: width >= 810 ? 1000 : 900 });
    const first = page.locator(".menu-list a").first();
    const y = width >= 1200 ? 124.797 : width >= 810 ? 121.203 : 102.797;
    await expect.poll(async () => Math.abs((await first.boundingBox())!.y - y)).toBeLessThanOrEqual(1);
    const panel = page.locator(".menu-panel");
    // Firefox can lay out 100vw at a fractional CSS width. Verify exact
    // coverage of the dialog and its integer viewport width independently.
    const dialogWidth = await page.locator(".site-menu").evaluate(node => getComputedStyle(node).width);
    await expect(panel).toHaveCSS("width", width >= 810 ? "500px" : dialogWidth);
    expect(await panel.evaluate((node: HTMLElement) => node.offsetWidth)).toBe(width >= 810 ? 500 : width);
    if (width >= 810 && width < 1200) {
      const contact = page.locator(".menu-details .menu-label").first();
      await expect(contact).toHaveCSS("font-size", "11px");
      expect(Math.abs((await contact.boundingBox())!.y - 583.203)).toBeLessThanOrEqual(1);
    }
  }
  await page.setViewportSize({ width: 1024, height: 600 });
  await page.locator(".menu-socials a").last().focus();
  await expect(page.locator(".menu-socials a").last()).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(page.locator(".menu-trigger")).toBeFocused();
});

test("the Resume menu keeps links under the pointer during its reveal", async ({ page }) => {
  await page.goto("/resume");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await page.evaluate(() => document.fonts.ready);
  await page.locator(".resume-navigation summary").press("Enter");
  const work = page.locator('.resume-navigation a[href="#work"]');
  const box = (await work.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await expect.poll(() => work.evaluate(node => node.closest("nav")!.getAnimations().length)).toBe(0);
  expect(Math.abs((await work.boundingBox())!.x - box.x)).toBeLessThanOrEqual(1);
  await page.mouse.up();
  await expect(page.locator("#work")).toBeFocused();
  await expect(page).toHaveURL(/#work$/);
});

test("temporary glyphs and the centered booking button stay inside the narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.addInitScript(() => {
    const sample = () => {
      const root = document.documentElement;
      if (document.querySelector("[data-glyph]") && root.scrollWidth > innerWidth) {
        root.dataset.entranceOverflow = String(root.scrollWidth);
      }
      if (document.readyState !== "complete" || document.querySelector("[data-glyph]")) requestAnimationFrame(sample);
    };
    const observer = new MutationObserver(() => {
      if (!document.querySelector("[data-glyph]")) return;
      observer.disconnect();
      sample();
    });
    observer.observe(document, { childList: true, subtree: true });
  });
  await page.goto("/case-study/upcountry-manpower-agency");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("[data-glyph]")).toHaveCount(0);
  expect(await page.locator("html").getAttribute("data-entrance-overflow")).toBeNull();
  const cta = page.locator(".booking-link-contact");
  await cta.scrollIntoViewIfNeeded();
  const box = (await cta.boundingBox())!;
  expect(box.width).toBe(319);
  expect(Math.abs(box.x + box.width / 2 - 160)).toBeLessThanOrEqual(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("the contact title can wrap without scripts or the display font", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 900 } });
  try {
    await page.route("**/*.woff2*", route => route.abort());
    await page.goto(baseURL + "/work/alex-carter");
    await expect(page.locator(".home-contact-title")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  } finally {
    await page.close();
  }
});

test("initializing related motion cannot move a pressed project link", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work/lumenvoice");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "native");
  const link = page.locator('a[rel="prev"]');
  await page.evaluate(() => document.fonts.ready);
  await link.evaluate(node => node.scrollIntoView({ block: "center" }));
  const box = (await link.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  expect(Math.abs((await link.boundingBox())!.y - box.y)).toBeLessThanOrEqual(1);
  await page.mouse.up();
  await expect(page).toHaveURL(/\/work\/techsourcify#hero$/);
});
