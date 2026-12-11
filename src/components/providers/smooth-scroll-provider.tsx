"use client";

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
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
          lerp: 0.1,
          wheelMultiplier: 1,
          smoothWheel: true,
          syncTouch: false,
          orientation: "vertical",
          gestureOrientation: "vertical",
          autoResize: true,
          anchors: true,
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
    acquireLock.current = () => {
      if (disposed) return () => undefined;
      const key = Symbol("scroll-lock");
      if (!locks.size) {
        previousOverflow = root.style.overflow;
        root.style.overflow = "hidden";
        instance.current?.stop();
      }
      locks.add(key);
      return () => {
        if (disposed || !locks.delete(key) || locks.size) return;
        root.style.overflow = previousOverflow;
        instance.current?.start();
      };
    };
    const synchronize = () => {
      instance.current?.resize();
      instance.current?.reset();
      ScrollTrigger.refresh();
    };
    reduced.addEventListener("change", configure);
    window.addEventListener("pageshow", synchronize);
    window.addEventListener("popstate", synchronize);
    configure();
    return () => {
      disposed = true;
      reduced.removeEventListener("change", configure);
      window.removeEventListener("pageshow", synchronize);
      window.removeEventListener("popstate", synchronize);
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
