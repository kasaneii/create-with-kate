"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import { sampled } from "@/lib/animation/motion-curves";

const fade = sampled([0, .041, .153, .3, .446, .576, .685, .772, .84, .89, .927, .954, .971, .984, .991, .996, 1]);
const groups = [
  ".resume-navigation", ".resume-intro .resume-inner", ".resume-heading",
  ".resume-about-copy", ".resume-work-card", ".resume-timeline-entry", ".resume-stack",
].join(", ");

export function ResumeSurface({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const root = ref.current!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Only start a fade when the group intersects. Offscreen and skipped content
      // stays readable, even if observation fails or the user jumps to a hash.
      const reveals = new Map<Element, gsap.core.Tween>();
      const observer = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          reveals.get(target)?.play();
        }
      });
      for (const group of root.querySelectorAll<HTMLElement>(groups)) {
        if (group.matches(":focus-within") || group.closest(":target")) continue;
        reveals.set(group, gsap.fromTo(group, { opacity: 0 }, {
          opacity: 1, duration: 1.07, ease: fade, paused: true, immediateRender: false, clearProps: "opacity",
        }));
        observer.observe(group);
      }
      const showFocused = (event: FocusEvent) => {
        if (!(event.target instanceof Element)) return;
        for (const [group, tween] of reveals) {
          if (group.contains(event.target) || event.target.contains(group)) {
            observer.unobserve(group);
            tween.progress(1);
          }
        }
      };
      root.addEventListener("focusin", showFocused);
      return () => {
        observer.disconnect();
        root.removeEventListener("focusin", showFocused);
        reveals.clear();
      };
    });
    return () => media.revert();
  }, { scope: ref });
  return <div ref={ref} className="resume-page">{children}</div>;
}
