"use client";

import Link from "next/link";
import { useRef } from "react";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";

export default function ScrollHarness() {
  const scope = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLOutputElement>(null);
  const release = useRef<(() => void) | null>(null);
  const scrolling = useSmoothScroll();
  useGSAP(() => {
    // The test retains this read-only probe across client route changes.
    Object.defineProperty(window, "__trackCounts", { configurable: true, value: () =>
      [".listing-roles-track", ".home-contact-strip"].map(selector =>
        gsap.globalTimeline.getChildren(true, true, false).filter(tween =>
          tween.repeat() === -1 && tween.targets().some((el: unknown) => el instanceof Element && el.matches(selector))
        ).length)
    });
    Object.defineProperty(window, "__motionCounts", { configurable: true, value: () => [
      ScrollTrigger.getAll().length,
      gsap.globalTimeline.getChildren(true, false, true).filter(t => t.vars.id === "navigation-entry").length,
      ScrollTrigger.getAll().filter(trigger => trigger.vars.id === "footer-release").length,
    ] });
    ScrollTrigger.create({
      trigger: scope.current,
      start: "top top",
      end: "+=1000",
      onUpdate: trigger => { if (progress.current) progress.current.value = trigger.progress.toFixed(3); },
    });
    return () => release.current?.();
  }, { scope });
  return <div ref={scope} style={{ minHeight: 4000 }}>
    <div style={{ position: "fixed", top: 10, left: 10 }}>
      <Link href="/work" prefetch={false}>Visit Work</Link>
      <Link href="/work/alex-carter" prefetch={false}>Alex</Link>
      <Link href="/case-study/upcountry-manpower-agency" prefetch={false}>Upcountry</Link>
      <output ref={progress} data-testid="trigger-progress">0</output>
      <button onClick={() => { release.current ??= scrolling.lock(); }}>Lock test scroll</button>
      <button onClick={() => { release.current?.(); release.current = null; }}>Release test scroll</button>
      <button onClick={() => scrolling.scrollTo(1200, { immediate: true })}>Move test scroll</button>
    </div>
    <p>Temporary development validation fixture.</p>
  </div>;
}
