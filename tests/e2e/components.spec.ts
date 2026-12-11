import { test, expect } from "../helpers/browser";
import { referenceViewports } from "../helpers/references";

const production = process.env.PW_SERVER_MODE === "production";
const path = "/dev/components";

test("component gallery is excluded from production", async ({ request }) => {
  test.skip(!production, "Production route isolation is checked against next start.");
  const response = await request.get(path);
  expect(response.status()).toBe(404);
  expect(await response.text()).not.toContain("Component gallery");
});

test("shared layouts fit the reference widths and breakpoint boundaries", async ({ page }) => {
  test.skip(production, "Component gallery is a development fixture.");
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  const boundaries = [809, 810, 811, 1199, 1200, 1201, 1727, 1728, 1729];
  for (const viewport of [...referenceViewports, ...boundaries.map(width => ({ width, height: 1000 }))]) {
    await page.setViewportSize(viewport);
    await expect(page.locator(".header-contact"), "Width " + viewport.width).toBeVisible({ visible: viewport.width >= 810 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
    const footer = await page.getByRole("contentinfo").boundingBox();
    expect(footer?.height).toBeCloseTo(664, 0);
  }
});

test("modal navigation traps focus, locks scroll and restores the trigger", async ({ page }) => {
  test.skip(production, "Component gallery is a development fixture.");
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto(path);
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.focus();
  await trigger.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close menu", exact: true })).toBeFocused();
  const links = dialog.getByRole("navigation").getByRole("link");
  await expect(links).toHaveText(["Home", "Work", "Playground", "Case Studies", "My Resume", "Contact"]);
  expect(await links.evaluateAll(nodes => nodes.map(node => node.getAttribute("href")))).toEqual(["/", "/work", "/playground", "/case-study", "/resume", "/contact"]);
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press("Tab");
    expect(await dialog.evaluate(node => node.contains(document.activeElement) || document.activeElement === document.body)).toBe(true);
  }
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("hidden");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
});

test("menu hover and clock render with reduced motion and no Lenis instance", async ({ page }) => {
  test.skip(production, "Component gallery is a development fixture.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(path);
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "native");
  await expect(page.locator("header time")).toHaveText("10:43 AM");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const work = dialog.getByRole("link", { name: "Work", exact: true });
  await work.hover();
  await expect(work).toHaveCSS("color", "rgb(239, 255, 130)");
  await dialog.getByRole("button", { name: "Close menu", exact: true }).click();
  await expect(dialog).toBeHidden();
});
