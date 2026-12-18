"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import { sampled } from "@/lib/animation/motion-curves";
import { expandShowreel, revealWorkHeadings } from "./work-motion";
import { animateLowerHome } from "./lower-home-motion";
import { mountHeroField } from "./hero-field";

const logoEase = sampled([0, .408, .704, .853, .927, .964, .982, .991, .996, .998, 1]);
const subtitleEase = sampled([0, .344, .749, .949, 1.009, 1.014, 1.008, 1.002, 1]);
const coverEase = sampled([0, .249, .609, .852, .969, 1.009, 1.015, 1.01, 1.005, 1.002, 1]);
const liftEase = sampled([0, .006, .024, .054, .102, .17, .27, .42, .61, .85, 1]);
const pillDelays = [.3, .1, .1, .1, .3, .2, .3, .2, .4, .4, .4, .1, .5, .1];

function enter(hero: HTMLElement, loader: HTMLElement) {
  const headerFocused = document.activeElement?.closest(".site-header");
  if (loader.hidden || location.hash || scrollY || headerFocused || getComputedStyle(loader).visibility === "hidden") {
    loader.hidden = true;
    return;
  }
  const sequence = gsap.timeline({ id: "hero-entry", onComplete: removeListeners });
  const label = loader.querySelector(".loader-label");
  const subtitle = loader.querySelector("small");
  const words = loader.querySelectorAll("span");
  loader.dataset.ready = "";
  sequence
    .from(label, { scale: 2, opacity: .001, duration: .97, ease: logoEase }, 0)
    .from(words, { opacity: .001, filter: "blur(2px)", duration: .8, stagger: .1, ease: subtitleEase }, .125)
    .from(subtitle, { opacity: .001, scale: 1.5, duration: .8, ease: subtitleEase }, .7)
    .to(loader, { yPercent: -100, duration: .52, ease: liftEase, onComplete: () => { loader.hidden = true; } }, 2.25)
    .from(hero.querySelectorAll(".home-title, .home-statement, .home-hero-projects"), {
      y: 300, stagger: .1, duration: 1, ease: coverEase, clearProps: "transform",
    }, 2.3);

  const finish = () => {
    if (sequence.progress() < 1) sequence.progress(1);
    loader.hidden = true;
  };
  const scroll = () => { if (scrollY > 0) finish(); };
  window.addEventListener("scroll", scroll);
  window.addEventListener("focusin", finish);
  window.addEventListener("pagehide", finish);
  // Independent of decoding, hydration latency and the animation clock.
  const safety = window.setTimeout(finish, 3600);
  function removeListeners() {
    window.clearTimeout(safety);
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("focusin", finish);
    window.removeEventListener("pagehide", finish);
  }
  return removeListeners;
}

function follow(hero: HTMLElement, dot: HTMLElement) {
  const place = gsap.quickSetter(dot, "css");
  const show = gsap.fromTo(dot, { opacity: 0 }, { opacity: 1, duration: .2, ease: subtitleEase, paused: true });
  const hide = () => show.reverse();
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    place({ x: event.clientX - 9, y: event.clientY - 11 });
    show.play();
  };
  hero.addEventListener("pointermove", move);
  hero.addEventListener("pointerleave", hide);
  window.addEventListener("blur", hide);
  return () => {
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", hide);
    window.removeEventListener("blur", hide);
    gsap.set(dot, { clearProps: "transform,opacity" });
  };
}

function revealPills(intro: HTMLElement) {
  intro.querySelectorAll<HTMLElement>(".home-disciplines li").forEach((pill, index) => {
    gsap.from(pill, {
      opacity: 0, scale: .5, delay: pillDelays[index], duration: 1.3,
      ease: progress => progress === 1 ? 1 : 1 - Math.exp(-6.8 * progress),
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: pill, start: "top bottom", once: true },
    });
  });
}

function shrinkIntro(hero: HTMLElement, intro: HTMLElement) {
  // The source begins scaling when the section's lower edge enters the viewport.
  const start = () => hero.offsetHeight + intro.offsetHeight - innerHeight;
  gsap.to(intro, {
    scale: .4, ease: "none",
    scrollTrigger: {
      trigger: intro, start, end: () => start() + 2 * innerHeight,
      scrub: true, invalidateOnRefresh: true,
    },
  });
  // The whole homepage is the sticky containing block. Scale completion does not release it.
  intro.classList.add("intro-sticky");
  return () => intro.classList.remove("intro-sticky");
}

export function HomeMotion() {
  const loader = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const overlay = loader.current;
    const pointer = dot.current;
    const main = overlay?.parentElement;
    const hero = main?.querySelector<HTMLElement>(".home-hero");
    const intro = main?.querySelector<HTMLElement>(".home-intro");
    if (!main || !overlay || !pointer || !hero || !intro) return;

    const canvas = hero.querySelector("canvas")!;
    const grain = hero.querySelector<HTMLElement>(".home-grain")!;
    let disposeField: (() => void) | undefined;
    try {
      disposeField = mountHeroField(canvas, grain);
      overlay.style.setProperty("--loader-noise", grain.style.backgroundImage);
    } catch {
      // Preserve the CSS field on browsers that cannot allocate a canvas.
      canvas.hidden = true;
    }

    const media = gsap.matchMedia();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const skipLoader = () => { overlay.hidden = true; };
    if (reduced.matches || performance.getEntriesByType("navigation").some(entry =>
      (entry as PerformanceNavigationTiming).type === "back_forward"
    )) skipLoader();
    reduced.addEventListener("change", skipLoader);
    const normal = "(prefers-reduced-motion: no-preference)";
    media.add(normal, () => {
      revealPills(intro);
      return enter(hero, overlay);
    });
    media.add(normal + " and (min-width: 1728px)", () => shrinkIntro(hero, intro));
    media.add(normal, () => revealWorkHeadings(main));
    media.add(normal + " and (min-width: 1728px)", () => expandShowreel(main));
    animateLowerHome(main, media, normal, grain.style.backgroundImage);
    media.add(normal + " and (pointer: fine) and (hover: hover)", () => follow(hero, pointer));
    return () => {
      reduced.removeEventListener("change", skipLoader);
      media.revert();
      disposeField?.();
    };
  }, { scope: loader });

  return (
    <>
      <div className="home-loader" ref={loader} aria-hidden="true">
        <div className="loader-label">
          <div><span>Create</span>{" "}<span>with</span>{" "}<span>Kate</span></div>
          <small>A design developer, redefining digital</small>
        </div>
      </div>
      <div className="hero-pointer" ref={dot} aria-hidden="true" />
    </>
  );
}
