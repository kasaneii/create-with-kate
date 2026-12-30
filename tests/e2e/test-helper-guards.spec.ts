import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { expect, interruptedLocalImage, test, verifyLocalImage } from "../helpers/browser";

// Phase 7D.3 closure: the shared browser-error fixture sets aside exactly one Firefox warning
// (an interrupted local image download) and re-verifies the file. These checks prove that real
// asset failures are still reported. Tests marked test.fail() pass only when the shared
// fixture fails them, which is the behaviour under test.

// A fixed origin for the pure matcher checks; page-driven checks use the server under test.
const base = "http://127.0.0.1:3000";
const real = "/media/projects/poster-004-2060.webp";
const signature = (url: string) => `[JavaScript Error: "Image corrupt or truncated." {file: "${url}" line: 0}]`;

async function showImage(page: Page, src: string) {
  return page.evaluate(src => new Promise<string>(resolve => {
    const image = document.createElement("img");
    image.onload = () => resolve("load");
    image.onerror = () => resolve("error");
    image.src = src;
    document.body.append(image);
  }), src);
}

test("the exclusion matches only the exact warning for a same-origin production image", () => {
  expect(interruptedLocalImage(signature(base + real), base)).toBe(base + real);
  expect(interruptedLocalImage(signature(base + "/media/social/home.jpg"), base)).toBe(base + "/media/social/home.jpg");
  const rejected = [
    signature("https://framerusercontent.com/images/x.webp"),
    signature(base + "/images/home/hero-gradient.png"),
    signature(base + "/media/documents/kate-pearzel-cayabyab-cv.pdf"),
    signature(base + "/media/audio/see-all-works-hover.wav"),
    signature(base + real + "?v=2"),
    `[JavaScript Error: "Image corrupt or truncated." {file: "${base + real}" line: 3}]`,
    `[JavaScript Warning: "Image corrupt or truncated." {file: "${base + real}" line: 0}]`,
    `[JavaScript Error: "Image decode failed." {file: "${base + real}" line: 0}]`,
    `Failed to load resource: ${base + real}`,
    signature(base + real) + " extra",
  ];
  for (const text of rejected) expect(interruptedLocalImage(text, base), text).toBeNull();
});

test("re-verification accepts sound files and rejects truncated, missing and non-image responses", async ({ page }) => {
  await page.goto("/resume");
  expect(await verifyLocalImage(page, real)).toBeNull();
  expect(await verifyLocalImage(page, "/media/footer/briefcase.svg")).toBeNull();
  expect(await verifyLocalImage(page, "/media/social/home.jpg")).toBeNull();
  const bytes = readFileSync("public" + real);
  await page.route("**/media/guard/truncated.webp", route => route.fulfill({ contentType: "image/webp", body: bytes.subarray(0, bytes.length / 2) }));
  await page.route("**/media/guard/truncated.jpg", route => route.fulfill({ contentType: "image/jpeg", body: readFileSync("public/media/social/home.jpg").subarray(0, 4000) }));
  await page.route("**/media/guard/not-image.webp", route => route.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
  expect(await verifyLocalImage(page, "/media/guard/truncated.webp")).toBe("incomplete WebP");
  expect(await verifyLocalImage(page, "/media/guard/truncated.jpg")).toBe("incomplete JPEG");
  expect(await verifyLocalImage(page, "/media/guard/not-image.webp")).toBe("content type text/html");
  // A 404 is covered by the missing-image test below: the shared fixture reports it.
});

test("a missing production image is still reported", async ({ page }) => {
  test.fail(true, "The shared fixture must fail this test with an HTTP 404.");
  await page.goto("/resume");
  expect(await showImage(page, "/media/projects/missing-guard-image.webp")).toBe("error");
});

// Firefox renders a truncated body served through page.route without logging the warning, so
// these checks emit the exact warning text from the page. That drives the same console handler.
async function warnAbout(page: Page, path: string) {
  // Same origin as the server under test (dev 3000/3100 or production 3101/3102).
  await page.evaluate(text => console.error(text), signature(new URL(page.url()).origin + path));
  await page.waitForTimeout(300);
}

test("the exact warning is reported when no navigation interrupted the image", async ({ page }) => {
  test.fail(true, "Without a later navigation the warning must be reported in every engine.");
  await page.goto("/resume");
  expect(await showImage(page, real)).toBe("load");
  await warnAbout(page, real);
});

test("the exact warning after a navigation is still reported when the file is corrupt", async ({ page }) => {
  test.fail(true, "Re-verification must find the file incomplete (Firefox); other engines report the warning at once.");
  const bytes = readFileSync("public" + real);
  await page.route("**/media/projects/guard-corrupt.webp", route => route.fulfill({ contentType: "image/webp", body: bytes.subarray(0, 4000) }));
  await page.goto("/resume");
  await showImage(page, "/media/projects/guard-corrupt.webp");
  await page.goto("/contact");
  await warnAbout(page, "/media/projects/guard-corrupt.webp");
});

test("the exact warning after a navigation is set aside only for a sound production file", async ({ page, browserName }) => {
  test.skip(browserName !== "firefox", "The exclusion applies to Firefox only; other engines report the line.");
  await page.goto("/resume");
  expect(await showImage(page, real)).toBe("load");
  await page.goto("/contact");
  await warnAbout(page, real);
});

test("other console errors are still reported", async ({ page }) => {
  test.fail(true, "The shared fixture must fail this test with the console error.");
  await page.goto("/resume");
  await page.evaluate(() => console.error("Image decode failed for an unrelated reason"));
  await page.waitForTimeout(300);
});
