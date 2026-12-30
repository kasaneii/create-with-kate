import { readFileSync } from "node:fs";
import { expect, test } from "../helpers/browser";
import { referenceViewports } from "../helpers/references";

const manifest = JSON.parse(readFileSync("docs/migration/route-manifest.json", "utf8")) as {
  routes: { route: string; status: number }[];
};
const routes = manifest.routes.filter(entry => entry.status === 200).map(entry => entry.route);
const excludedPath = "/work/:yIyi0lGqy";
// Phase 7D.3: published files linked from pages (the source CV download).
const internalFiles = new Set(["/media/documents/kate-pearzel-cayabyab-cv.pdf"]);

for (const { width, height } of referenceViewports) {
  test("all audited routes and responsive navigation at " + width + "px", async ({ page }, testInfo) => {
    test.setTimeout(150_000);
    expect(routes).toHaveLength(20);
    expect(new Set(routes).size).toBe(20);
    await page.setViewportSize({ width, height });
    const internalByPath = new Map<string, { ids: string[]; links: string[] }>();
    const thirdParty = new Set<string>();
    const audit = [];
    page.on("request", request => {
      const url = new URL(request.url());
      if (url.protocol.startsWith("http") && url.hostname !== "127.0.0.1") {
        thirdParty.add(url.origin);
      }
    });

    for (const route of routes) {
      const response = await page.goto(route);
      expect.soft(response?.status(), route).toBe(200);
      expect.soft(response?.request().redirectedFrom(), route + " redirects").toBeNull();
      expect.soft(new URL(page.url()).pathname, route).toBe(route);
      await page.evaluate(() => document.fonts.ready);
      await expect.soft(page.getByRole("main"), route).toHaveCount(1);
      await expect.soft(page.getByRole("main"), route).toBeVisible();
      await expect.soft(page.getByRole("heading", { level: 1 }).first(), route).toBeVisible();

      const layout = await page.evaluate(() => {
        const content = document.querySelector("main")!;
        const headings = Array.from(content.querySelectorAll("h1, h2")).map(node => node.textContent?.trim());
        const ids = Array.from(document.querySelectorAll("[id]"), node => node.id);
        const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href]"), node => node.href);
        return {
          width: document.documentElement.scrollWidth,
          height: document.documentElement.scrollHeight,
          footerCount: document.querySelectorAll(".site-footer").length,
          headings,
          ids,
          links,
        };
      });
      expect.soft(layout.width, route + " document width").toBe(width);
      expect.soft(layout.footerCount, route + " shared footer").toBe(["/playground", "/resume"].includes(route) ? 0 : 1);
      if (route === "/playground") expect.soft(layout.height, "Playground document height").toBe(height);
      internalByPath.set(route, { ids: layout.ids, links: layout.links });
      audit.push({ route, width: layout.width, height: layout.height, headings: layout.headings });
    }

    const unexpected = [];
    for (const [route, pageData] of internalByPath) {
      for (const href of new Set(pageData.links)) {
        const target = new URL(href);
        if (target.hostname !== "127.0.0.1" || !target.protocol.startsWith("http")) continue;
        if (internalFiles.has(target.pathname)) continue;
        const destination = internalByPath.get(target.pathname);
        if (!destination || target.hash && !destination.ids.includes(decodeURIComponent(target.hash.slice(1)))) {
          unexpected.push({ route, to: target.pathname + target.hash });
        }
      }
    }
    expect.soft(unexpected, "Unexpected internal destinations and anchors").toEqual([]);
    await testInfo.attach("route-matrix", { body: JSON.stringify({ width, height, audit, thirdParty: [...thirdParty], unexpected }, null, 2), contentType: "application/json" });
  });
}

test("the malformed Framer project path stays excluded", async ({ request }) => {
  expect((await request.get(excludedPath)).status()).toBe(404);
});

test("cross-route history restores the project anchor without leaving an overlay scroll lock", async ({ page }) => {
  await page.goto("/work/lumenvoice");
  const nextPage = page.getByRole("link", { name: /Previous/ }).first();
  await nextPage.click();
  await expect(page).toHaveURL(/\/work\/techsourcify#hero$/);
  await expect(page.locator("main #hero")).toBeVisible();
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog", { name: "Main navigation" })).toBeVisible();
  await page.getByRole("link", { name: "Playground", exact: true }).click();
  await expect(page).toHaveURL(/\/playground$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/work\/techsourcify#hero$/);
  await expect(page.getByRole("dialog", { name: "Main navigation" })).toBeHidden();
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  expect(await page.evaluate(() => document.documentElement.style.overflow)).not.toBe("hidden");
  await page.goForward();
  await expect(page).toHaveURL(/\/playground$/);
  await expect(page.getByRole("region", { name: "Artwork field" })).toBeVisible();
});
