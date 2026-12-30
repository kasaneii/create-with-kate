import { expect, test } from "../helpers/browser";

test("home sections and project destinations follow the approved order", async ({ page }) => {
  await page.goto("/");
  const headings = page.locator("main > section:nth-of-type(-n+5)").getByRole("heading", { level: 2 });
  await expect(headings).toHaveText(["Years of Experience", "Showreel", "Work History", "Recent Works"]);
  await expect(page.locator(".home-history-row")).toHaveCount(5);
  await expect(page.locator(".home-recent-card")).toHaveCount(4);
  await expect(page.getByRole("link", { name: "See all works" })).toHaveAttribute("href", "/work");
  for (const route of ["sevendollarsites", "alex-carter", "the-builder-brand", "lumenvoice"]) {
    await expect(page.locator('.home-recent-preview[href="/work/' + route + '"]')).toBeVisible();
  }
  await expect(page.locator("main video:not(.showreel-video), main iframe, main canvas:not(.home-color-field canvas)")).toHaveCount(0);
  // Phase 7D.4B (D094): the showreel is the only delivered video; the project videos stay pending.
  await expect(page.locator("main video.showreel-video")).toHaveCount(1);
  await expect(page.locator(".home-color-field canvas")).toHaveCount(1);
});

test("wide Work History notes appear on hover and keyboard focus", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/");
  const first = page.locator(".home-history-row").first();
  const note = first.locator("blockquote");
  await expect(note).toBeHidden();
  await first.focus();
  await expect(note).toBeVisible();
  await first.evaluate(node => node.blur());
  await first.hover();
  await expect(note).toBeVisible();
});
