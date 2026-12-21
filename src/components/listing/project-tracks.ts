import { gsap } from "@/lib/animation/gsap";
import { loopVisibleTrack, revealContactTitle } from "@/lib/animation/visible-track";

export function projectTracks(main: HTMLElement, media: gsap.MatchMedia, kind: "work" | "case-study", detail = false) {
  const normal = "(prefers-reduced-motion: no-preference)";
  const strip = main.querySelector<HTMLElement>(".home-contact-strip");
  if (strip) media.add(normal, () => loopVisibleTrack(strip, 40));

  // The shared homepage CTA keeps the homepage's title entrance widths.
  media.add(normal + " and (width < 810px), " + normal + " and (min-width: 1728px)", () => revealContactTitle(main));

  // Editorial related cards use the primary Work treatment from tablet up.
  if (kind !== "work" && !detail) return;
  const wide = kind === "work" ? "(min-width: 1728px)" : "(min-width: 810px)";
  media.add({ normal, wide }, ({ conditions }) => {
    if (!conditions?.normal) return;
    const tracks = main.querySelectorAll<HTMLElement>(".listing-roles-track");
    main.dataset.rolesRunning = "";
    main.toggleAttribute("data-primary-cards", !!conditions.wide);
    const stops = Array.from(tracks, track => loopVisibleTrack(track, conditions.wide ? 10 : 20));
    return () => {
      stops.forEach(stop => stop());
      // WebKit can leave an identity matrix on a paused role track after a resize.
      tracks.forEach(track => track.style.removeProperty("transform"));
      delete main.dataset.rolesRunning;
      delete main.dataset.primaryCards;
    };
  });
}
