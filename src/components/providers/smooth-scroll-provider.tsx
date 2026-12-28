"use client";

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { fragmentTravel } from "@/lib/animation/motion-curves";
import Lenis from "lenis";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";

import { ScrollContext, type ScrollController } from "./scroll-context";

export function SmoothScrollProvider({
  children,
  enabled = true,
}: { children: ReactNode; enabled?: boolean }) {
  const pathname = usePathname();
  const instance = useRef<Lenis | null>(null);
  const acquireLock = useRef<() => () => void>(() => () => undefined);

  const controller = useMemo<ScrollController>(() => ({
    scrollTo(target, options = {}) {
      if (instance.current) {
        instance.current.scrollTo(target, options);
      } else {
        const top = typeof target === "number"
          ? target
          : target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + (options.offset ?? 0), behavior: "instant" });
        options.onComplete?.();
      }
    },
    refresh() {
      instance.current?.resize();
      ScrollTrigger.refresh();
    },
    lock: () => acquireLock.current(),
  }), []);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const locks = new Set<symbol>();
    let previousOverflow = "";
    let lockedTop = 0;
    let disposed = false;
    let removeScrollListener: (() => void) | undefined;

    const tick = (seconds: number) => instance.current?.raf(seconds * 1000);
    const destroy = () => {
      gsap.ticker.remove(tick);
      removeScrollListener?.();
      removeScrollListener = undefined;
      instance.current?.destroy();
      instance.current = null;
    };
    const configure = () => {
      destroy();
      root.dataset.scrollMode = enabled && !reduced.matches ? "smooth" : "native";
      if (!enabled || reduced.matches) return;
      try {
        const lenis = new Lenis({
          autoRaf: false,
          lerp: 0.0775,
          wheelMultiplier: 1,
          smoothWheel: true,
          syncTouch: false,
          orientation: "vertical",
          gestureOrientation: "vertical",
          autoResize: true,
          anchors: false,
          stopInertiaOnNavigate: true,
          respectReducedMotion: true,
          allowNestedScroll: false,
          prevent: (node) => node.hasAttribute("data-native-scroll"),
        });
        instance.current = lenis;
        removeScrollListener = lenis.on("scroll", ScrollTrigger.update);
        if (locks.size) lenis.stop();
        gsap.ticker.add(tick);
      } catch (error) {
        destroy();
        root.dataset.scrollMode = "native";
        console.error("Smooth scrolling unavailable; native scrolling remains enabled.", error);
      }
    };
    // Phase 7C.1: on orientation-change resizes, Chromium's mobile rotation
    // anchor hit-tests the viewport. With the menu open that is the scrolled
    // dialog panel, so it moved the locked page underneath. Nothing else may
    // move the page while it is locked, so restore it after a resize.
    const holdLockedPosition = () => {
      if (locks.size && window.scrollY !== lockedTop) window.scrollTo({ top: lockedTop, behavior: "instant" });
    };
    acquireLock.current = () => {
      if (disposed) return () => undefined;
      const key = Symbol("scroll-lock");
      if (!locks.size) {
        previousOverflow = root.style.overflow;
        lockedTop = window.scrollY;
        root.style.overflow = "hidden";
        instance.current?.stop();
        window.addEventListener("resize", holdLockedPosition);
      }
      locks.add(key);
      return () => {
        if (disposed || !locks.delete(key) || locks.size) return;
        window.removeEventListener("resize", holdLockedPosition);
        root.style.overflow = previousOverflow;
        instance.current?.start();
      };
    };
    // Lenis' built-in anchor listener also allows the browser's immediate jump.
    // Keep native behavior for modified clicks, other routes and reduced motion.
    const followFragment = (event: MouseEvent) => {
      const engine = instance.current;
      if (!engine || locks.size || event.defaultPrevented || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self") ||
          link.origin !== location.origin || link.pathname !== location.pathname ||
          link.search !== location.search || !link.hash) return;

      // Only enhance known, literal page IDs. Leave encoded and special fragments native.
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      engine.reset();
      target.focus({ preventScroll: true });
      engine.scrollTo(target, { duration: .67, easing: fragmentTravel });
    };
    // Phase 7B: for about two seconds after a wheel gesture Lenis re-applies its
    // smoothed position every frame, which swallowed End, Space, PageDown, the
    // arrows, Tab focus scrolling and scrollbar drags. Stop only that remaining
    // glide (Lenis' documented reset) so the browser's own scroll takes over.
    const scrollKeys = new Set(["PageUp", "PageDown", "Home", "End", " ", "ArrowUp", "ArrowDown", "Tab"]);
    const editable = "input, textarea, select, [contenteditable]:not([contenteditable='false'])";
    const yieldToKeys = (event: KeyboardEvent) => {
      const engine = instance.current;
      if (!engine?.isSmooth || event.defaultPrevented || !scrollKeys.has(event.key)) return;
      const target = event.target instanceof Element ? event.target : null;
      if (event.key !== "Tab" && target?.closest(event.key === " " ? editable + ", button, summary" : editable)) return;
      engine.reset();
    };
    const yieldToScrollbar = (event: PointerEvent) => {
      const engine = instance.current;
      if (engine?.isSmooth && event.target === root && event.clientX >= root.clientWidth) engine.reset();
    };
    const synchronize = () => {
      instance.current?.resize();
      instance.current?.reset();
      ScrollTrigger.refresh();
    };
    window.addEventListener("keydown", yieldToKeys);
    window.addEventListener("pointerdown", yieldToScrollbar);
    window.addEventListener("click", followFragment);
    reduced.addEventListener("change", configure);
    window.addEventListener("pageshow", synchronize);
    window.addEventListener("popstate", synchronize);
    configure();
    return () => {
      disposed = true;
      window.removeEventListener("keydown", yieldToKeys);
      window.removeEventListener("pointerdown", yieldToScrollbar);
      window.removeEventListener("click", followFragment);
      reduced.removeEventListener("change", configure);
      window.removeEventListener("pageshow", synchronize);
      window.removeEventListener("popstate", synchronize);
      window.removeEventListener("resize", holdLockedPosition);
      if (locks.size) root.style.overflow = previousOverflow;
      locks.clear();
      acquireLock.current = () => () => undefined;
      destroy();
      delete root.dataset.scrollMode;
    };
  }, [enabled]);

  useGSAP(() => {
    // Preserve Next/browser scroll ownership. Do not reset navigation to top here.
    instance.current?.resize();
    instance.current?.reset();
    ScrollTrigger.refresh();
  }, { dependencies: [pathname], revertOnUpdate: true });

  return <ScrollContext.Provider value={controller}>{children}</ScrollContext.Provider>;
}
