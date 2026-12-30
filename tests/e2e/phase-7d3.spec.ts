import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";
import { caseStudySlugs, staticRoutes, workSlugs } from "../../src/data/routes";
import { expect, test, verifyLocalImage } from "../helpers/browser";

// Phase 7D.3 (D091): original portfolio artwork served from optimized local derivatives.
// Every placed image must resolve locally at every srcset width, nothing may be fetched
// from Framer, and only the undelivered videos may keep a provisional slot.

const routes = [...staticRoutes, ...workSlugs.map(slug => `/work/${slug}`), ...caseStudySlugs.map(slug => `/case-study/${slug}`)];

async function settle(page: Page, route: string) {
  await page.goto(route, { waitUntil: "load" });
  await page.waitForTimeout(400);
}

function imageCandidates(page: Page) {
  return page.evaluate(() => [...document.querySelectorAll("img")]
    .flatMap(img => [img.getAttribute("src") ?? "", ...(img.getAttribute("srcset") ?? "").split(",").map(part => part.trim().split(/\s+/)[0] ?? "")])
    .filter(url => url.startsWith("/media/")));
}

test("every placed image resolves locally at each srcset width and only videos stay provisional", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Server responses are engine-independent.");
  test.setTimeout(240_000);
  const framer: string[] = [];
  const runtimeOptimizer: string[] = [];
  page.on("request", request => {
    if (/framerusercontent|framer\.com|mux\.com/.test(request.url())) framer.push(request.url());
    // Phase 7D.3 closure (D092): no image may depend on a hosting-specific runtime optimizer.
    if (new URL(request.url()).pathname.startsWith("/_next/image")) runtimeOptimizer.push(request.url());
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  const urls = new Set<string>();
  for (const route of routes) {
    await settle(page, route);
    for (const url of await imageCandidates(page)) urls.add(url);
    const provisional = await page.locator("[data-media-state=provisional]").evaluateAll(nodes => nodes.map(node => node.getAttribute("data-source-asset") ?? node.className));
    for (const slot of provisional) expect.soft(slot, `${route}: only original videos may stay provisional`).toMatch(/^video-/);
    await expect.soft(page.locator("img[data-source-asset]:not([alt])"), route).toHaveCount(0);
    // Every rendered <img> is a local derivative (Playground tiles carry the asset id on their wrapper).
    const nonLocal = await page.locator("img").evaluateAll(nodes => nodes.map(node => node.getAttribute("src") ?? "").filter(src => !src.startsWith("/media/")));
    expect.soft(nonLocal, route).toEqual([]);
  }
  expect(urls.size).toBeGreaterThan(500);
  for (const url of urls) {
    const response = await page.request.get(url);
    expect.soft(response.status(), url).toBe(200);
    expect.soft(response.headers()["content-type"], url).toMatch(/^image\/(webp|svg\+xml|jpeg|png)/);
  }
  // Every file must also decode completely in the browser.
  const undecodable = await page.evaluate(async list => {
    const failed: string[] = [];
    for (const url of list) {
      const image = new Image();
      image.src = url;
      try { await image.decode(); } catch { failed.push(url); }
    }
    return failed;
  }, [...urls]);
  expect(undecodable).toEqual([]);
  expect(framer).toEqual([]);
  expect(runtimeOptimizer).toEqual([]);
});

test("every published media file is served complete, and every image decodes in this engine", async ({ page }) => {
  test.setTimeout(240_000);
  const provenance = JSON.parse(readFileSync("public/media/provenance.json", "utf8")) as Record<string, { files: { path: string; bytes: number }[] }>;
  const files = Object.values(provenance).flatMap(entry => entry.files)
    .map(file => ({ url: file.path.replace(/^public/, ""), bytes: file.bytes }))
    .filter(file => file.url.startsWith("/media/"));
  // Every file in public/media except provenance.json itself is a recorded derivative (673 at the 7D.3 closure;
  // 678 after Phase 7D.4B added the two showreel renditions and three poster widths, D094).
  const onDisk = readdirSync("public/media", { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile() && entry.name !== "provenance.json")
    .map(entry => "/" + path.relative("public", path.join(entry.parentPath, entry.name)).replaceAll("\\", "/"));
  expect(files.map(file => file.url).sort()).toEqual(onDisk.sort());
  expect(files.length).toBe(678);
  await settle(page, "/resume");
  for (const { url, bytes } of files) {
    if (/\.(webp|jpg|png|svg)$/.test(url)) expect.soft(await verifyLocalImage(page, url), url).toBeNull();
    else {
      const response = await page.request.get(url);
      expect.soft(response.status(), url).toBe(200);
      expect.soft((await response.body()).length, url).toBe(bytes);
    }
  }
});

test("sharing images and favicon point at the published local files", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Server responses are engine-independent.");
  const expected: Record<string, string> = {
    "/": "home", "/work": "work", "/case-study": "case-study", "/case-study/molly": "case-study-molly",
    "/case-study/oh-japan": "case-study-oh-japan", "/case-study/upcountry-manpower-agency": "case-study-upcountry",
    "/contact": "contact", "/playground": "playground", "/resume": "resume", "/work/lumenvoice": "home",
  };
  for (const [route, name] of Object.entries(expected)) {
    await settle(page, route);
    const url = `https://katepearzel.com/media/social/${name}.jpg`;
    await expect.soft(page.locator('meta[property="og:image"]'), route).toHaveAttribute("content", url);
    await expect.soft(page.locator('meta[name="twitter:image"]'), route).toHaveAttribute("content", url);
    await expect.soft(page.locator('meta[name="twitter:card"]'), route).toHaveAttribute("content", "summary_large_image");
    expect.soft((await page.request.get(`/media/social/${name}.jpg`)).status(), route).toBe(200);
  }
  await expect(page.locator('link[rel="icon"][href^="/icon.png"]')).toHaveCount(1);
});

test("technology tiles swap to the source hover logo for mouse and keyboard, never on touch", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await settle(page, "/");
  const tile = page.locator(".home-tool-link").first();
  await tile.scrollIntoViewIfNeeded();
  const logos = tile.locator(".home-tool-logo");
  await expect(logos.nth(0)).toHaveAttribute("data-source-asset", "asset-015");
  await expect(logos.nth(1)).toHaveAttribute("data-source-asset", "asset-7d-01");
  await expect(logos.nth(1)).toHaveCSS("visibility", "hidden");
  await tile.hover();
  await expect(logos.nth(0)).toHaveCSS("visibility", "hidden");
  await expect(logos.nth(1)).toHaveCSS("visibility", "visible");
  await page.mouse.move(5, 5);
  await expect(logos.nth(1)).toHaveCSS("visibility", "hidden");
  await page.keyboard.press("Shift");
  await tile.focus();
  await expect(logos.nth(1)).toHaveCSS("visibility", "visible");
  await expect(page.locator(".home-tool-logo-hover")).toHaveCount(10);
});

test("touch devices keep the resting technology logo", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await settle(page, "/");
  const tile = page.locator(".home-tool-link").first();
  await tile.scrollIntoViewIfNeeded();
  // Keep the page: the tap would otherwise follow the external tool link.
  await page.evaluate(() => document.addEventListener("click", event => event.preventDefault(), true));
  expect(await page.evaluate(() => matchMedia("(hover: hover) and (pointer: fine)").matches)).toBe(false);
  await tile.tap();
  await expect(tile.locator(".home-tool-logo-hover")).toHaveCSS("visibility", "hidden");
  await context.close();
});

test("See all works plays the source click only for a mouse at 1728px and wider", async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { plays: number }).plays = 0;
    HTMLMediaElement.prototype.play = function () { (window as unknown as { plays: number }).plays++; return Promise.resolve(); };
  });
  const plays = () => page.evaluate(() => (window as unknown as { plays: number }).plays);
  for (const [width, expected] of [[1920, 1], [1440, 0]] as const) {
    await page.setViewportSize({ width, height: 1000 });
    await settle(page, "/");
    const link = page.locator(".home-recent-all");
    await expect(page.locator("audio[src='/media/audio/see-all-works-hover.wav']")).toHaveAttribute("preload", "none");
    await link.scrollIntoViewIfNeeded();
    await page.mouse.move(5, 5);
    await link.hover();
    await expect.poll(plays, `${width}px`).toBe(expected);
    await page.keyboard.press("Shift");
    await link.focus();
    await page.waitForTimeout(200);
    expect(await plays(), `${width}px keyboard focus`).toBe(expected);
  }
});

test("the CV download serves the original PDF and project tool icons sit on white tiles", async ({ page, browserName }) => {
  await settle(page, "/resume");
  const cv = page.getByRole("link", { name: "Download my cv" });
  await expect(cv).toHaveAttribute("download", "");
  if (browserName === "chromium") {
    const response = await page.request.get((await cv.getAttribute("href"))!);
    expect(response.headers()["content-type"]).toMatch(/application\/pdf/);
    expect((await response.body()).length).toBe(115249);
  }
  await settle(page, "/work/pruvia-marketing");
  const tool = page.locator(".detail-tool-slot");
  await expect(tool).toHaveAttribute("data-source-asset", "asset-085");
  await expect(tool).toHaveCSS("width", "48px");
  await expect(tool).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(tool).toHaveCSS("object-fit", "contain");
});
