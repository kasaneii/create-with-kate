"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { TextLink } from "@/components/ui/elements";

// Source (Desktop LG variant, >=1728px): an <audio preload="none"> at volume .5 plays the
// original 47 ms click (asset-7d-08, D091) each time a mouse enters "See all works".
// It never autoplays: browsers allow the sound only after the visitor has interacted
// with the page, exactly as on the source, and a blocked attempt is ignored.
const wide = "(width >= 1728px)";

export function SeeAllWorksLink() {
  const sound = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (sound.current) sound.current.volume = .5;
  }, []);

  function play(event: PointerEvent<HTMLAnchorElement>) {
    const audio = sound.current;
    if (!audio || event.pointerType !== "mouse" || !matchMedia(wide).matches) return;
    audio.play().catch(() => {});
  }

  return (
    <>
      <TextLink className="home-recent-all" href="/work" onPointerEnter={play}>See all works</TextLink>
      <audio ref={sound} src="/media/audio/see-all-works-hover.wav" preload="none" aria-hidden="true" />
    </>
  );
}
