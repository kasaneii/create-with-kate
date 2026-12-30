import { expect, test } from "../helpers/browser";

test("the next three sections keep their source order and links", async ({ page }) => {
  await page.goto("/");
  const sections = page.locator("main > section");
  await expect(sections.nth(7)).toBeVisible();
  await expect(sections.nth(5).getByRole("heading", { level: 2 })).toHaveText("Services");
  await expect(sections.nth(6).getByRole("heading", { level: 2 })).toHaveText("MODERN TECHSTACK");
  await expect(sections.nth(7).getByRole("heading", { level: 2 })).toHaveText("Testimonial© - Reviews");
  await expect(page.locator(".home-service-row h3")).toHaveText(["Brand Strategy", "Digital Design", "Development"]);
  await expect(page.locator(".home-tool-link")).toHaveCount(10);
  await expect(page.getByRole("link", { name: "React", exact: true })).toHaveAttribute("href", "https://react.dev/");
  await expect(page.getByRole("link", { name: "GSAP", exact: true })).toHaveAttribute("href", "https://gsap.com/");
  await expect(page.locator(".home-testimonial-card blockquote")).toHaveCount(6);
  await expect(page.locator("main canvas")).toHaveCount(1);
  await expect(page.locator(".home-color-field canvas")).toHaveCount(1);
  await expect(page.locator("main video:not(.showreel-video), main iframe")).toHaveCount(0);
});

test("new section text is available without script or motion", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: "reduce", viewport: { width: 320, height: 900 } });
  try {
    const page = await context.newPage();
    await page.goto(baseURL!);
    await expect(page.getByRole("heading", { name: "Development" })).toBeVisible();
    await expect(page.getByRole("link", { name: "WordPress" })).toBeVisible();
    await expect(page.getByText("Chris Nutbeen", { exact: true })).toBeVisible();
    const cards = await page.locator(".home-testimonial-card").evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()));
    expect(cards.every(card => card.left >= 0 && card.right <= 320)).toBe(true);
  } finally {
    await context.close();
  }
});
