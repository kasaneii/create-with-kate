"use client";

import { useRef } from "react";
import { gsap, useGSAP, type ScrollTrigger } from "@/lib/animation/gsap";
import { sampled } from "@/lib/animation/motion-curves";
import { projectTracks } from "@/components/listing/project-tracks";

// Preserve the real text node and its line breaks. Position only temporary,
// decorative glyphs over the browser's shaped and wrapped title.
function enterTitle(title: HTMLElement) {
  const text = title.firstChild;
  if (!(text instanceof Text) || !text.length || scrollY > title.offsetTop + title.offsetHeight) return;
  const bounds = title.getBoundingClientRect();
  const line = parseFloat(getComputedStyle(title).lineHeight);
  const range = document.createRange();
  const letters: HTMLElement[] = [];
  for (let i = 0; i < text.length; i++) {
    if (!text.data[i]?.trim()) continue;
    range.setStart(text, i);
    range.setEnd(text, i + 1);
    const box = range.getBoundingClientRect();
    const letter = document.createElement("span");
    letter.setAttribute("aria-hidden", "true");
    letter.dataset.glyph = text.data.charAt(i);
    letter.style.left = box.left - bounds.left + "px";
    letter.style.top = Math.round((box.top - bounds.top) / line) * line + "px";
    letters.push(letter);
  }

  function settle() {
    window.clearTimeout(safety);
    window.removeEventListener("resize", settle);
    window.removeEventListener("pagehide", settle);
    document.fonts.removeEventListener("loadingdone", settle);
    for (const letter of letters) letter.remove();
  }
  const tween = gsap.fromTo(letters, { scale: 2, opacity: .001, filter: "blur(10px)" }, {
    scale: 1, opacity: 1, filter: "blur(0px)", duration: .5, stagger: .05,
    ease: sampled([0, .16, .46, .69, .85, .93, .97, .99, .997, .999, 1]),
    onComplete: settle,
  });
  const safety = window.setTimeout(settle, 1000 + letters.length * 50);
  title.append(...letters);
  window.addEventListener("resize", settle);
  window.addEventListener("pagehide", settle);
  document.fonts.addEventListener("loadingdone", settle);
  return () => {
    tween.kill();
    settle();
  };
}

// A resize can interrupt a scrub at an endpoint before the next scroll event.
function syncAfterResize(trigger: ScrollTrigger) {
  trigger.animation?.progress(trigger.progress);
}

function animateDetail(main: HTMLElement, work: boolean) {
  const stage = main.querySelector<HTMLElement>(".detail-work-shell,.detail-case-stage")!;
  const body = main.querySelector<HTMLElement>(".detail-work-container,.detail-case-body")!;
  const related = main.querySelector<HTMLElement>(".detail-related")!;
  for (const layer of body.querySelectorAll<HTMLElement>(".detail-media:not(.detail-media-video) .detail-media-layer")) {
    gsap.fromTo(layer, { scale: 1.2 }, {
      scale: 1, ease: "none",
      scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom bottom", scrub: 1, onRefresh: syncAfterResize },
    });
  }
  // The stationary stage supplies both boundaries. Work includes a blank
  // header spacer. The editorial template keeps its entire hero outside.
  gsap.fromTo(related, { y: work ? -570 : -870 }, {
    y: 0, ease: "none",
    scrollTrigger: {
      id: "project-related", trigger: stage, scrub: 1.2,
      start: () => (parseFloat(getComputedStyle(stage).paddingTop) || 0) + "px top",
      end: "bottom top",
      onRefresh: syncAfterResize,
    },
  });
  gsap.fromTo(body, { scale: 1 }, {
    scale: .9, ease: "none",
    scrollTrigger: {
      id: "project-recede", trigger: stage, start: "bottom bottom",
      end: () => "+=" + related.offsetHeight, scrub: .8, onRefresh: syncAfterResize,
    },
  });
}

// WebKit can restore a project, then follow #hero again during a history
// traversal. Remember only the current entry on a same-tab project departure.
function preserveProjectReturn(main: HTMLElement, traversal: boolean) {
  const related = main.querySelector<HTMLElement>(".detail-related")!;
  const remember = (event: MouseEvent) => {
    if (location.hash !== "#hero" || !scrollY || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    if (!link || link.target || link.origin !== location.origin) return;
    history.replaceState({ ...history.state, projectReturn: {
      path: location.pathname, width: innerWidth, top: scrollY,
    } }, "");
  };
  related.addEventListener("click", remember);
  const saved = history.state?.projectReturn;
  const controller = new AbortController();
  const cancel = () => controller.abort();
  if (traversal && location.hash === "#hero" && saved?.path === location.pathname &&
      saved.width === innerWidth && Number.isFinite(saved.top) && saved.top > 0) {
    const { signal } = controller;
    for (const type of ["pointerdown", "keydown", "wheel", "touchstart"]) {
      window.addEventListener(type, cancel, { signal, passive: true });
    }
    const check = () => {
      void document.fonts.ready.then(() => {
        if (signal.aborted) return;
        // Let the native pageshow and fragment scroll finish first.
        const timer = window.setTimeout(() => {
          if (scrollY === 0 && location.hash === "#hero") scrollTo(0, saved.top);
          cancel();
        }, 100);
        signal.addEventListener("abort", () => clearTimeout(timer));
      });
    };
    if (document.readyState === "complete") check();
    else window.addEventListener("pageshow", check, { once: true, signal });
  }
  return () => {
    cancel();
    related.removeEventListener("click", remember);
  };
}

export function DetailMotion({ work }: { work: boolean }) {
  const marker = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const main = marker.current!.parentElement!;
    const media = gsap.matchMedia();
    const normal = "(prefers-reduced-motion: no-preference)";
    media.add(normal, context => {
      // A visitor can already be pressing a server-rendered link when motion
      // initializes. Keep its hit area still through release or cancellation.
      if (!main.querySelector(".detail-related a:active")) return animateDetail(main, work);
      const pending = new AbortController();
      const resume = () => {
        pending.abort();
        context.add(() => animateDetail(main, work));
      };
      for (const type of ["pointerup", "pointercancel", "keyup", "blur"]) {
        window.addEventListener(type, resume, { capture: true, signal: pending.signal });
      }
      return () => pending.abort();
    });
    projectTracks(main, media, work ? "work" : "case-study", true);

    // Do not replay over a restored page or when motion is re-enabled.
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const stopReturn = preserveProjectReturn(main, navigation?.type === "back_forward");
    if (navigation?.type !== "back_forward" && matchMedia(normal).matches) {
      let started = false;
      media.add(normal, context => {
        if (started) return;
        started = true;
        let active = true;
        void document.fonts.ready.then(() => {
          if (active) context.add(() => enterTitle(main.querySelector<HTMLElement>("#project-title")!));
        });
        return () => { active = false; };
      });
    }
    return () => {
      stopReturn();
      media.revert();
    };
  }, { scope: marker, dependencies: [work], revertOnUpdate: true });

  return <span ref={marker} hidden />;
}
