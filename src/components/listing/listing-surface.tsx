"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import { projectTracks } from "./project-tracks";

export function ListingSurface({ kind, children }: {
  kind: "work" | "case-study";
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const main = root.current!;
    const media = gsap.matchMedia();
    projectTracks(main, media, kind);
    return () => media.revert();
  }, { scope: root, dependencies: [kind], revertOnUpdate: true });

  return (
    <main ref={root} id="main-content" className={`listing-page listing-page-${kind}`} tabIndex={-1}>
      {children}
    </main>
  );
}
