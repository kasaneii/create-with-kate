import { expect, test } from "../helpers/browser";

test("responsive transitions keep headings and media inside their intended layout", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const viewports = [
    [320, 600], [375, 900], [500, 750],
    [809, 900], [810, 800], [811, 1000], [840, 900],
    [1199, 1000], [1200, 1000], [1201, 1000],
    [1727, 1000], [1728, 1000], [1729, 1000], [2560, 1000],
  ] as const;
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(page.locator(".home-recent-ticker"), String(width)).toBeVisible({ visible: width >= 1728 });
    const title = page.getByRole("heading", { name: "Showreel" });
    const ink = await title.evaluate(node => {
      const range = document.createRange();
      range.selectNodeContents(node);
      const { left, right } = range.getBoundingClientRect();
      return { left, right };
    });
    expect(ink.left, String(width)).toBeGreaterThanOrEqual(-1);
    expect(ink.right, String(width)).toBeLessThanOrEqual(width + 1);
    if (width < 1728) {
      const media = await page.locator(".home-showreel-frame").boundingBox();
      expect(media?.height).toBeCloseTo(height * (width < 810 ? 0.3 : 0.5), 0);
    }
    expect((await page.getByRole("contentinfo").boundingBox())?.height).toBeCloseTo(664, 0);
  }
});

test("homepage navigation works at both layouts without external asset requests", async ({ page, baseURL }) => {
  const requests: string[] = [];
  page.on("request", request => {
    const url = new URL(request.url());
    if (["http:", "https:"].includes(url.protocol) && url.origin !== new URL(baseURL!).origin) requests.push(url.hostname);
  });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const opener = page.getByRole("button", { name: "Open menu" });
    await opener.focus();
    await opener.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Close menu", exact: true })).toBeFocused();
    await expect(dialog.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("aria-current", "page");
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("hidden");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
  }
  const auditedTools = ["https://react.dev/", "https://nextjs.org/", "https://tailwindcss.com/", "https://www.figma.com/", "https://getbootstrap.com/", "https://www.framer.com/", "https://www.shopify.com/", "https://wordpress.com/", "https://github.com/", "https://gsap.com/"];
  expect(await page.locator(".home-tool-link").evaluateAll(nodes => nodes.map(node => (node as HTMLAnchorElement).href))).toEqual(auditedTools);
  await expect(page.getByRole("link", { name: "Book a call" })).toHaveAttribute("href", "https://cal.com/katepearzel/call");
  await expect(page.locator(".home-testimonial-card blockquote")).toHaveCount(6);
  expect(requests).toEqual([]);
});

test("touch menu supports taps and Chromium keeps native swipe scrolling", async ({ browser, browserName, baseURL }) => {
  const context = await browser.newContext({ hasTouch: true, viewport: { width: 390, height: 760 } });
  try {
    const page = await context.newPage();
    await page.goto(baseURL!);
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    const button = page.getByRole("button", { name: "Open menu" });
    await button.tap();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Close menu", exact: true }).tap();
    await expect(dialog).toBeHidden();
    if (browserName === "chromium") {
      const cdp = await context.newCDPSession(page);
      await expect(page.locator("html")).not.toHaveClass(/lenis-stopped/);
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 150, y: 570 }] });
      for (const y of [550, 500, 450, 400, 350, 300, 250, 200]) {
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 150, y }] });
        await page.evaluate(() => new Promise(requestAnimationFrame));
      }
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200);
      await cdp.detach();
    }
  } finally {
    await context.close();
  }
});
