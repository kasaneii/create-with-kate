import type { Locator, Page } from "@playwright/test";
import { expect, test } from "../helpers/browser";

// Phase 6H: source-measured gradient layers, final testimonial visibility and
// the Book a call variant sequence. Values come from the live Framer source.
const widths = [1920, 1440, 1280, 1024, 768, 430, 390, 375, 320];
const transitionRise = (width: number) => width >= 1728 ? 400 : width >= 810 ? 150 : 100;

const translateOf = (locator: Locator) => locator.evaluate(node => getComputedStyle(node).translate.split(" ").map(parseFloat));

async function settle(page: Page, y: number) {
  await page.evaluate(top => scrollTo(0, top), y);
  await page.waitForTimeout(900);
}

test("the Tech Stack transition is the static, inverted original rising above Testimonials", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  const layer = page.locator(".home-testimonial-transition");
  await expect(layer).toHaveAttribute("aria-hidden", "true");
  await expect(layer.locator("img")).toHaveAttribute("src", /\/media\/home\/testimonials-transition-\d+\.webp$/);
  await expect(layer).toHaveCSS("rotate", "180deg");
  for (const width of [1920, 1024, 390]) {
    await page.setViewportSize({ width, height: width > 768 ? 1000 : 900 });
    const measure = () => page.evaluate(() => {
      const section = document.querySelector(".home-testimonials")!.getBoundingClientRect();
      const box = document.querySelector(".home-testimonial-transition")!.getBoundingClientRect();
      return { rise: section.top - box.top, width: box.width, height: box.height, viewport: innerWidth, top: box.top + scrollY };
    });
    const first = await measure();
    expect(Math.abs(first.rise - transitionRise(width))).toBeLessThanOrEqual(.5);
    expect(Math.abs(first.width - first.viewport)).toBeLessThanOrEqual(.5);
    expect(Math.abs(first.height - first.width * 1802 / 3952)).toBeLessThanOrEqual(.5);
    await settle(page, first.top - 300);
    const later = await measure();
    expect(Math.abs(later.top - first.top)).toBeLessThanOrEqual(.5);
  }
});

test("the final testimonial is fully visible above the contact gradient at every reference width", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  for (const width of widths) {
    const height = width > 768 ? 1000 : 900;
    await page.setViewportSize({ width, height });
    const card = page.locator(".home-testimonial-group-4 .home-testimonial-card");
    await expect(card).toContainText("Chris Nutbeen");
    const top = await card.evaluate(node => node.getBoundingClientRect().top + scrollY);
    await settle(page, top - height * .2);
    const box = (await card.boundingBox())!;
    expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.y + box.height).toBeLessThanOrEqual(height);
    // Sample the card's quote and attribution rows: each point must belong
    // to the card, not to the CTA gradient or any other overlapping layer.
    const covered = await card.evaluate(node => {
      const rect = node.getBoundingClientRect();
      const misses: string[] = [];
      for (const fy of [.08, .5, .85]) for (const fx of [.1, .5, .9]) {
        const x = rect.left + rect.width * fx, y = rect.top + rect.height * fy;
        const hit = document.elementFromPoint(x, y);
        if (!hit || !node.contains(hit)) misses.push(`${fx},${fy}:${hit?.className}`);
      }
      return misses;
    });
    expect(covered, "width " + width).toEqual([]);
  }
});

test("the contact gradient is the local original image behind the CTA content", async ({ page }) => {
  await page.goto("/");
  const art = page.locator(".home-contact-art");
  await expect(art.locator("img")).toHaveAttribute("src", /\/media\/home\/contact-gradient-\d+\.webp$/);
  await expect(art.locator("img")).toHaveCSS("object-fit", "cover");
  const content = await art.evaluate(node => getComputedStyle(node, "::before").content);
  expect(content).toBe("none");
});

// The archived palette PNG quantizes alpha into a rounded patch (steps of ~27
// out of 255) that showed the dark section through it. The live page, and now
// the local one, use the smooth-alpha AVIF the Framer image service delivers
// (Phase 7D.3 closure: served as WebP derivatives of that archived AVIF, D092).
test("the contact gradient has smooth alpha where the archived PNG showed a spot", async ({ page }) => {
  await page.goto("/");
  const image = page.locator(".home-contact-art img");
  await expect(image).toHaveAttribute("src", /\/media\/home\/contact-gradient-\d+\.webp$/);
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.complete ? node.naturalWidth : 0)).toBeGreaterThan(0);
  const largestStep = await image.evaluate(async (node: HTMLImageElement) => {
    const canvas = document.createElement("canvas");
    canvas.width = 2440;
    canvas.height = 2851;
    const context = canvas.getContext("2d")!;
    context.drawImage(node, 0, 0, 2440, 2851);
    const data = context.getImageData(1900, 1700, 540, 450).data;
    let largest = 0;
    for (let y = 0; y < 450; y += 2) {
      for (let x = 2; x < 540; x += 2) {
        const index = (y * 540 + x) * 4;
        largest = Math.max(largest, Math.abs(data[index + 3]! - data[index - 5]!));
      }
    }
    return largest;
  });
  expect(largestStep).toBeLessThan(6);
});

test("wide Modern Techstack letters follow scroll direction and replay on every reversal", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  await page.evaluate(() => document.fonts.ready);
  const letters = page.locator("[data-roll]");
  const offsets = () => letters.evaluateAll(nodes => nodes.map(node => Math.round(new DOMMatrix(getComputedStyle(node).transform).m42)));
  const rolled = await letters.evaluateAll(nodes => nodes.map(node => -204 * Number((node as HTMLElement).dataset.roll)));
  const settled = await letters.evaluateAll(nodes => nodes.map(node => Number((node as HTMLElement).dataset.settle)));
  await expect.poll(offsets).toEqual(rolled);
  // As in the source hook, the load position anchors a downward run.
  await page.locator("#techstack").evaluate(node => scrollTo(0, node.getBoundingClientRect().top + scrollY - 500));
  await expect.poll(offsets, { timeout: 6000 }).toEqual(settled);
  await page.mouse.move(960, 500);
  for (const [delta, expected] of [[-200, rolled], [200, settled], [-200, rolled]] as const) {
    await page.mouse.wheel(0, delta);
    await expect.poll(offsets, { timeout: 6000 }).toEqual(expected);
  }
  // The source's hand-set TECH STACK gap.
  await expect(letters.nth(10)).toHaveCSS("left", /^35\.(6|59)/);
  await expect(letters.nth(10)).toHaveCSS("position", "relative");
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(letters.nth(10)).toHaveCSS("position", "static");
  await expect.poll(() => letters.first().evaluate(node => getComputedStyle(node).transform)).toBe("none");
});

test("reduced motion keeps the wide Techstack letters static at their source positions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/");
  const letters = page.locator("[data-roll]");
  await page.locator("#techstack").evaluate(node => scrollTo(0, node.getBoundingClientRect().top + scrollY - 500));
  await page.mouse.move(960, 500);
  await page.mouse.wheel(0, -200);
  await page.waitForTimeout(400);
  expect(await letters.evaluateAll(nodes => nodes.map(node => getComputedStyle(node).transform))).toEqual(Array(15).fill("none"));
  await expect(letters.nth(10)).toHaveCSS("left", /^35\.(6|59)/);
});

test("Book a call follows the source Default, Start and End variant sequence", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  const booking = page.locator(".booking-link-contact");
  await expect(booking).toHaveAttribute("href", "https://cal.com/katepearzel/call");
  await expect(booking).toHaveAttribute("data-booking-ready", "");
  await booking.scrollIntoViewIfNeeded();
  await page.mouse.move(2, 2);
  await expect(booking).toHaveAttribute("data-booking-state", "default");

  await booking.hover();
  await expect(booking).toHaveAttribute("data-booking-state", "start");
  await expect(booking).toHaveAttribute("data-booking-state", "end", { timeout: 1500 });
  await expect(booking.locator(".booking-contact-talk")).toBeVisible();
  await page.mouse.move(2, 2);
  await expect(booking).toHaveAttribute("data-booking-state", "default");
  await expect(booking.locator(".booking-contact-talk")).toBeHidden();

  // Leaving during Start lands on End and stays there, as in the source,
  // until the pointer enters and leaves again.
  await booking.hover();
  await expect(booking).toHaveAttribute("data-booking-state", "start");
  await page.mouse.move(2, 2);
  await expect(booking).toHaveAttribute("data-booking-state", "end");
  await page.waitForTimeout(700);
  await expect(booking).toHaveAttribute("data-booking-state", "end");
  await booking.hover();
  await expect(booking).toHaveAttribute("data-booking-state", "end");
  await page.mouse.move(2, 2);
  await expect(booking).toHaveAttribute("data-booking-state", "default");

  // Keyboard focus keeps the approved portrait state; blur resets it.
  await page.keyboard.press("Shift");
  await booking.focus();
  await expect(booking).toBeFocused();
  await expect(booking).toHaveAttribute("data-booking-state", "end", { timeout: 1500 });
  await expect(booking.locator(".booking-contact-avatar")).toBeVisible();
  await booking.blur();
  await expect(booking).toHaveAttribute("data-booking-state", "default");
});

test("Book a call uses the source spring and settles the measured desktop layout", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  const booking = page.locator(".booking-link-contact");
  await expect(booking).toHaveAttribute("data-booking-ready", "");
  await booking.scrollIntoViewIfNeeded();
  const label = booking.locator(".booking-contact-label");
  await expect(label).toHaveCSS("transition-timing-function", /^linear\(/);
  await expect(label).toHaveCSS("transition-duration", "0.4s");
  await booking.hover();
  await expect(booking).toHaveAttribute("data-booking-state", "end", { timeout: 1500 });
  await page.waitForTimeout(700);
  const layout = await booking.evaluate(node => {
    const link = node.getBoundingClientRect();
    const at = (selector: string) => { const r = node.querySelector(selector)!.getBoundingClientRect(); return [r.left - link.left, r.top - link.top, r.width, r.height].map(v => Math.round(v)); };
    return { size: [link.width, link.height], avatar: at(".booking-contact-avatar"), guest: at(".booking-contact-guest"), label: at(".booking-contact-label") };
  });
  expect(layout.size).toEqual([587, 239]);
  expect(layout.avatar).toEqual([68, 71, 96, 96]);
  expect(layout.guest).toEqual([146, 71, 96, 96]);
  expect(layout.label[1]).toBe(-45);
});

// Source layout animation, sampled per frame: the line mounts 127.5px (phone 34px)
// right of its place and settles with the avatars on the shared spring; it unmounts at once.
for (const [width, settled, offset, clip] of [[1920, 256.28, 127.5, "inset(28px round 40px)"], [390, 52.55, 34, "inset(24px round 32px)"]] as const) {
  test(`LET'S TALK! slides into End State inside the clipped content box at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width > 768 ? 1000 : 900 });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    const booking = page.locator(".booking-link-contact");
    await expect(booking).toHaveAttribute("data-booking-ready", "");
    await booking.scrollIntoViewIfNeeded();
    await page.mouse.move(2, 2);
    const talk = booking.locator(".booking-contact-talk");
    await expect(booking.locator(".booking-contact-people")).toHaveCSS("clip-path", "none");
    const track = booking.evaluate(node => new Promise<number[]>(resolve => {
      const line = node.querySelector(".booking-contact-talk")!, xs: number[] = [];
      const frame = () => {
        if (node.getAttribute("data-booking-state") === "end") xs.push(line.getBoundingClientRect().left - node.getBoundingClientRect().left);
        if (xs.length < 45) requestAnimationFrame(frame); else resolve(xs);
      };
      requestAnimationFrame(frame);
    }));
    await booking.hover();
    const xs = await track;
    await expect(booking.locator(".booking-contact-people")).toHaveCSS("clip-path", clip);
    expect(xs[0], "first End frame starts right of the settled line").toBeGreaterThan(settled + offset * .6);
    expect(xs[0]).toBeLessThanOrEqual(settled + offset + .5);
    expect(Math.min(...xs), "spring overshoot stays within the source's ~1.5%").toBeGreaterThan(settled - offset * .025 - .5);
    expect(Math.abs(xs.at(-1)! - settled)).toBeLessThanOrEqual(1);
    await page.mouse.move(2, 2);
    await expect(booking).toHaveAttribute("data-booking-state", "default");
    await expect(talk).toBeHidden();
    expect(await translateOf(talk)).toEqual([expect.closeTo(settled + offset, 2), width > 768 ? 94.5 : 53]);
  });
}

test("reduced motion shows LET'S TALK! in place without the slide", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/");
  const booking = page.locator(".booking-link-contact");
  await expect(booking).toHaveAttribute("data-booking-ready", "");
  await booking.scrollIntoViewIfNeeded();
  await booking.hover();
  await expect(booking).toHaveAttribute("data-booking-state", "end", { timeout: 1500 });
  expect(await translateOf(booking.locator(".booking-contact-talk"))).toEqual([expect.closeTo(256.28, 2), 94.5]);
  await expect(booking.locator(".booking-contact-talk")).toHaveCSS("transition-duration", "0s");
});

test("Book a call phone End State shows only the centred line", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  const booking = page.locator(".booking-link-contact");
  await expect(booking).toHaveAttribute("data-booking-ready", "");
  await booking.scrollIntoViewIfNeeded();
  await booking.hover();
  await expect(booking).toHaveAttribute("data-booking-state", "start");
  await expect(booking.locator(".booking-contact-guest")).toBeVisible();
  await expect(booking).toHaveAttribute("data-booking-state", "end", { timeout: 1500 });
  await expect(booking.locator(".booking-contact-avatar")).toBeHidden();
  await expect(booking.locator(".booking-contact-guest")).toBeHidden();
  // The line slides in on the 0.4s spring; measure where it settles.
  const centre = () => booking.evaluate(node => {
    const link = node.getBoundingClientRect(), r = node.querySelector(".booking-contact-talk")!.getBoundingClientRect();
    return [r.left + r.width / 2 - link.left, r.top + r.height / 2 - link.top] as const;
  });
  await expect.poll(async () => Math.abs((await centre())[0] - 159.5)).toBeLessThanOrEqual(2);
  expect(Math.abs((await centre())[1] - 77)).toBeLessThanOrEqual(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("reduced motion removes Book a call transitions without removing its states", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const booking = page.locator(".booking-link-contact");
  await expect(booking).toHaveAttribute("data-booking-ready", "");
  await booking.scrollIntoViewIfNeeded();
  await expect(booking.locator(".booking-contact-label")).toHaveCSS("transition-duration", "0s");
  await booking.hover();
  await expect(booking).toHaveAttribute("data-booking-state", "end", { timeout: 1500 });
  await expect(booking.locator(".booking-contact-talk")).toBeVisible();
});

test("the refined homepage keeps every reference width free of horizontal overflow", async ({ page }) => {
  await page.goto("/");
  for (const width of widths) {
    await page.setViewportSize({ width, height: width > 768 ? 1000 : 900 });
    const max = await page.evaluate(() => document.documentElement.scrollHeight);
    for (const y of [max * .6, max * .75, max * .9]) {
      await page.evaluate(top => scrollTo(0, top), y);
      await page.waitForTimeout(150);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), "width " + width).toBe(width);
    }
  }
});

// Phase 6H.1: the source homepage keeps a fixed 150px progressive blur over the
// bottom of the viewport (eight masked backdrop layers, 0.078125–10px, z-index 9).
for (const width of [1440, 768, 390]) {
  test(`the homepage bottom-edge blur matches the source layers and lets pointers through at ${width}px`, async ({ page }) => {
    const height = width > 768 ? 1000 : 900;
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
    const blur = page.locator('[data-motion-target="viewport-blur"]');
    await expect(blur).toHaveCount(1);
    await expect(blur).toHaveAttribute("aria-hidden", "true");
    await expect(blur).toHaveCSS("position", "fixed");
    await expect(blur).toHaveCSS("pointer-events", "none");
    await expect(blur).toHaveCSS("z-index", "9");
    const layers = await blur.locator("span").evaluateAll(spans => spans.map(span => {
      const style = getComputedStyle(span);
      return [style.backdropFilter || (style as CSSStyleDeclaration & { webkitBackdropFilter: string }).webkitBackdropFilter, style.maskImage || style.webkitMaskImage];
    }));
    expect(layers.map(([filter]) => filter)).toEqual([.078125, .15625, .3125, .625, 1.25, 2.5, 5, 10].map(radius => `blur(${radius}px)`));
    expect(layers[0]![1]).toMatch(/linear-gradient\(.*0%.*12\.5%.*25%.*37\.5%/);
    expect(layers[7]![1]).toMatch(/linear-gradient\(.*87\.5%.*100%/);
    const box = await blur.boundingBox();
    expect([box!.x, box!.y, box!.width, box!.height].map(Math.round)).toEqual([0, height - 150, width, 150]);

    // Content under the band still receives the pointer: hover Book a call through it.
    const booking = page.locator(".booking-link-contact");
    await expect(booking).toHaveAttribute("data-booking-ready", "");
    await booking.scrollIntoViewIfNeeded();
    const top = await booking.evaluate(node => node.getBoundingClientRect().top + scrollY);
    await page.evaluate(y => scrollTo(0, y), Math.round(top - height + 100));
    await expect.poll(() => booking.evaluate(node => node.getBoundingClientRect().top)).toBeGreaterThan(height - 150);
    const point = await booking.evaluate(node => { const r = node.getBoundingClientRect(); return { x: r.left + r.width / 2, y: (r.top + innerHeight) / 2 }; });
    expect(await page.evaluate(({ x, y }) => !!document.elementFromPoint(x, y)?.closest(".booking-link-contact"), point)).toBe(true);
    await page.mouse.move(point.x, point.y);
    await expect(booking).not.toHaveAttribute("data-booking-state", "default");

    // Keyboard focus is never obscured: the band clears while a focus ring shows.
    await page.mouse.move(2, 2);
    await page.keyboard.press("Shift");
    await booking.focus();
    await expect(blur).toBeHidden();
    await booking.blur();
    await expect(blur).toBeVisible();
  });
}

test("the homepage bottom-edge blur stays under the menu and is removed for reduced motion", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-scroll-mode", "smooth");
  const blur = page.locator('[data-motion-target="viewport-blur"]');
  await page.locator(".menu-trigger").click();
  await expect(page.locator(".menu-close")).toBeFocused();
  const covered = await page.evaluate(() => document.elementFromPoint(innerWidth / 2, innerHeight - 20)?.closest(".site-menu") !== null);
  expect(covered).toBe(true);
  await page.locator(".menu-close").click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(blur).toBeHidden();
});
