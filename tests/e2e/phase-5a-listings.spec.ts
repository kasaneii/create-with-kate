import { expect, test } from "../helpers/browser";

test("homepage navigation reaches both audited listings", async ({ page, baseURL }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "See all works" }).click();
  await expect(page).toHaveURL(baseURL + "/work");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Selected Works");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.focus();
  await menu.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("dialog").getByRole("link", { name: "Case Studies" }).click();
  await expect(page).toHaveURL(baseURL + "/case-study");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Selected Case Studies");
  await expect(page.getByRole("dialog")).toBeHidden();
});

for (const [route, first, count] of [["work", "LumenVoice", 11], ["case-study", "UMA", 3]] as const) {
  test(route + " cards are keyboard accessible with local media geometry", async ({ page }) => {
    const external: string[] = [];
    page.on("request", request => {
      if (/framerusercontent\.com|mux\.com/.test(request.url())) external.push(request.url());
    });
    await page.goto("/" + route, { waitUntil: "networkidle" });
    await expect(page.locator(".listing-card-link")).toHaveCount(count);
    const firstCard = page.getByRole("link", { name: first, exact: true });
    await firstCard.focus();
    await expect(firstCard).toBeFocused();
    await expect(page.locator("main iframe, main video")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Book a call" })).toHaveAttribute("href", "https://cal.com/katepearzel/call");
    await page.getByRole("link", { name: "Back to top" }).click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(2);
    expect(external).toEqual([]);
  });

  test(route + " remains readable without JavaScript at a recovered width", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 1000 } });
    try {
      const page = await context.newPage();
      await page.goto(baseURL + "/" + route);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator(".listing-card-link")).toHaveCount(count);
      await expect(page.getByRole("link", { name: first, exact: true })).toBeVisible();
    } finally {
      await context.close();
    }
  });
}
