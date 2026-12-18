import { expect, test } from "../helpers/browser";

test("listing cards open the two implemented audited detail routes", async ({ page }) => {
  for (const [listing, card, title] of [["/work", "Alex Carter", "ALEX CARTER"], ["/case-study", "UMA", "UPCOUNTRY MANPOWER AGENCY"]] as const) {
    await page.goto(listing);
    const link = page.getByRole("link", { name: card, exact: true });
    await link.focus();
    await link.press("Enter");
    await expect(page).toHaveURL(/#hero$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(page.locator("#hero")).toBeVisible();
    await expect(page.locator(".project-detail[data-roles-running]")).toHaveCount(1);
  }
});

test("Alex Carter retains audited live and neighbor links", async ({ page }) => {
  await page.goto("/work/alex-carter");
  await expect(page.getByRole("link", { name: "Visit Live Site" })).toHaveAttribute("href", "https://byalexcarter.framer.website/");
  const navigation = page.getByRole("navigation", { name: "Project navigation" });
  await expect(navigation.getByRole("link", { name: "Previous" })).toHaveAttribute("href", "/work/lumenvoice#hero");
  await expect(navigation.getByRole("link", { name: "Next" })).toHaveAttribute("href", "/work/pruvia-marketing#hero");
  await expect(page.locator(".detail-related-grid a")).toHaveCount(2);
});

test("Upcountry has intact facts and media across the phone boundary", async ({ page }) => {
  await page.goto("/case-study/upcountry-manpower-agency");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 375, 390, 430, 500, 600, 768, 809, 810, 811, 1024, 1199, 1200, 1727, 1728, 1920]) {
    await page.setViewportSize({ width, height: width < 810 ? 900 : 1000 });
    const widths = await page.locator(".detail-core").evaluate(node => ({
      page: document.documentElement.scrollWidth,
      wrapper: node.getBoundingClientRect().width,
      child: node.firstElementChild!.getBoundingClientRect().width,
    }));
    expect(widths.page, String(width)).toBe(width);
    expect(widths.child).toBeLessThanOrEqual(widths.wrapper);
  }
  await expect(page.getByRole("link", { name: "Visit Live Site" })).toHaveAttribute("href", "https://upcountry-manpower-agency.vercel.app/");
  await expect(page.getByRole("link", { name: "See live project" })).toHaveAttribute("href", "https://upcountry-manpower-agency.vercel.app/");
  await expect(page.getByRole("link", { name: "Molly", exact: true })).toHaveAttribute("href", "/case-study/molly#hero");
  await expect(page.getByRole("link", { name: "Oh! Japan", exact: true })).toHaveAttribute("href", "/case-study/oh-japan#hero");
});

test("project content is visible without script or remote media", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 900 } });
  try {
    const page = await context.newPage();
    for (const [route, heading] of [["/work/alex-carter", "Project Overview"], ["/case-study/upcountry-manpower-agency", "Final thoughts"]] as const) {
      const response = await page.goto(baseURL + route);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible();
      await expect(page.locator("main video, main iframe")).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
    }
  } finally {
    await context.close();
  }
});
