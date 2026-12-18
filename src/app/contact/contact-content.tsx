"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import { loopVisibleTrack } from "@/lib/animation/visible-track";

export function ContactContent({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const image = main.current!.querySelector<HTMLElement>(".contact-preview-layer")!;
      const strip = main.current!.querySelector<HTMLElement>(".home-contact-strip")!;
      gsap.fromTo(image, { y: 0 }, {
        y: () => -(document.documentElement.scrollHeight - innerHeight) / 10,
        ease: "none",
        scrollTrigger: {
          id: "contact-preview", start: 0, end: "max", scrub: true, invalidateOnRefresh: true,
        },
      });
      return loopVisibleTrack(strip, 40);
    });
    return () => media.revert();
  }, { scope: main });
  return <main ref={main} id="main-content" tabIndex={-1}>{children}</main>;
}
