import { expect, test } from "../helpers/browser";

test("the assembled homepage keeps the ten sections and one shared header and footer", async ({ page }) => {
  await page.goto("/");
  expect(await page.locator("main > section").evaluateAll(sections => sections.map(section => [...section.classList].find(name => name.startsWith("home-"))))).toEqual([
    "home-hero",
    "home-intro",
    "home-showreel",
    "home-work-history",
    "home-recent",
    "home-services",
    "home-technology",
    "home-testimonials",
    "home-contact",
  ]);
  await expect(page.getByRole("banner")).toHaveCount(1);
  const footer = page.getByRole("contentinfo");
  await expect(footer).toHaveCount(1);
  await expect(footer.locator("a")).toHaveCount(6);
  await expect(footer.getByRole("link", { name: "See my work" })).toHaveAttribute("href", "/work");
  await expect(footer.getByRole("link", { name: "Pieces of the Process" })).toHaveAttribute("href", "/playground");
  const top = footer.getByRole("link", { name: "Back to top" });
  // Scroll first so WebKit does not click the old hit area mid-release.
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(() => footer.evaluate(el => Math.abs(el.getBoundingClientRect().bottom - innerHeight))).toBeLessThanOrEqual(1);
  await top.click();
  await expect(page).toHaveURL(/#main-content$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(2);
});

test("the booking control has its original destination and a keyboard-accessible portrait state", async ({ page }) => {
  await page.goto("/");
  const booking = page.getByRole("link", { name: "Book a call" });
  await expect(booking).toHaveCount(1);
  await expect(booking).toHaveAttribute("href", "https://cal.com/katepearzel/call");
  await booking.focus();
  await expect(booking).toBeFocused();
  await expect(booking.locator(".booking-contact-people")).toBeVisible();
  await expect(booking.locator("img")).toHaveAttribute("src", /\/media\/people\/kate-booking-portrait-\d+\.webp$/);
});

test("the compact CTA and footer remain available without animation initialization", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: "reduce", viewport: { width: 320, height: 900 } });
  try {
    const page = await context.newPage();
    await page.goto(baseURL!);
    await expect(page.getByRole("heading", { name: "Get in Touch" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Book a call" })).toBeVisible();
    await expect(page.getByText("LET'S BEGIN", { exact: true })).toBeHidden();
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "Back to top" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await context.close();
  }
});
