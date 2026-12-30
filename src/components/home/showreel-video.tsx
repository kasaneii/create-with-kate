"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { VideoSource } from "@/components/media/video-sources";
import { PhPauseFill, PhPlayFill } from "@/components/icons/phosphor";

// Phase 7D.4B (D094, D095): the homepage showreel as a native, muted, looping inline video.
// - Nothing downloads until the frame is within a quarter viewport of the screen; only the
//   rendition for the current width is requested (1080p from 810px, 720p below). A browser that
//   explicitly reports a reduced-data preference (prefers-reduced-data or Save-Data) gets 720p at
//   every width; no network or device guesses are made.
// - It plays while visible and pauses off-screen or in a hidden tab, like the source.
// - Under prefers-reduced-motion (or when the browser refuses muted autoplay) it waits on
//   the poster with a play/pause button and follows the visitor's choice.
// - A load or decode failure, or a browser without MP4 or IntersectionObserver support, leaves the
//   poster in place.
// The GSAP expansion animates the surrounding frame only; this component adds no animation loop.

type Props = {
  sources: VideoSource[];
  /** The poster image, rendered on the server. */
  children: ReactNode;
};

type Intent = "play" | "pause" | null;

export function ShowreelVideo({ sources, children }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [unsupported, setUnsupported] = useState(false);
  const [manual, setManual] = useState(false);
  const [playing, setPlaying] = useState(false);
  const toggleRef = useRef<() => void>(() => {});

  useEffect(() => {
    const video = videoRef.current!;
    if (typeof IntersectionObserver === "undefined" || !sources.length || !video.canPlayType(sources[0]!.type)) {
      setUnsupported(true);
      return;
    }
    video.muted = true;
    video.defaultMuted = true;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const breakpoints = sources.map(source => window.matchMedia(`(min-width: ${source.minWidth}px)`));
    const reducedData = window.matchMedia("(prefers-reduced-data: reduce)");
    const saveData = () => (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    // The smallest rendition when data saving is explicitly requested; otherwise the largest the viewport allows.
    const pick = () => reducedData.matches || saveData() ? 0 : breakpoints.reduce((chosen, query, index) => query.matches ? index : chosen, 0);

    let loaded = -1;
    let near = false;
    let visible = false;
    let intent: Intent = null;
    let blocked = false;
    let broken = false;
    let upgradeTimer = 0;
    let pauseRequested = false;

    const automatic = () => !reduced.matches && !blocked;
    const wantsPlay = () => visible && !document.hidden && (intent ? intent === "play" : automatic());
    const syncManual = () => setManual(!broken && (reduced.matches || blocked));

    const load = (index: number) => {
      const resumeAt = loaded >= 0 ? video.currentTime : 0;
      loaded = index;
      video.preload = "auto";
      video.src = sources[index]!.src;
      if (resumeAt > 0) {
        video.addEventListener("loadedmetadata", () => { video.currentTime = resumeAt % (video.duration || Infinity); }, { once: true });
      }
    };

    const play = () => {
      video.play().catch((error: DOMException) => {
        // AbortError: a pause or source change interrupted the request, which is expected.
        if (error.name === "NotAllowedError") {
          blocked = true;
          syncManual();
        }
      });
    };

    const pause = () => {
      pauseRequested = true;
      video.pause();
    };

    const update = () => {
      if (broken) return;
      if (loaded < 0 && near && (intent === "play" || (intent === null && automatic()))) load(pick());
      if (loaded < 0) return;
      if (wantsPlay()) { if (video.paused) play(); }
      else if (!video.paused) pause();
    };

    toggleRef.current = () => {
      if (broken) return;
      if (loaded >= 0 && !video.paused) {
        intent = "pause";
        pause();
      } else {
        intent = "play";
        blocked = false;
        if (loaded < 0) load(pick());
        // A direct play() inside the click keeps the user gesture for browsers that require one.
        play();
      }
      update();
    };

    // Move up to the larger rendition when the viewport crosses its breakpoint (rotation, resizing),
    // unless data saving is requested. Never step down: a larger file already downloaded still renders correctly.
    const onBreakpoint = () => {
      window.clearTimeout(upgradeTimer);
      upgradeTimer = window.setTimeout(() => {
        if (loaded >= 0 && pick() > loaded) {
          const resume = !video.paused;
          load(pick());
          if (resume) play();
        }
      }, 250);
    };

    const onError = () => {
      if (!video.error) return;
      broken = true;
      setFailed(true);
      setManual(false);
      video.removeAttribute("src");
      video.load();
    };
    const onLoadedData = () => setReady(true);
    const onPlayState = (event: Event) => {
      // Some engines (Playwright's Windows WebKit) pause at the loop point instead of wrapping.
      // Only such a pause, at the very start or end of the clip, is resumed; any other pause the
      // component did not request (a browser menu, the system) is left alone.
      const atLoopPoint = video.currentTime < .1 || video.ended || video.currentTime > (video.duration || Infinity) - .1;
      if (event.type === "pause" && !pauseRequested && !video.error && atLoopPoint && wantsPlay()) play();
      if (event.type === "pause") pauseRequested = false;
      setPlaying(!video.paused);
    };
    const onReducedChange = () => { syncManual(); update(); };

    const nearObserver = new IntersectionObserver(entries => { near = entries.some(entry => entry.isIntersecting); update(); }, { rootMargin: "25% 0px 25% 0px" });
    const visibleObserver = new IntersectionObserver(entries => { visible = entries.some(entry => entry.isIntersecting); update(); });
    nearObserver.observe(video);
    visibleObserver.observe(video);

    video.addEventListener("error", onError);
    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("play", onPlayState);
    video.addEventListener("pause", onPlayState);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", onReducedChange);
    for (const query of breakpoints) query.addEventListener("change", onBreakpoint);
    syncManual();

    return () => {
      window.clearTimeout(upgradeTimer);
      nearObserver.disconnect();
      visibleObserver.disconnect();
      video.removeEventListener("error", onError);
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("play", onPlayState);
      video.removeEventListener("pause", onPlayState);
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", onReducedChange);
      for (const query of breakpoints) query.removeEventListener("change", onBreakpoint);
      toggleRef.current = () => {};
      // Stop any download in progress when the page is left.
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [sources]);

  return (
    <div className="showreel-media" data-showreel-state={unsupported ? "unsupported" : failed ? "error" : ready ? "ready" : "poster"}>
      {children}
      <video ref={videoRef} className="showreel-video" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
      {manual && (
        <button type="button" className="showreel-toggle" aria-label={playing ? "Pause showreel" : "Play showreel"} onClick={() => toggleRef.current()}>
          {playing ? <PhPauseFill /> : <PhPlayFill />}
        </button>
      )}
    </div>
  );
}
