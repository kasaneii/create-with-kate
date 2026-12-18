"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";

export function FooterSurface({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const footer = ref.current!;
    const main = footer.previousElementSibling;
    const contact = main?.querySelector(".home-contact");
    const strip = main?.querySelector(".home-contact-ticker");
    const trigger = contact ?? strip;
    if (!trigger || main?.matches(".project-detail-case, .listing-page-case-study")) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // CSS owns flow from first paint. Only the overlap is animated.
      gsap.fromTo(footer, { y: -170 }, {
        y: 0, ease: "none",
        scrollTrigger: {
          id: "footer-release", trigger, scrub: 1,
          start: "top center", end: "clamp(bottom center)",
        },
      });
    });
    return () => media.revert();
  }, { scope: ref });

  return <footer ref={ref} className="site-footer" aria-label="Site footer">{children}</footer>;
}
