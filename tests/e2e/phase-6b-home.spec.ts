import { expect, test } from "../helpers/browser";

test("cold entry and refresh settle, loader is finite and the pointer dot follows the page", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const loader = page.locator(".home-loader");
  const title = page.locator(".home-title");
  const field = page.locator(".home-color-field canvas");
  await expect(loader).toBeVisible();
  await expect(field).toHaveAttribute("data-state", "running");
  await expect(title).not.toHaveCSS("transform", "none");
  await expect(loader).toBeHidden();
  await expect(title).toHaveCSS("transform", "none");
  await expect(page.locator(".home-statement")).toHaveCSS("transform", "none");
  await expect(page.locator(".home-grain")).toHaveCSS("opacity", "0.05");
  // Phase 7D.3: the source grain texture (asset-051) replaces the generated noise.
  await expect(page.locator(".home-grain")).toHaveCSS("background-image", /\/media\/textures\/hero-grain-400\.webp/);
  const dot = page.locator(".pointer-dot");
  await page.mouse.move(300, 500);
  await expect(dot).toHaveCSS("opacity", "1");
  expect((await dot.boundingBox())?.x).toBeCloseTo(291, 0);
  await page.mouse.move(100, 200);
  await expect.poll(async () => (await dot.boundingBox())?.y).toBeCloseTo(189, 0);
  // Phase 7B: the source dot covers the whole homepage, header included, and
  // hides when the pointer leaves the document.
  await page.mouse.move(1400, 30);
  await expect.poll(async () => (await dot.boundingBox())?.x).toBeCloseTo(1391, 0);
  await expect(dot).toHaveCSS("opacity", "1");
  await page.evaluate(() => document.documentElement.dispatchEvent(new PointerEvent("pointerout", { bubbles: true, pointerType: "mouse" })));
  await expect(dot).toHaveCSS("opacity", "0");
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(loader).toBeVisible();
  await expect(loader).toBeHidden();
  await expect(page.locator(".site-header")).toHaveCSS("transform", "none");
});

test("responsive field, wide scrub, reverse and one-time disciplines", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/");
  const canvas = page.locator(".home-color-field canvas");
  const intro = page.locator(".home-intro");
  await expect(canvas).toHaveAttribute("data-state", "running");
  const pixels = () => canvas.evaluate(el => {
    const c = el as HTMLCanvasElement;
    const ctx = c.getContext("2d")!;
    return [c.width, c.height, ctx.getImageData(1, 1, 1, 1).data[0], ctx.getImageData(1, c.height - 1, 1, 1).data[1]];
  });
  expect(await pixels()).toEqual([640, 333, 23, 255]);
  await page.evaluate(() => document.fonts.ready);
  const scale = () => intro.evaluate(n => new DOMMatrix(getComputedStyle(n).transform).a);
  for (const [y, expected] of [[900, .9643], [1300, .8443], [2300, .5443], [1100, .9043]] as const) {
    await page.evaluate(top => window.scrollTo(0, top), y);
    await expect.poll(async () => Math.abs(await scale() - expected)).toBeLessThan(.001);
  }
  await expect(page.locator(".home-loader")).toBeHidden();
  await expect(canvas).toHaveAttribute("data-state", "static");
  await expect(page.locator(".home-disciplines li").last()).toHaveCSS("opacity", "1");
  await page.evaluate(() => scrollTo(0, 0));
  await expect(canvas).toHaveAttribute("data-state", "running");
  await expect.poll(scale).toBe(1);
  await expect(page.locator(".home-disciplines li").first()).toHaveCSS("opacity", "1");
  for (const width of [1024, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(async () => (await pixels())[0]).toBe(Math.round(width / 3));
    await expect(intro).toHaveCSS("position", "relative");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
  await expect(page.locator(".discipline-tag").nth(11)).toHaveText(/No-Code Builder/);
  expect((await page.locator(".discipline-tag").nth(11).boundingBox())!.height).toBeGreaterThan(60);
});

test("touch and reduced motion leave the static field and usable introduction", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ hasTouch: true, reducedMotion: "reduce", viewport: { width: 390, height: 900 }, deviceScaleFactor: 3 });
  try {
    await page.goto(baseURL!);
    const canvas = page.locator(".home-color-field canvas");
    await expect(canvas).toHaveAttribute("data-state", "static");
    await expect(page.locator(".home-loader")).toBeHidden();
    await expect(page.locator(".home-title")).toHaveCSS("transform", "none");
    const still = () => canvas.evaluate(c => (c as HTMLCanvasElement).toDataURL());
    const before = await still();
    await page.touchscreen.tap(200, 350);
    expect(await still() === before).toBe(true);
    expect(await canvas.evaluate(c => (c as HTMLCanvasElement).height)).toBe(400);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(canvas).toHaveAttribute("data-state", "running");
    await page.touchscreen.tap(80, 300);
    await expect(page.locator(".pointer-dot")).toHaveCSS("opacity", "0");
    await expect(page.locator(".home-loader")).toBeHidden();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(canvas).toHaveAttribute("data-state", "static");
    await expect(page.locator(".home-disciplines li").first()).toHaveCSS("opacity", "1");
    await page.goto(baseURL + "/#intro");
    await expect(page.locator(".home-loader")).toBeHidden();
    await expect(page.locator("#home-intro-title")).toBeInViewport();
  } finally {
    await page.close();
  }
});

test("canvas failure and keyboard interruption never strand the overlay", async ({ page }) => {
  await page.addInitScript(() => {
    const context = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value(this: HTMLCanvasElement, ...args: unknown[]) {
        if (this.closest(".home-color-field")) return null;
        return Reflect.apply(context, this, args);
      },
    });
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await page.locator(".menu-trigger").focus();
  await expect(page.locator(".home-loader")).toBeHidden();
  await expect(page.locator(".home-title")).toHaveCSS("transform", "none");
  await expect(page.locator(".home-color-field")).toHaveCSS("background-image", /gradient/);
  await page.keyboard.press("Enter");
  await expect(page.locator(".menu-close")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator(".menu-trigger")).toBeFocused();
});

test("route exit disconnects the canvas and returning creates one field", async ({ page }) => {
  await page.addInitScript(() => {
    const draw = CanvasRenderingContext2D.prototype.putImageData;
    const active = new Set<HTMLCanvasElement>();
    Reflect.set(window, "paintedFields", () => active.size);
    Reflect.set(window, "clearPaints", () => active.clear());
    Object.defineProperty(CanvasRenderingContext2D.prototype, "putImageData", {
      value(this: CanvasRenderingContext2D, ...args: unknown[]) {
        if (this.canvas.parentElement?.classList.contains("home-color-field")) active.add(this.canvas);
        return Reflect.apply(draw, this, args);
      },
    });
  });
  await page.goto("/");
  for (let i = 0; i < 2; i++) {
    const count = () => page.evaluate(() => Reflect.get(window, "paintedFields")() as number);
    await expect.poll(count).toBe(1);
    const previousHero = await page.locator(".home-hero").elementHandle();
    const previousDot = await page.locator(".pointer-dot").elementHandle();
    await page.locator(".menu-trigger").press("Enter");
    await page.locator('.menu-list a[href="/work"]').press("Enter");
    await expect(page.locator(".listing-hero")).toBeVisible();
    await page.evaluate(() => Reflect.get(window, "clearPaints")());
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    expect(await count()).toBe(0);
    // A stale pointer handler would still move the old dot after unmount.
    await page.evaluate(() => window.dispatchEvent(new PointerEvent("pointermove", {
      clientX: 500, clientY: 400, pointerType: "mouse",
    })));
    expect(await previousDot!.evaluate(el => (el as HTMLElement).style.transform)).toBe("");
    await previousHero!.dispose();
    await previousDot!.dispose();
    await page.goBack();
    await expect(page.locator(".home-color-field canvas")).toHaveCount(1);
    await expect.poll(count).toBe(1);
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  }
});

test("wide sticky release follows the homepage bottom and both anchors return to flow", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/");
  const intro = page.locator(".home-intro");
  await expect(intro).toHaveCSS("position", "sticky");
  await page.evaluate(() => document.fonts.ready);
  const { height, bottom } = await page.evaluate(() => ({
    height: parseFloat(getComputedStyle(document.querySelector(".home-intro")!).height),
    bottom: document.querySelector(".home-page")!.getBoundingClientRect().bottom + scrollY,
  }));
  const release = bottom - height;
  expect(Math.abs(release - 18224.75)).toBeLessThanOrEqual(1);
  for (const y of [999, 1000, 1001, 1300, 1783, 2781, 2783, 2900, 11200, 12400, 14200,
    Math.floor(release - 100), Math.round(release), Math.ceil(release + 100), 2900, 1300]) {
    await page.evaluate(top => scrollTo(0, top), y);
    await expect.poll(() => page.evaluate(() => {
      const el = document.querySelector(".home-intro")!;
      const rect = el.getBoundingClientRect();
      const reel = document.querySelector(".home-showreel")!.getBoundingClientRect();
      const scale = new DOMMatrix(getComputedStyle(el).transform).a;
      return { y: scrollY, top: rect.top, scale, boundary: reel.top + scrollY,
        covered: !el.contains(document.elementFromPoint(innerWidth / 2, rect.top + rect.height / 2)),
        width: document.documentElement.scrollWidth };
    }).then(state => {
      const scale = Math.max(.4, Math.min(1, 1 - (y - height) * .0003));
      const top = Math.max(1000 - y, 0) + Math.min(0, release - y) + height * (1 - scale) / 2;
      return state.y === y && Math.abs(state.top - top) <= 1 && Math.abs(state.scale - scale) < .001
        && Math.abs(state.boundary - 1000 - height) <= 1 && state.width === 1920
        && (y < 1783 || state.covered);
    }), "Introduction at scroll " + y).toBe(true);
  }
  for (const id of ["intro", "introduction"]) {
    await page.evaluate(target => {
      scrollTo(0, 5200);
      const link = document.createElement("a");
      link.href = "#" + target;
      document.body.append(link);
      link.click();
      link.remove();
    }, id);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(1000);
    await expect(page.locator("#" + id)).toBeFocused();
    await expect(page.locator("#home-intro-title")).toBeInViewport();
  }
  for (const width of [1727, 1728, 1440, 768, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await expect(intro).toHaveCSS("position", width >= 1728 ? "sticky" : "relative");
  }
});

test("hidden document suspends the field and resumes across visibility cycles", async ({ page }) => {
  await page.addInitScript(() => {
    const draw = CanvasRenderingContext2D.prototype.putImageData;
    let paints = 0;
    Reflect.set(window, "paintCount", () => paints);
    Object.defineProperty(CanvasRenderingContext2D.prototype, "putImageData", {
      value(this: CanvasRenderingContext2D, ...args: unknown[]) {
        if (this.canvas.closest(".home-color-field")) paints++;
        return Reflect.apply(draw, this, args);
      },
    });
  });
  await page.goto("/");
  const field = page.locator(".home-color-field canvas");
  await expect(field).toHaveAttribute("data-state", "running");
  const count = () => page.evaluate(() => Reflect.get(window, "paintCount")() as number);
  for (let n = 0; n < 2; n++) {
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", { configurable: true, value: true });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await expect(field).toHaveAttribute("data-state", "static");
    const stopped = await count();
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    expect(await count()).toBe(stopped);
    await page.evaluate(() => {
      Reflect.deleteProperty(document, "hidden");
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await expect(field).toHaveAttribute("data-state", "running");
    await expect.poll(count).toBeGreaterThan(stopped);
  }
});
