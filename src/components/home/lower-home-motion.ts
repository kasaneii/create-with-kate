import { loopVisibleTrack, revealContactTitle } from "@/lib/animation/visible-track";
import { gsap, ScrollTrigger } from "@/lib/animation/gsap";
import { letterSpring, lettersSpringDuration } from "@/lib/animation/motion-curves";

// Measure stationary windows. Using the animated child's top feeds its current
// displacement back into the next refresh, particularly on reverse scroll.
function reveal(mask: HTMLElement, targets: gsap.TweenTarget, distance: number) {
  gsap.fromTo(targets, { y: distance }, {
    y: 0, ease: "none",
    scrollTrigger: {
      trigger: mask, start: "top bottom", end: "+=" + distance, scrub: 1,
    },
  });
}

function services(main: HTMLElement, noise: string) {
  const panel = main.querySelector<HTMLElement>(".home-services-panel")!;
  const intro = panel.querySelector("p")!;
  reveal(intro.parentElement!, intro, 160);
  for (const tags of panel.querySelectorAll<HTMLElement>(".home-service-tags")) {
    reveal(tags, tags.children, 40);
  }
  for (const frame of panel.querySelectorAll(".home-service-media")) {
    gsap.fromTo(frame.firstElementChild!, { scale: 1.2 }, {
      scale: 1, ease: "none",
      scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom bottom", scrub: 1 },
    });
  }

  // Keep the section and its fragment target in flow. Only the contents
  // travel behind the lower edge of Services.
  gsap.fromTo(main.querySelector(".home-technology-inner")!, { y: -570 }, {
    y: 0, ease: "none",
    scrollTrigger: { trigger: panel.parentElement!, start: "top top", end: "bottom top", scrub: 1.25 },
  });

  if (!noise) return;
  panel.style.setProperty("--service-grain", noise);
  let visible = false;
  const sync = () => panel.toggleAttribute("data-visible", visible && !document.hidden);
  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  observer.observe(panel);
  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", sync);
    panel.removeAttribute("data-visible");
    panel.style.removeProperty("--service-grain");
  };
}

function wideComposition(main: HTMLElement) {
  const ticker = main.querySelector<HTMLElement>(".home-recent-ticker")!;
  const columns = ticker.querySelector<HTMLElement>(".home-recent-ticker-columns")!;
  const [left, middle, right] = columns.children;
  ticker.dataset.scroll = "";
  gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: ticker, start: "200px bottom", end: "bottom bottom", scrub: true },
  })
    .fromTo(columns, { scale: 1.5 }, { scale: 1 }, 0)
    .fromTo([left, right], { y: 100 }, { y: -100 }, 0);
  gsap.fromTo(middle!, { y: -150 }, {
    y: 150, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true },
  });

  const stopLetters = rollTechnologyLetters(main);
  return () => {
    stopLetters();
    delete ticker.dataset.scroll;
  };
}

// The source letter component follows scroll direction, not scroll position:
// after a direction change and more than 4px of travel, scrolling down rolls
// to the settled variant and scrolling up rolls back, every time. Each visible
// letter stays real text. CSS shadows supply the passing copies.
function rollTechnologyLetters(main: HTMLElement) {
  const letters = gsap.utils.toArray<HTMLElement>(main.querySelectorAll("[data-roll]"));
  const rolled = { yPercent: (_: number, el: HTMLElement) => -100 * Number(el.dataset.roll), y: 0 };
  const settled = { yPercent: 0, y: (_: number, el: HTMLElement) => Number(el.dataset.settle ?? 0) };
  gsap.set(letters, rolled);
  // Like the source hook at mount: the current position anchors a downward run.
  let previous = scrollY, direction: "up" | "down" = "down", anchor = previous, down = false;
  const trigger = ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: self => {
      const position = self.scroll();
      if (position < 0 || position > ScrollTrigger.maxScroll(window)) return;
      const next = position < previous ? "up" : "down";
      previous = position;
      if (next !== direction) {
        direction = next;
        anchor = position;
        return;
      }
      if (Math.abs(position - anchor) < 4 || (next === "down") === down) return;
      down = next === "down";
      gsap.to(letters, { ...(down ? settled : rolled), duration: lettersSpringDuration, ease: letterSpring, overwrite: true });
    },
  });
  return () => {
    trigger.kill();
    gsap.killTweensOf(letters);
    gsap.set(letters, { clearProps: "transform" });
  };
}

function testimonials(main: HTMLElement) {
  const section = main.querySelector<HTMLElement>(".home-testimonials")!;
  const heading = section.querySelector<HTMLElement>(".home-testimonial-heading")!;
  const track = heading.querySelector<HTMLElement>(".home-review-track")!;
  section.dataset.scroll = "";
  const start = () => section.getBoundingClientRect().top + scrollY
    + parseFloat(getComputedStyle(section).paddingTop)
    + (heading.parentElement!.clientHeight - heading.offsetHeight) / 2
    + (track.parentElement!.clientHeight - track.offsetHeight) / 2 - innerHeight;
  gsap.fromTo(track, { y: 140, opacity: 0 }, {
    y: 0, opacity: 1, ease: "none",
    scrollTrigger: { trigger: section, start, end: () => start() + track.offsetHeight, scrub: 1 },
  });
  const stopHeading = loopVisibleTrack(track, 100);
  const stopStrip = loopVisibleTrack(main.querySelector<HTMLElement>(".home-contact-strip")!, 40);
  return () => {
    stopStrip();
    stopHeading();
    delete section.dataset.scroll;
  };
}

export function animateLowerHome(main: HTMLElement, media: gsap.MatchMedia, normal: string, noise: string) {
  media.add(normal, () => services(main, noise));
  media.add(normal + " and (min-width: 810px)", () => {
    for (const copy of main.querySelectorAll<HTMLElement>(".home-service-copy p")) {
      reveal(copy.parentElement!, copy, 60);
    }
  });
  media.add(normal + " and (min-width: 1728px)", () => wideComposition(main));
  media.add(normal, () => testimonials(main));
  media.add(normal + " and (width < 810px), " + normal + " and (min-width: 1728px)", () => {
    return revealContactTitle(main);
  });
}
