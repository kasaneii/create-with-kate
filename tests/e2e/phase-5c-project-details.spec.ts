import { expect, test } from "../helpers/browser";

const projects = [
  {
    slug: "pruvia-marketing",
    heading: "PRUVIA MARKETING",
    website: "https://pruvia-marketing.framer.website/",
    previous: "alex-carter",
    next: "riceville-autobody-trailer-llc",
  },
  {
    slug: "riceville-autobody-trailer-llc",
    heading: "RICEVILLE AUTOBODY & TRAILER LLC",
    website: "https://ricevilleautobodyandtrailer.com/",
    previous: "pruvia-marketing",
    next: "jaruda-aesthetics",
  },
  {
    slug: "jaruda-aesthetics",
    heading: "JARUDA AESTHETICS",
    website: "https://jarudaesthetics.com/",
    previous: "riceville-autobody-trailer-llc",
    next: "sevendollarsites",
  },
  {
    slug: "sevendollarsites",
    heading: "SEVENDOLLARSITES",
    website: "https://www.figma.com/proto/zV1Sx5edUTqxUNkRgZDvfh/Pruvia-Marketing-Projects?page-id=288%3A542&node-id=755-1711&viewport=1023%2C-984%2C0.11&t=f3cUFr7Bj7MGtBYx-1&scaling=scale-down-width&content-scaling=fixed",
    previous: "jaruda-aesthetics",
    next: "the-builder-brand",
  },
  {
    slug: "the-builder-brand",
    heading: "THE BUILDER BRAND",
    website: "https://www.figma.com/proto/zV1Sx5edUTqxUNkRgZDvfh/Pruvia-Marketing-Projects?page-id=941%3A3383&node-id=941-3384&viewport=427%2C265%2C0.1&t=phchxVexe0as23X7-1&scaling=scale-down-width&content-scaling=fixed",
    previous: "sevendollarsites",
    next: "twlvone",
  },
  {
    slug: "twlvone",
    heading: "TWLVONE",
    website: "https://www.figma.com/proto/zV1Sx5edUTqxUNkRgZDvfh/Pruvia-Marketing-Projects?page-id=958%3A991&node-id=958-992&viewport=330%2C281%2C0.06&t=5fAyJiKBeiaFV8tr-1&scaling=min-zoom&content-scaling=fixed",
    previous: "the-builder-brand",
    next: "pink-parlour",
  },
  {
    slug: "pink-parlour",
    heading: "PINK PARLOUR",
    website: "https://pinkparlour.asia/",
    previous: "twlvone",
    next: "maxsupport",
  },
  {
    slug: "maxsupport",
    heading: "MAXSUPPORT",
    website: "https://maxsupport.com.ph/max-2022/",
    previous: "pink-parlour",
    next: "techsourcify",
  },
  {
    slug: "lumenvoice",
    previous: "techsourcify",
    next: "alex-carter",
    heading: "LUMENVOICE",
    website: "https://lumenvoice.framer.website/",
  },
  {
    slug: "alex-carter",
    previous: "lumenvoice",
    next: "pruvia-marketing",
    heading: "ALEX CARTER",
    website: "https://byalexcarter.framer.website/",
  },
  {
    slug: "techsourcify",
    previous: "maxsupport",
    next: "lumenvoice",
    heading: "TECHSOURCIFY",
    website: "https://techsourcify.vercel.app/",
  },
] as const;

const studies = [
  {
    slug: "upcountry-manpower-agency",
    heading: "UPCOUNTRY MANPOWER AGENCY",
    website: "https://upcountry-manpower-agency.vercel.app/",
    related: ["molly","oh-japan"],
  },
  {
    slug: "molly",
    heading: "MOLLY",
    website: "https://www.figma.com/proto/dLaE85SVFLdxhzX27S1PdZ/Molly?page-id=1%3A1428&node-id=1-12954&viewport=163%2C510%2C0.06&t=bKjXm8aMpR7V7rYL-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A12954",
    related: ["upcountry-manpower-agency","oh-japan"],
  },
  {
    slug: "oh-japan",
    heading: "OH! JAPAN",
    website: "https://www.figma.com/proto/1a7xToRdcN7WXFnlmB1UBQ/Oh--Jobs.jp?page-id=0%3A1&node-id=18-890&viewport=-106%2C-8349%2C0.32&t=zL5JEDOo7MuzngRq-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A4017",
    related: ["upcountry-manpower-agency","molly"],
  },
] as const;

for (const project of projects) {
  test(project.slug + " preserves the audited project links and keyboard activation", async ({ page }) => {
    const route = "/work/" + project.slug + "#hero";
    await page.goto("/work");
    const card = page.locator('a[href="' + route + '"]');
    await page.evaluate(() => document.fonts.ready);
    await card.focus();
    await card.press("Enter");
    await expect(page).toHaveURL(url => url.pathname + url.hash === route);
    await page.waitForLoadState("load");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".project-detail[data-roles-running]")).toHaveCount(1);
    await expect(page.locator(".detail-related .listing-roles-track")).toHaveCount(2);
    await expect(page.locator("main video,main iframe")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: project.heading, level: 1 })).toBeVisible();
    await expect(page.getByRole("banner", { name: "Site header" })).toBeVisible();
    await expect(page.locator(".site-footer")).toBeVisible();
    await expect(page.getByRole("link", { name: "Visit Live Site" })).toHaveAttribute("href", project.website);

    const navigation = page.getByRole("navigation", { name: "Project navigation" });
    if (project.slug === "lumenvoice") await expect(navigation.getByRole("link", { name: "Previous" })).toHaveAccessibleName("Previous project: Techsourcify");
    if (project.slug === "techsourcify") await expect(navigation.getByRole("link", { name: "Next" })).toHaveAccessibleName("Next project: LumenVoice");
    for (const [label, slug] of [["Previous", project.previous], ["Next", project.next]] as const) {
      const link = navigation.getByRole("link", { name: label });
      const destination = "/work/" + slug + "#hero";
      await expect(link).toHaveAttribute("href", destination);
      await link.focus();
      await link.press("Enter");
      await expect(page).toHaveURL(url => url.pathname + url.hash === destination);
      await expect(page.locator("#hero h1")).toBeVisible();
      await page.waitForLoadState("load");
      await page.evaluate(() => document.fonts.ready);
      // goBack can resolve on a same-document history event from the departing page,
      // before the cross-document traversal commits; wait for the destination first.
      await page.goBack();
      await expect(page).toHaveURL(url => url.pathname + url.hash === route);
      await page.waitForLoadState("load");
      await page.evaluate(() => document.fonts.ready);
    }

    const relatedSlugs = project.slug === "lumenvoice" ? ["alex-carter", "pruvia-marketing"]
      : project.slug === "alex-carter" ? ["lumenvoice", "pruvia-marketing"] : ["lumenvoice", "alex-carter"];
    const related = page.locator(".detail-related-grid a");
    await expect(related).toHaveCount(2);
    for (const [i, slug] of relatedSlugs.entries()) {
      await expect(related.nth(i)).toHaveAttribute("href", "/work/" + slug + "#hero");
    }
  });
}

for (const study of studies) {
  test(study.slug + " preserves listing, editorial and related destinations", async ({ page }) => {
    const route = "/case-study/" + study.slug + "#hero";
    await page.goto("/case-study");
    const card = page.locator('a[href="' + route + '"]');
    await page.evaluate(() => document.fonts.ready);
    await card.focus();
    await card.press("Enter");
    await expect(page).toHaveURL(url => url.pathname + url.hash === route);
    await page.waitForLoadState("load");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".project-detail[data-roles-running]")).toHaveCount(1);
    await expect(page.locator(".detail-related .listing-roles-track")).toHaveCount(2);
    await expect(page.locator("main video,main iframe")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: study.heading, level: 1 })).toBeVisible();
    await expect(page.getByRole("banner", { name: "Site header" })).toBeVisible();
    await expect(page.locator(".site-footer")).toBeVisible();
    await expect(page.getByRole("link", { name: "Visit Live Site" })).toHaveAttribute("href", study.website);
    await expect(page.getByRole("link", { name: "See live project" })).toHaveAttribute("href", study.website);
    await expect(page.getByRole("navigation", { name: "Project navigation" })).toHaveCount(0);
    const related = page.locator(".detail-related-grid a");
    await expect(related).toHaveCount(2);
    for (const [i, slug] of study.related.entries()) {
      const link = related.nth(i);
      const destination = "/case-study/" + slug + "#hero";
      await expect(link).toHaveAttribute("href", destination);
      await link.focus();
      await link.press("Enter");
      await expect(page).toHaveURL(url => url.pathname + url.hash === destination);
      await expect(page.locator("#hero h1")).toBeVisible();
      await page.waitForLoadState("load");
      await page.evaluate(() => document.fonts.ready);
      await page.goBack();
      await expect(page).toHaveURL(url => url.pathname + url.hash === route);
      await expect(page.locator(".project-detail[data-roles-running]")).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready);
    }
  });
}

test("all project details expose copy and media geometry without scripts", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 900 } });
  try {
    const page = await context.newPage();
    const routes = [...projects.map(project => ["/work/", project.slug] as const), ...studies.map(study => ["/case-study/", study.slug] as const)];
    for (const [prefix, slug] of routes) {
      const work = prefix === "/work/";
      const response = await page.goto(baseURL + prefix + slug);
      expect(response?.status()).toBe(200);
      await expect(page.locator("[data-roles-running], [data-glyph], .listing-roles-copy")).toHaveCount(0);
      await expect(page.getByRole("heading", { name: work ? "Project Overview" : "Overview" })).toBeVisible();
      await expect(page.locator(".detail-gallery .detail-media")).toHaveCount(work ? 6 : 5);
      await expect(page.locator("main video, main iframe")).toHaveCount(0);
      await expect.poll(() => page.evaluate(() => document.fonts.status)).toBe("loaded");
      expect(await page.evaluate(() => document.documentElement.scrollWidth), slug + " document width").toBe(320);
      const titleFits = await page.locator("#project-title").evaluate(title => {
        const lines = document.createRange();
        lines.selectNodeContents(title);
        const bounds = title.getBoundingClientRect();
        return Array.from(lines.getClientRects()).every(line => line.left >= bounds.left - 1 && line.right <= bounds.right + 1);
      });
      expect(titleFits, slug + " title fits at 320px").toBe(true);
    }
  } finally {
    await context.close();
  }
});
