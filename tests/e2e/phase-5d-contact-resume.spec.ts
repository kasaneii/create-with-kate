import { expect, test } from "../helpers/browser";

test("Contact preserves the five audited actions and the internal return link", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("heading", { name: "Contact Now" })).toBeVisible();
  await expect(page.getByRole("banner", { name: "Site header" })).toBeVisible();
  await expect(page.locator(".header-contact")).toHaveAttribute("href", "mailto:pearzelkate1300@gmail.com");
  await expect(page.getByRole("contentinfo", { name: "Site footer" })).toBeVisible();
  const links = page.locator(".contact-page-actions a");
  await expect(links).toHaveCount(5);
  const expected = [
    ["Book a call with me", "https://cal.com/katepearzel/call"],
    ["Hire me on Contra", "https://contra.com/kate_pearzel_9csp0szm?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=kate_pearzel_9csp0szm"],
    ["Connect with me on LinkedIn", "https://www.linkedin.com/in/kate-pearzel-cayabyab-aa7609177/"],
    ["+63 950 505 1127", "tel:+639505051127"],
    ["hello@katepearzel.com", "mailto:hello@katepearzel.com"],
  ] as const;
  for (const [index, pair] of expected.entries()) {
    const [label, href] = pair;
    await expect(links.nth(index)).toHaveAccessibleName(label);
    await expect(links.nth(index)).toHaveAttribute("href", href);
  }
  await links.first().focus();
  await expect(links.first()).toBeFocused();
  const top = page.getByRole("link", { name: "Back to top" });
  await top.focus();
  await top.press("Enter");
  await expect(page).toHaveURL(/\/contact#hero$/);
  await expect(page.locator("#hero")).toBeFocused();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test("Resume anchors work by pointer and keyboard and copy preserves the published email", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator.clipboard, "writeText", {
      configurable: true,
      value: async (value: string) => { document.body.dataset.clipboardTest = value; },
    });
  });
  await page.goto("/resume");
  await expect(page.getByRole("heading", { name: "Kate Pearzel Cayabyab" })).toBeVisible();
  await expect(page.getByRole("contentinfo", { name: "Site footer" })).toHaveCount(0);
  const trigger = page.locator(".resume-nav-toggle");
  await trigger.click();
  const nav = page.getByRole("navigation", { name: "Resume sections" });
  const fragments = ["intro", "about", "work", "experience", "education", "skills", "stack", "contact"];
  await expect(nav.getByRole("link")).toHaveCount(fragments.length);
  for (const [index, fragment] of fragments.entries()) {
    await expect(nav.getByRole("link").nth(index)).toHaveAttribute("href", "#" + fragment);
    await expect(page.locator("main #" + fragment)).toHaveCount(1);
  }
  await nav.getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/\/resume#experience$/);
  // Phase 7A.1: like the source, the tablet/desktop navigation stays open after a selection.
  await expect(nav).toBeVisible();
  const about = nav.getByRole("link", { name: "About" });
  await about.focus();
  await about.press("Enter");
  await expect(page).toHaveURL(/\/resume#about$/);
  await nav.getByRole("link", { name: "Work" }).press("Escape");
  await expect(nav).toBeHidden();
  await expect(trigger).toBeFocused();

  const copy = page.getByRole("button", { name: "Copy hello@katepearzel.com" });
  await copy.focus();
  await copy.press("Enter");
  await expect(page.locator("body")).toHaveAttribute("data-clipboard-test", "hello@katepearzel.com");
  await expect(page.getByRole("status").filter({ hasText: "Email copied" })).toBeVisible();
  // Phase 7D.3 (D091): the source CV download is published from the master archive.
  const cv = page.getByRole("link", { name: "Download my cv" });
  await expect(cv).toHaveAttribute("href", "/media/documents/kate-pearzel-cayabyab-cv.pdf");
  await expect(cv).toHaveAttribute("download", "");
  await expect(cv).not.toHaveAttribute("aria-disabled");
  await expect(page.getByRole("link", { name: "Book a call Let's connect" })).toHaveAttribute("href", "https://cal.com/pearzelkate/create-with-kate-discovery-call");
  await expect(page.getByRole("link", { name: "hello@katepearzel.com Email" })).toHaveAttribute("href", "mailto:hello@katepearzel.com");
});

test("Contact and Resume remain readable with scripts disabled", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 900 } });
  try {
    const page = await context.newPage();
    for (const [route, heading] of [["/contact", "Contact Now"], ["/resume", "Kate Pearzel Cayabyab"]] as const) {
      const response = await page.goto(baseURL + route);
      expect(response?.status()).toBe(200);
      await expect.poll(() => page.evaluate(() => document.fonts.status)).toBe("loaded");
      await expect(page.getByRole("heading", { name: heading })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
    await expect(page.getByRole("heading", { name: "Recommendations" })).toBeVisible();
    await expect(page.getByRole("link", { name: "hello@katepearzel.com Email" })).toHaveAttribute("href", "mailto:hello@katepearzel.com");
  } finally {
    await context.close();
  }
});
