"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import { pointerFade, pointerFadeDuration } from "@/lib/animation/motion-curves";

/**
 * Source pointer dot (Phase 7B, A09). The original homepage draws a 16px
 * #7c7c7c circle at the mouse position minus (9, 11) across the whole page,
 * above the header, bottom blur, loader and open menu. It has no hover
 * variants, keeps the native cursor and is absent on touch devices.
 *
 * Positions are written directly on pointer events: no React state and no
 * animation loop of its own. GSAP only runs the short fade. Mouse input
 * only, so touch and pen on hybrid devices hide the dot instead of moving it.
 * Reduced motion keeps the native cursor alone (approved Phase 6B behavior).
 */
const enabledQuery = "(prefers-reduced-motion: no-preference) and (any-hover: hover) and (any-pointer: fine)";

function trackPointer(dot: HTMLElement) {
  const place = gsap.quickSetter(dot, "css");
  let visible = false;
  const fade = (opacity: 0 | 1) => {
    if (visible === !!opacity) return;
    visible = !!opacity;
    gsap.to(dot, { opacity, duration: pointerFadeDuration, ease: pointerFade, overwrite: true });
  };
  const hide = () => fade(0);
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return hide();
    place({ x: event.clientX - 9, y: event.clientY - 11 });
    fade(1);
  };
  // A null related target means the pointer left the document or entered an iframe.
  const leave = (event: PointerEvent) => { if (!event.relatedTarget) hide(); };
  const visibility = () => { if (document.hidden) hide(); };

  // The top layer keeps the dot above the modal menu, as in the source.
  // Without popover support it stays a fixed element above the page layers.
  const raise = () => {
    if (!dot.isConnected || typeof dot.showPopover !== "function") return;
    if (dot.matches(":popover-open")) dot.hidePopover();
    dot.showPopover();
  };
  raise();
  const dialogs = new MutationObserver(records => {
    if (records.some(record => record.target instanceof HTMLDialogElement && record.target.open)) raise();
  });
  dialogs.observe(document.body, { subtree: true, attributeFilter: ["open"] });

  const passive = { passive: true };
  window.addEventListener("pointermove", move, passive);
  window.addEventListener("pointerdown", move, passive);
  document.addEventListener("pointerout", leave, passive);
  window.addEventListener("blur", hide);
  document.addEventListener("visibilitychange", visibility);
  return () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerdown", move);
    document.removeEventListener("pointerout", leave);
    window.removeEventListener("blur", hide);
    document.removeEventListener("visibilitychange", visibility);
    dialogs.disconnect();
    if (dot.matches(":popover-open")) dot.hidePopover();
    gsap.killTweensOf(dot);
    gsap.set(dot, { clearProps: "transform,opacity" });
  };
}

export function PointerDot() {
  const dot = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const node = dot.current;
    if (!node) return;
    const media = gsap.matchMedia();
    media.add(enabledQuery, () => trackPointer(node));
    return () => media.revert();
  });
  return <div className="pointer-dot" ref={dot} popover="manual" aria-hidden="true" />;
}
