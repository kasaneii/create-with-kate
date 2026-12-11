import { expect, test } from "../helpers/browser";

test("homepage uses the shared navigation and footer", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Create with Kate" })).toBeVisible();
  await expect(page.getByRole("contentinfo").getByRole("link")).toHaveCount(6);
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("aria-current", "page");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("hero and introduction render without script or animation", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: "reduce", viewport: { width: 390, height: 900 } });
  try {
    const page = await context.newPage();
    await page.goto(baseURL!);
    await expect(page.getByRole("heading", { name: "Create with Kate" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Years of Experience" })).toBeVisible();
    await expect(page.getByText("Performance Optimization", { exact: true })).toBeVisible();
  } finally {
    await context.close();
  }
});
