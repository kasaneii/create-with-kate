import { gsap } from "@/lib/animation/gsap";
import { menuFade } from "@/lib/animation/motion-curves";

export type Point = { x: number; y: number };
const limit = (value: number, maximum: number) => Math.max(-maximum, Math.min(maximum, value));
const wheelDistance = (pixels: number) => limit(pixels, 120) * .4;

// The original closes 18% of the remaining distance per rendered frame.
// Use the shared GSAP clock and a 60Hz reference so high refresh rates do not accelerate it.
export function attachField(field: HTMLElement, updateWindow: (offset: Point) => void) {
  const tiles = field.querySelector<HTMLElement>(".playground-tiles")!;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const position = { x: 0, y: 0 };
  const target = { ...position };
  let drag: (Point & { id: number; time: number; vx: number; vy: number }) | null = null;
  let blur = 0;
  let peakBlur = 0;

  if (!preference.matches) gsap.set(field, { opacity: .001, scale: 1.25 });
  const entrance = gsap.to(field, {
    opacity: 1, scale: 1, delay: .4, duration: .8, ease: menuFade,
    paused: true, immediateRender: false, clearProps: "opacity,transform",
  });
  if (!preference.matches) entrance.play();
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !entry.target.isConnected) continue;
      reveal.unobserve(entry.target);
      if (!preference.matches) entry.target.classList.add("is-revealing");
    }
  }, { root: field });
  const observe = (tile: Element) => reveal.observe(tile);
  Array.from(tiles.children).forEach(observe);
  const changes = new MutationObserver(records => {
    for (const change of records) {
      change.removedNodes.forEach(tile => { if (tile instanceof Element) reveal.unobserve(tile); });
      change.addedNodes.forEach(tile => { if (tile instanceof Element) observe(tile); });
    }
  });
  changes.observe(tiles, { childList: true });

  function paint() {
    tiles.style.setProperty("--field-x", position.x + "px");
    tiles.style.setProperty("--field-y", position.y + "px");
    tiles.style.filter = blur > .05 ? "blur(" + blur.toFixed(2) + "px)" : "";
    updateWindow(position);
  }

  const start = { ...position };
  const clock = { elapsed: 0 };
  const motion = gsap.to(clock, {
    elapsed: 1, duration: 1, ease: "none", paused: true,
    onUpdate() {
      const remaining = Math.pow(.82, clock.elapsed * 60);
      const dx = (target.x - start.x) * remaining;
      const dy = (target.y - start.y) * remaining;
      if (Math.hypot(dx, dy) < .1 || clock.elapsed >= 1) {
        settle();
        return;
      }
      position.x = target.x - dx;
      position.y = target.y - dy;
      blur = peakBlur * remaining;
      paint();
    },
  });
  function settle() {
    motion.pause();
    Object.assign(position, target);
    blur = 0;
    paint();
  }
  function pan(dx: number, dy: number, intensity: number, direct = false) {
    entrance.progress(1).pause();
    target.x += dx;
    target.y += dy;
    if (preference.matches || direct) return settle();
    peakBlur = Math.min(6, Math.max(blur, intensity));
    Object.assign(start, position);
    motion.restart();
  }
  function stop() {
    const id = drag?.id;
    drag = null;
    field.dataset.panning = "false";
    if (id !== undefined && field.hasPointerCapture(id)) field.releasePointerCapture(id);
    motion.pause();
    Object.assign(target, position);
    blur = 0;
    tiles.style.filter = "";
  }
  function down(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0 || drag) return;
    stop();
    entrance.progress(1).pause();
    field.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, vx: 0, vy: 0 };
    field.dataset.panning = "true";
  }
  function move(event: PointerEvent) {
    if (event.pointerId !== drag?.id) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    const dt = Math.max(8, event.timeStamp - drag.time);
    drag = { id: drag.id, x: event.clientX, y: event.clientY, time: event.timeStamp, vx: dx / dt, vy: dy / dt };
    // Slow drags have no visible filter. Fit a ramp above ~.3 CSS px/ms.
    pan(dx, dy, (Math.hypot(dx, dy) / dt - .3) * 30);
  }
  function up(event: PointerEvent) {
    if (event.pointerId !== drag?.id) return;
    const { vx, vy, id } = drag;
    drag = null;
    field.dataset.panning = "false";
    if (field.hasPointerCapture(id)) field.releasePointerCapture(id);
    if (!preference.matches) pan(limit(vx * 350, 420), limit(vy * 350, 420), blur);
  }
  function cancel(event: PointerEvent) {
    if (event.pointerId === drag?.id) stop();
  }
  function wheel(event: WheelEvent) {
    if (event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const pixels = (delta: number, size: number) => event.deltaMode === WheelEvent.DOM_DELTA_PAGE
      ? delta * size : event.deltaMode === WheelEvent.DOM_DELTA_LINE ? delta * 16 : delta;
    const dx = -wheelDistance(pixels(event.deltaX, field.clientWidth));
    const dy = -wheelDistance(pixels(event.deltaY, field.clientHeight));
    pan(dx, dy, Math.hypot(dx, dy) / 8);
  }
  function key(event: KeyboardEvent) {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const pitch = parseFloat(getComputedStyle(field).getPropertyValue("--playground-tile-size")) + 64;
    const dx = event.key === "ArrowLeft" ? pitch : event.key === "ArrowRight" ? -pitch : 0;
    const dy = event.key === "ArrowUp" ? pitch : event.key === "ArrowDown" ? -pitch : 0;
    if (!dx && !dy) return;
    event.preventDefault();
    stop();
    pan(dx, dy, 0, true);
  }
  function interrupt() {
    stop();
    entrance.progress(1).pause();
    tiles.querySelectorAll(".is-revealing").forEach(tile => tile.classList.remove("is-revealing"));
  }
  const controller = new AbortController();
  const { signal } = controller;
  field.addEventListener("pointerdown", down, { signal });
  field.addEventListener("pointermove", move, { signal });
  field.addEventListener("pointerup", up, { signal });
  field.addEventListener("pointercancel", cancel, { signal });
  field.addEventListener("lostpointercapture", cancel, { signal });
  field.addEventListener("wheel", wheel, { signal, passive: false });
  field.addEventListener("keydown", key, { signal });
  // WebKit starts a text selection when a captured mouse drag leaves the field
  // (the source then selects header text). Block selection only while dragging.
  document.addEventListener("selectstart", event => { if (drag) event.preventDefault(); }, { signal });
  window.addEventListener("blur", interrupt, { signal });
  window.addEventListener("pagehide", interrupt, { signal });
  document.addEventListener("visibilitychange", interrupt, { signal });
  preference.addEventListener("change", interrupt, { signal });
  return () => {
    controller.abort();
    changes.disconnect();
    reveal.disconnect();
    stop();
  };
}
