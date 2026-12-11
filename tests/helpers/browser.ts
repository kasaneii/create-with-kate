import { test as base, expect, type Page } from "@playwright/test";

export const test = base.extend<{ browserErrors: void }>({
  browserErrors: [async ({ page, baseURL }, use, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push("pageerror: " + error.message));
    page.on("console", message => { if (message.type() === "error") errors.push("console: " + message.text()); });
    page.on("requestfailed", request => {
      if (request.url().startsWith(baseURL ?? "") && request.failure()?.errorText !== "net::ERR_ABORTED") {
        errors.push("request: " + request.url() + " " + request.failure()?.errorText);
      }
    });
    page.on("response", response => {
      if (response.status() >= 400 && response.url().startsWith(baseURL ?? "")) errors.push("http: " + response.status() + " " + response.url());
    });
    await use();
    await testInfo.attach("browser-errors", { body: JSON.stringify(errors, null, 2), contentType: "application/json" });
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
