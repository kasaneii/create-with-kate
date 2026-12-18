import { gsap } from "@/lib/animation/gsap";

// Fit the scroll window to the untransformed title box. Measuring the moving
// glyphs instead makes the trigger depend on the previous scroll direction.
export function revealWorkHeadings(main: HTMLElement) {
  const lift = 170;
  for (const box of main.querySelectorAll<HTMLElement>(".home-title-window")) {
    const title = box.querySelector("h2")!;
    const start = () => (box.getBoundingClientRect().top + scrollY - innerHeight + lift) / 2;
    const travel = () => box.clientHeight * (innerWidth >= 1728 ? .32 : innerWidth >= 810 ? .28 : .2);
    gsap.fromTo(title, { y: lift }, {
      y: 0,
      ease: progress => progress * (.6 + .4 * progress),
      scrollTrigger: {
        trigger: box, start, end: () => start() + travel(),
        scrub: 1, invalidateOnRefresh: true,
      },
    });
  }
}

export function expandShowreel(main: HTMLElement) {
  const reel = main.querySelector<HTMLElement>(".home-showreel")!;
  const frame = reel.querySelector<HTMLElement>(".home-showreel-frame")!;
  const title = reel.querySelector<HTMLElement>(".home-showreel-title")!;
  // The stage is already sticky. Its existing 200svh track supplies all travel.
  const range = { trigger: reel, start: "top bottom", end: "bottom bottom" };
  frame.classList.add("reel-expanding");
  gsap.fromTo(frame, { scale: .1 }, {
    scale: 1, ease: "none", scrollTrigger: { ...range, scrub: 1.8 },
  });
  gsap.to(title, {
    scale: .7, ease: "none", scrollTrigger: { ...range, scrub: 1 },
  });
  return () => frame.classList.remove("reel-expanding");
}
