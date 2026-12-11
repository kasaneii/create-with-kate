"use client";

import { useRef } from "react";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { ScrollTrigger, useGSAP } from "@/lib/animation/gsap";

export default function ScrollHarness() {
  const scope = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLOutputElement>(null);
  const release = useRef<(() => void) | null>(null);
  const scrolling = useSmoothScroll();
  useGSAP(() => {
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
      <output ref={progress} data-testid="trigger-progress">0</output>
      <button onClick={() => { release.current ??= scrolling.lock(); }}>Lock test scroll</button>
      <button onClick={() => { release.current?.(); release.current = null; }}>Release test scroll</button>
      <button onClick={() => scrolling.scrollTo(1200, { immediate: true })}>Move test scroll</button>
    </div>
    <p>Temporary development validation fixture.</p>
  </div>;
}
