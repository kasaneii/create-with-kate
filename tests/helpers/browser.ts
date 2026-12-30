import { test as base, expect, type Page } from "@playwright/test";

/**
 * Firefox's console line for an image whose bytes stopped arriving, for example when a
 * navigation cancels the download (the companion of the NS_BINDING_ABORTED request below):
 *   [JavaScript Error: "Image corrupt or truncated." {file: "<url>" line: 0}]
 * The same line also appears for a genuinely corrupt file, so it is never ignored outright.
 */
const interruptedImagePattern = /^\[JavaScript Error: "Image corrupt or truncated\." \{file: "([^"]+)" line: 0\}\]$/;

/** The URL in that exact warning, if it names a same-origin production image under /media/. */
export function interruptedLocalImage(text: string, baseURL: string): string | null {
  const url = interruptedImagePattern.exec(text)?.[1];
  if (!url || !baseURL) return null;
  const target = new URL(url);
  const origin = new URL(baseURL).origin;
  return target.origin === origin && /^\/media\/[\w./-]+\.(webp|jpg|png|svg)$/.test(target.pathname) && !target.search ? url : null;
}

/**
 * Fetches a local image again in the page's own engine and checks it completely: HTTP 200, an
 * image content type, intact container structure (WebP RIFF length, JPEG end marker, PNG IEND,
 * SVG root) and a successful decode. Returns null when the file is sound, otherwise the reason.
 */
export async function verifyLocalImage(page: Page, url: string): Promise<string | null> {
  return page.evaluate(async url => {
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) return "HTTP " + response.status;
      const type = response.headers.get("content-type") ?? "";
      if (!type.startsWith("image/")) return "content type " + type;
      const bytes = new Uint8Array(await response.arrayBuffer());
      const ascii = (start: number, end: number) => String.fromCharCode(...bytes.subarray(start, end));
      if (type === "image/webp") {
        const declared = (bytes[4]! | bytes[5]! << 8 | bytes[6]! << 16 | bytes[7]! << 24) >>> 0;
        if (ascii(0, 4) !== "RIFF" || ascii(8, 12) !== "WEBP" || declared + 8 !== bytes.length) return "incomplete WebP";
      }
      if (type === "image/jpeg" && (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes.at(-2) !== 0xff || bytes.at(-1) !== 0xd9)) return "incomplete JPEG";
      if (type === "image/png" && ascii(bytes.length - 8, bytes.length - 4) !== "IEND") return "incomplete PNG";
      if (type === "image/svg+xml" && !/<svg[\s>][\s\S]*<\/svg>\s*$/.test(new TextDecoder().decode(bytes))) return "incomplete SVG";
      const image = new Image();
      image.src = URL.createObjectURL(new Blob([bytes], { type }));
      await image.decode();
      return image.naturalWidth > 0 ? null : "decoded to zero width";
    } catch (error) {
      return "undecodable: " + String(error);
    }
  }, url);
}

export const test = base.extend<{ browserErrors: void }>({
  browserErrors: [async ({ page, baseURL, browserName }, use, testInfo) => {
    const errors: string[] = [];
    // Main-frame navigations so far, and the navigation count when each local image was requested.
    let navigations = 0;
    const requestedDuring = new Map<string, number>();
    const interrupted = new Set<string>();
    // Phase 7D.4B (D095): Firefox reports a showreel download that a resize, reload or navigation
    // supersedes as NS_BINDING_ABORTED. Only same-origin /media/video/ files are set aside, and each is
    // fetched again after the test and must arrive complete.
    const interruptedVideos = new Set<string>();
    page.on("framenavigated", frame => { if (frame === page.mainFrame()) navigations++; });
    page.on("request", request => {
      if (request.resourceType() === "image" && request.url().startsWith(baseURL ?? "")) requestedDuring.set(request.url(), navigations);
    });
    page.on("pageerror", error => errors.push("pageerror: " + error.message));
    page.on("console", message => {
      if (message.type() !== "error") return;
      // Firefox only: a production image requested before a later main-frame navigation is
      // set aside and re-verified after the test instead of being reported at once.
      const url = browserName === "firefox" ? interruptedLocalImage(message.text(), baseURL ?? "") : null;
      const requested = url ? requestedDuring.get(url) : undefined;
      if (url && requested !== undefined && navigations > requested) {
        interrupted.add(url);
        return;
      }
      errors.push("console: " + message.text());
    });
    page.on("requestfailed", request => {
      const reason = request.failure()?.errorText;
      // Route changes and resizing can supersede a browser image or font request.
      const resource = request.resourceType();
      const browserCanceled = reason === "net::ERR_ABORTED"
        || (reason === "NS_BINDING_ABORTED" && resource === "image")
        || (reason === "Load request cancelled" && (resource === "image" || resource === "font"));
      const videoCanceled = browserName === "firefox" && reason === "NS_BINDING_ABORTED" && resource === "media"
        && request.url().startsWith(baseURL ?? "") && /^\/media\/video\/[\w.-]+\.mp4$/.test(new URL(request.url()).pathname);
      if (videoCanceled) {
        interruptedVideos.add(request.url());
        return;
      }
      if (request.url().startsWith(baseURL ?? "") && !browserCanceled) {
        errors.push("request: " + request.url() + " " + reason);
      }
    });
    page.on("response", response => {
      if (response.status() >= 400 && response.url().startsWith(baseURL ?? "")) errors.push("http: " + response.status() + " " + response.url());
    });
    await use();
    for (const url of interrupted) {
      const problem = page.isClosed() ? "page closed before verification" : await verifyLocalImage(page, url).catch(error => String(error));
      if (problem) errors.push("console: interrupted image failed verification (" + problem + "): " + url);
    }
    for (const url of interruptedVideos) {
      const response = await page.request.get(url).catch(() => null);
      const length = Number(response?.headers()["content-length"] ?? -1);
      const body = response?.ok() ? await response.body() : null;
      if (!response?.ok() || response.headers()["content-type"] !== "video/mp4" || !body || body.length !== length) {
        errors.push("request: interrupted video failed verification: " + url);
      }
    }
    await testInfo.attach("browser-errors", { body: JSON.stringify({ errors, verifiedInterruptedImages: [...interrupted], verifiedInterruptedVideos: [...interruptedVideos] }, null, 2), contentType: "application/json" });
    expect(errors, "Unexpected console, hydration or application resource errors").toEqual([]);
  }, { auto: true }],
});
export { expect };

export async function addScrollableTestContent(page: Page) {
  // Test DOM only: does not add a production component or change source files.
  await page.evaluate(() => {
    const spacer = document.createElement("div");
    spacer.dataset.testSpacer = "true";
    spacer.style.height = "3000px";
    document.body.append(spacer);
    window.dispatchEvent(new Event("resize"));
  });
  await page.waitForTimeout(300);
}
