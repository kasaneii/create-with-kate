import { gsap } from "./gsap";

// One repeat is the measured width of the first group, including its trailing gap.
export function loopVisibleTrack(track: HTMLElement, speed: number) {
  const first = track.firstElementChild as HTMLElement;
  const viewport = track.parentElement!;
  const copies: HTMLElement[] = [];
  const tween = gsap.fromTo(track, { x: 0 }, {
    x: () => -first.getBoundingClientRect().width, ease: "none", repeat: -1, paused: true,
  });
  function size() {
    const width = first.getBoundingClientRect().width;
    if (!width) return;
    const count = Math.ceil(viewport.clientWidth / width);
    while (copies.length > count) copies.pop()!.remove();
    while (copies.length < count) {
      // Preserve one semantic heading, one set of real media slots and unique IDs.
      const copy = document.createElement(first.tagName === "UL" ? "ul" : "div");
      copy.className = first.tagName === "UL" ? "listing-roles-copy" : "home-track-copy";
      copy.inert = true;
      copy.setAttribute("aria-hidden", "true");
      if (first.tagName === "H2") copy.textContent = first.textContent;
      else for (const frame of first.children) copy.append(frame.cloneNode(true));
      copies.push(copy);
      track.append(copy);
    }
    tween.invalidate().duration(width / speed);
  }
  size();
  const resize = new ResizeObserver(size);
  resize.observe(first);
  resize.observe(viewport);
  let visible = false;
  const sync = () => { tween.paused(!visible || document.hidden); };
  const intersection = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    sync();
  });
  intersection.observe(viewport);
  document.addEventListener("visibilitychange", sync);
  return () => {
    resize.disconnect();
    intersection.disconnect();
    document.removeEventListener("visibilitychange", sync);
    copies.forEach(copy => copy.remove());
  };
}

export function revealContactTitle(main: HTMLElement) {
  const title = main.querySelector<HTMLElement>(".home-contact-title")!;
  // Observe the transformed title itself so late fragment restoration also
  // starts the entrance, even when the entire scroll range was skipped.
  const entrance = gsap.fromTo(title, { scale: .3, y: 50 }, {
    scale: 1, y: 0, duration: .8, ease: "expo.out", clearProps: "transform",
    paused: true,
  });
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      entrance.play();
    }
  });
  observer.observe(title);
  return () => observer.disconnect();
}
