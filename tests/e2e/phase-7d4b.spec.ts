import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { expect, test } from "../helpers/browser";
import videoManifest from "../../src/components/media/video-manifest.json";

// Phase 7D.4B (D094): the homepage showreel as a native, lazily loaded, muted looping video.
// WebKit loads media outside the network events Playwright reports, so rendition and loading
// checks read the element itself (currentSrc and networkState) in every engine, and request
// lists are asserted where the engine reports them (Chromium, Firefox).

const video = ".showreel-video";
const reel = videoManifest["asset-052"];

function trackVideoRequests(page: Page) {
  const files: string[] = [];
  page.on("request", request => {
    const { pathname } = new URL(request.url());
    if (pathname.startsWith("/media/video/")) files.push(pathname.split("/").pop()!);
  });
  return files;
}

async function open(page: Page, width: number, height: number) {
  await page.setViewportSize({ width, height });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
}

async function approach(page: Page) {
  await page.evaluate(() => document.querySelector("#showreel")!.scrollIntoView({ block: "center" }));
}

async function leave(page: Page) {
  await page.evaluate(() => window.scrollTo(0, 0));
}

async function waitForPlayback(page: Page, after = 0.3) {
  await page.waitForFunction(after => {
    const element = document.querySelector<HTMLVideoElement>(".showreel-video")!;
    return !element.paused && element.currentTime > after;
  }, after, { timeout: 20_000 });
}

function playback(page: Page) {
  return page.locator(video).evaluate((element: HTMLVideoElement) => ({
    file: element.currentSrc.split("/").pop() ?? "",
    paused: element.paused,
    time: element.currentTime,
    networkState: element.networkState,
    muted: element.muted,
    loop: element.loop,
    inline: element.hasAttribute("playsinline"),
    state: element.parentElement!.dataset.showreelState,
  }));
}

for (const [width, height, file] of [[1440, 900, "showreel-1080p.mp4"], [810, 1080, "showreel-1080p.mp4"], [809, 1080, "showreel-720p.mp4"], [390, 844, "showreel-720p.mp4"]] as const) {
  test(`${width}px: nothing downloads before the reel is approached, then only ${file} plays`, async ({ page, browserName }) => {
    const requested = trackVideoRequests(page);
    await open(page, width, height);
    await page.waitForTimeout(1500);
    const idle = await playback(page);
    expect(idle.file, "no source before the reel is near").toBe("");
    expect(idle.networkState, "HTMLMediaElement.NETWORK_EMPTY").toBe(0);
    expect(requested).toEqual([]);

    await approach(page);
    await expect(page.locator(".showreel-poster")).toHaveJSProperty("complete", true);
    await waitForPlayback(page);
    const live = await playback(page);
    expect(live).toMatchObject({ file, paused: false, muted: true, loop: true, inline: true, state: "ready" });
    if (browserName !== "webkit") expect(new Set(requested)).toEqual(new Set([file]));
    await expect(page.locator(".showreel-toggle"), "no persistent controls in the standard experience").toHaveCount(0);
  });
}

test("plays while visible, pauses off-screen and in a hidden tab, resumes where it stopped and loops", async ({ page, browserName }) => {
  await open(page, 1440, 900);
  await approach(page);
  await waitForPlayback(page, 1);

  await leave(page);
  await expect.poll(async () => (await playback(page)).paused).toBe(true);
  const stoppedAt = (await playback(page)).time;
  await approach(page);
  await waitForPlayback(page, stoppedAt);
  expect((await playback(page)).time, "resumes instead of restarting").toBeGreaterThanOrEqual(stoppedAt);

  const setHidden = (hidden: boolean) => page.evaluate(hidden => {
    Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden });
    document.dispatchEvent(new Event("visibilitychange"));
  }, hidden);
  await setHidden(true);
  await expect.poll(async () => (await playback(page)).paused).toBe(true);
  await setHidden(false);
  await waitForPlayback(page);

  // Loop continuity: playback wraps from the end to the start without stopping.
  await page.locator(video).evaluate((element: HTMLVideoElement) => { element.currentTime = element.duration - .4; });
  await page.waitForFunction(() => {
    const element = document.querySelector<HTMLVideoElement>(".showreel-video")!;
    return !element.paused && element.currentTime > 0 && element.currentTime < 2;
  }, null, { timeout: 10_000 });
  const media = await page.locator(video).evaluate((element: HTMLVideoElement) => ({ duration: element.duration, width: element.videoWidth, height: element.videoHeight }));
  expect(media.duration).toBeCloseTo(reel.duration, 1);
  expect(media.width / media.height).toBeCloseTo(16 / 9, 2);
  // Playwright's Windows WebKit reports the rendered box as videoWidth/videoHeight.
  if (browserName !== "webkit") expect(media).toMatchObject({ width: 1920, height: 1080 });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("shows the poster with a keyboard-operable play/pause control and respects the visitor's choice", async ({ page, browserName }) => {
    const requested = trackVideoRequests(page);
    await open(page, 1440, 900);
    await approach(page);
    await page.waitForTimeout(1500);
    expect(await playback(page)).toMatchObject({ file: "", networkState: 0, state: "poster" });
    expect(requested, "no download without a request to play").toEqual([]);
    await expect(page.locator(".showreel-poster")).toBeVisible();

    const toggle = page.getByRole("button", { name: "Play showreel" });
    await expect(toggle).toBeVisible();
    await page.locator("#showreel").focus();
    await page.keyboard.press("Tab");
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveCSS("outline-style", "solid");

    await page.keyboard.press("Enter");
    await waitForPlayback(page);
    await expect(page.getByRole("button", { name: "Pause showreel" })).toBeFocused();
    if (browserName !== "webkit") expect(requested).toEqual(["showreel-1080p.mp4"]);

    await page.keyboard.press("Space");
    await expect.poll(async () => (await playback(page)).paused).toBe(true);
    await expect(page.getByRole("button", { name: "Play showreel" })).toBeVisible();

    // An explicit pause holds across leaving and returning.
    await leave(page);
    await page.waitForTimeout(300);
    await approach(page);
    await page.waitForTimeout(800);
    expect((await playback(page)).paused).toBe(true);

    // An explicit play pauses off-screen and resumes on return.
    await page.getByRole("button", { name: "Play showreel" }).click();
    await waitForPlayback(page);
    await leave(page);
    await expect.poll(async () => (await playback(page)).paused).toBe(true);
    await approach(page);
    await waitForPlayback(page);
  });
});

test("a failed video keeps the poster, drops the source and shows no control", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "WebKit media requests bypass Playwright routing; covered by the Phase 7D.4B proxy check.");
  await page.route("**/media/video/**", route => route.fulfill({ status: 200, contentType: "video/mp4", body: "not a video" }));
  await open(page, 1440, 900);
  await approach(page);
  await expect(page.locator(".showreel-media")).toHaveAttribute("data-showreel-state", "error");
  await expect(page.locator(video)).not.toHaveAttribute("src");
  await expect(page.locator(".showreel-poster")).toBeVisible();
  await expect(page.locator(".showreel-toggle")).toHaveCount(0);
});

test("crossing 810px upgrades to 1080p without restarting, and never downgrades", async ({ page }) => {
  await open(page, 600, 900);
  await approach(page);
  await waitForPlayback(page, 1);
  expect((await playback(page)).file).toBe("showreel-720p.mp4");
  const before = (await playback(page)).time;

  await page.setViewportSize({ width: 1000, height: 900 });
  await approach(page);
  await expect.poll(async () => (await playback(page)).file, { timeout: 10_000 }).toBe("showreel-1080p.mp4");
  await waitForPlayback(page, before);

  await page.setViewportSize({ width: 600, height: 900 });
  await page.waitForTimeout(800);
  expect((await playback(page)).file, "no downgrade once 1080p is loaded").toBe("showreel-1080p.mp4");
});

test("rotating a phone to landscape past 810px moves to 1080p", async ({ page }) => {
  await open(page, 390, 844);
  await approach(page);
  await waitForPlayback(page);
  expect((await playback(page)).file).toBe("showreel-720p.mp4");
  await page.setViewportSize({ width: 844, height: 390 });
  await approach(page);
  await expect.poll(async () => (await playback(page)).file, { timeout: 10_000 }).toBe("showreel-1080p.mp4");
  await waitForPlayback(page);
});

test("plays again after navigating away and back", async ({ page }) => {
  await open(page, 1440, 900);
  await approach(page);
  await waitForPlayback(page);
  await page.goto("/work");
  await page.goBack();
  await page.waitForURL(url => url.pathname === "/");
  await approach(page);
  await waitForPlayback(page);
});

test("the video causes no layout shift and fills the source frame geometry", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Layout Instability API is Chromium-only.");
  await open(page, 1440, 900);
  await page.evaluate(() => {
    (window as unknown as { shift: number }).shift = 0;
    new PerformanceObserver(list => {
      for (const entry of list.getEntries() as unknown as { value: number; hadRecentInput: boolean; sources?: { node?: Node }[] }[]) {
        if (!entry.hadRecentInput && entry.sources?.some(source => source.node && document.querySelector(".home-showreel")!.contains(source.node))) {
          (window as unknown as { shift: number }).shift += entry.value;
        }
      }
    }).observe({ type: "layout-shift" });
  });
  const frame = page.locator(".home-showreel-frame");
  await approach(page);
  const before = await frame.boundingBox();
  await waitForPlayback(page, 1);
  expect(await frame.boundingBox()).toEqual(before);
  expect(await page.evaluate(() => (window as unknown as { shift: number }).shift)).toBe(0);
  // The source video fills its container with object-fit: contain on a transparent background.
  const fill = await page.locator(video).evaluate(element => {
    const box = element.getBoundingClientRect();
    const parent = element.closest(".home-showreel-frame")!.getBoundingClientRect();
    const style = getComputedStyle(element);
    return { dx: box.x - parent.x, dy: box.y - parent.y, dw: box.width - parent.width, dh: box.height - parent.height, fit: style.objectFit, background: getComputedStyle(element.closest(".home-showreel-frame")!).backgroundColor };
  });
  expect(fill).toEqual({ dx: 0, dy: 0, dw: 0, dh: 0, fit: "contain", background: "rgba(0, 0, 0, 0)" });
});

test("no player library, Framer or Mux dependency", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Engine-independent.");
  const pkg = JSON.parse(readFileSync("package.json", "utf8")) as { dependencies: Record<string, string>; devDependencies: Record<string, string> };
  const names = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
  expect(names.filter(name => /video|player|hls|dash|plyr|mux|vidstack|framer/i.test(name))).toEqual([]);
  const external: string[] = [];
  page.on("request", request => { if (/framer|mux\.com|litix/.test(new URL(request.url()).hostname)) external.push(request.url()); });
  await open(page, 1440, 900);
  await approach(page);
  await waitForPlayback(page);
  expect(external).toEqual([]);
});

// Phase 7D.4B closure (D095): representative poster, reduced-data rendition and unsupported-browser fallback.

test("the poster is the archived frame-72 still with the complete opening text, in every engine", async ({ page }) => {
  await open(page, 1440, 900);
  await approach(page);
  const poster = page.locator(".showreel-poster");
  await expect(poster).toHaveAttribute("data-source-asset", "asset-052-poster");
  await expect(poster).toHaveAttribute("src", "/media/home/showreel-poster-frame72-1920.webp");
  await expect(poster).toHaveAttribute("alt", "");
  await expect(poster).toHaveJSProperty("complete", true);
  expect(await poster.evaluate((image: HTMLImageElement) => image.naturalWidth / image.naturalHeight)).toBeCloseTo(16 / 9, 2);
  for (const width of [640, 1280, 1920]) {
    expect((await page.request.get(`/media/home/showreel-poster-frame72-${width}.webp`)).status()).toBe(200);
  }
});

const saveData = () => Object.defineProperty(navigator, "connection", { configurable: true, value: { saveData: true, addEventListener() {}, removeEventListener() {} } });
const prefersReducedData = () => {
  const native = window.matchMedia.bind(window);
  window.matchMedia = query => query.includes("prefers-reduced-data")
    ? { matches: true, media: query, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false } as MediaQueryList
    : native(query);
};

for (const [label, script] of [["Save-Data", saveData], ["prefers-reduced-data", prefersReducedData]] as const) {
  test(`${label}: 720p at desktop width, no upgrade on resize`, async ({ page, browserName }) => {
    const requested = trackVideoRequests(page);
    await page.addInitScript(script);
    await open(page, 1440, 900);
    await approach(page);
    await waitForPlayback(page);
    expect((await playback(page)).file).toBe("showreel-720p.mp4");
    await page.setViewportSize({ width: 1600, height: 900 });
    await page.waitForTimeout(800);
    expect((await playback(page)).file).toBe("showreel-720p.mp4");
    if (browserName !== "webkit") expect(requested).toEqual(["showreel-720p.mp4"]);
  });
}

test.describe("reduced motion with Save-Data", () => {
  test.use({ reducedMotion: "reduce" });
  test("downloads nothing until play, then the 720p rendition", async ({ page, browserName }) => {
    const requested = trackVideoRequests(page);
    await page.addInitScript(saveData);
    await open(page, 1440, 900);
    await approach(page);
    await page.waitForTimeout(1200);
    expect(await playback(page)).toMatchObject({ file: "", networkState: 0 });
    expect(requested).toEqual([]);
    await page.getByRole("button", { name: "Play showreel" }).click();
    await waitForPlayback(page);
    expect((await playback(page)).file).toBe("showreel-720p.mp4");
    if (browserName !== "webkit") expect(requested).toEqual(["showreel-720p.mp4"]);
  });
});

for (const [label, script] of [
  ["without MP4 support", () => { HTMLMediaElement.prototype.canPlayType = () => ""; }],
] as const) {
  test(`a browser ${label} keeps the poster and never loads video`, async ({ page, browserName }) => {
    const requested = trackVideoRequests(page);
    await page.addInitScript(script);
    await open(page, 1440, 900);
    await approach(page);
    await page.waitForTimeout(1500);
    await expect(page.locator(".showreel-media")).toHaveAttribute("data-showreel-state", "unsupported");
    expect(await playback(page)).toMatchObject({ file: "", networkState: 0 });
    await expect(page.locator(".showreel-poster")).toBeVisible();
    await expect(page.locator(".showreel-toggle")).toHaveCount(0);
    if (browserName !== "webkit") expect(requested).toEqual([]);
  });
}
