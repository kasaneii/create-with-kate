# Phase 6C — Showreel, Work History and Recent Works

13 December 2026 · D071 · Approved under D072. Continues the uncommitted Phase 6 work on `migration/framer-to-nextjs` at 22542a9. [Motion map](PHASE-6A-REPORT.md) · [Approved sticky release and performance limits](PHASE-6B-REFINEMENT.md)

## Motion and source evidence

Playwright Chromium inspected the [Framer homepage](https://katepearzel.framer.website/) alongside the retained Phase 1 and 4B evidence. Captured source and local states at 1920, 1728 and 1440 × 1000 plus 768 and 390 × 900, DPR 1. Blocked video and Mux requests during live inspection. Values below distinguish observed states from local timing fits.

**A04 · Showreel.** From 1728px the existing 200svh section supplies the travel. The stage sticks at top 0 for the second viewport of travel. A 234px paper gradient above the stage softens the Introduction boundary. The title scales 1 → .7 and the centered, clipped media frame scales .1 → 1 with a 32px unscaled radius. The source video uses contain, muted, inline, looping presentation with no exposed native controls. No independent play button or pointer animation was established. The provisional frame remains noninteractive.

At 1920px the track starts at Y 1782.45. At rest the 188 × 100 frame expands to 1880 × 1000. Both scales follow the interval from the track entering the viewport until its bottom meets the viewport bottom. The stage then scrolls out into Work History. CSS owns sticky positioning. GSAP uses reversible linear progress with fitted 1s title and 1.8s frame smoothing. No pin, spacer or added scroll distance.

| 1920px sample · scroll Y | Source title / frame scale | Local title / frame scale |
| --- | --- | --- |
| 732 · initial | 1 / .100 | 1 / .100 |
| 1782 · near sticky start | .855 / .512 | .853 / .523 |
| 2282 · expanding | .780 / .737 | .778 / .750 |
| 2782 · near sticky end | .706 / .959 | .703 / .973 |
| 3532 · leaving | .700 / 1 | .700 / 1 |
| 1482 · rapid reverse | .855 / .652 | .874 / .575 |

Samples follow stepped jumps with about 250ms between reads, including browser scheduling variance. The largest visible timing difference is the faster local reversal. At Y 1782 the local scales settle to .85 / .55. No expansion was observed at 1440, 768 or 390. Frames there retain 50svh or 30svh below 810px. The phone source declares sticky inside an equal-height section with no effective extra travel. Local normal flow reproduces that movement.

**Work History and Recent Works headings.** Each title rises from +170px to 0, reversing on upward scroll behind a stationary clipped mask fading from 55% to 100%. Text stays in a single semantic heading. The measured transparent-to-black text gradient also applies to Showreel. High-contrast, reduced-motion and script-free modes retain the solid title treatment. Review the source's pale gradient for readability in final accessibility QA.

The source starts the animated title well before it is in view. A stable fit uses half the difference between the initial translated title top and the viewport height. The travel window uses .32, .28 or .20 of heading height across wide, intermediate and compact layouts. Easing and one-second scrub are fitted. Work History samples at 1920, 1440 and 390 had maximum intermediate offset errors of 3.93, 4.20 and 11.61px respectively. The 390px transition spans only about 13px of scroll. At rest both headings reach 0. These transient differences remain for 6G. No independent stagger or transform was verified for labels, dividers, rows, project details or metadata.

**Work History interaction.** Wide mouse hover changes the active row to 5% ink, darkens its text and fades the note without moving the row. The note reached .924 opacity near 385ms and .994 near 717ms, then faded back out. Local CSS fits .9s and supports keyboard focus. At 1920 the first note's x was 1449.25px on both sites, 403px wide, 54px above the row, with a 305 × 184.98 image slot. Compact rows keep the original two columns without this note.

**A05 · Recent Works.** On fine hover and keyboard focus, the clipped poster layer scales 1.1 → 1 and the centered preview grows from 60% to 70% while fading in. Fitted CSS uses .95s and 1.4s respectively. Near 980ms the first preview layer measured .983 source / .980 local alpha. After leaving, .018 / .020. The unfilled layers demonstrate geometry only. Project navigation and the development label remain independent. Emulated touch did not activate the effect. Wide Live Site and View Project text moves 16px and 8px respectively, and See all works reveals a 2px underline. The original arrow artwork and rotation remain pending clearance.

## Media gate · A16

No production media was added. See the [asset register](04-ASSET-INVENTORY.md) and [video inventory](video-inventory.json) for provenance. These identifiers describe intended uses.

| Placement | Required original | Available now and follow-up |
| --- | --- | --- |
| Showreel | video-direct-01, 1920 × 1080 | 31.58s reference copy only. Frame motion works. Confirm master, footage, soundtrack rights and delivery before playback, controls and visibility testing. |
| Work History | backgrounds 058, 059, 060, 061, 061 and portraits 029, 032, 031, 028, 026 | Retained, rights pending. Text and note motion work. Clear and place both layers per role. |
| Sevendollarsites | poster 004, mark 005, video-original-03 | Card and empty preview transitions implemented. Clear artwork and obtain original clip. |
| Alex Carter | poster 006, mark 007, video-original-04 | Same gate. Existing 006 approval is Hero-only. |
| The Builder Brand | poster 008, mark 009, video-original-02 | Same gate. |
| LumenVoice | poster 010, mark 011, video-original-01 | Same gate. |

All four previews require master mapping, permissions, approved hosting and real start/stop, loading, muted playback, touch, reduced motion and failure checks. All **15 original videos** remain mandatory. Other artwork, Playground, CV, General Sans and external link requirements stand. No substitute or permanent source-host dependency.

## Validation

- TypeScript and ESLint passed. **27 distinct development checks passed** across Chromium, Firefox and WebKit. The first run passed all 15 focused regressions and seven of 12 new checks. The harness needed to wait for the route probe and Firefox reported .10000000149 scale and 269.999992px height. After handling floating-point precision and fixture readiness, all 12 new checks passed on rerun. Existing geometry thresholds are unchanged.
- Tested expansion, reverse, note hover/focus, project hover, touch navigation, keyboard activation, back/forward, breakpoint changes, reduced motion, Hero paint cleanup, Introduction anchors and release, menu navigation and fallback slots. Trigger counts at the top changed 19 → 16 → 19 across wide/intermediate/wide, zero on reduction and departure, 19 on return. No unexpected browser or hydration errors in passing cases. The original single ticker and Lenis .0775 remain intact.
- **9/9 Chromium comparisons passed** at 1920, 1440, 1280, 1024, 768, 430, 390, 375 and 320px. Maximum absolute differences for settled sections and measured children were Showreel 0, Work History .172 and Recent Works .219 CSS px, allowing the approved 20.797px reflow at 320. Reduced motion isolates resting geometry from live transforms.
- The Introduction releases at Y 18225.58 vs 18224.75 at 1920 and 17849.16 vs 17848.45 at 1728. The 1421.203px artwork block remains static. Forward/reverse boundary probes through the following section covered all nine widths plus 1728 in Chromium and 1920/768/390 in Firefox and WebKit. Adjacent edge gaps stayed below .001px. No new overflow or document jumps observed. Script-free #works exposed four project links in all engines. Touch coverage was emulated.
- SHA-256 matched 1,250 unique originals and six Hero images. No dependencies, assets or tracked capture files added.

## Review material

Open `.git/phase6c/comparison.html` for 64 images, hover and scroll measurements. Adjacent `tree-*`, `fine-*`, `exact-*`, `fit-*`, `source-*`, `local-*`, `variant.json`, `hover.json`, `color.json`, `boundaries-*`, `geometry/<width>/`, `functional.json` (initial), `work-final.json` and `visual.json` contain excluded evidence.

**Changed in 6C** — `src/app/home-work.css`, `src/components/home/{home-motion.tsx,work-motion.ts,home-section-heading.tsx,home-showreel.tsx,home-work-history.tsx,home-recent-works.tsx}`, `tests/e2e/{home-phase-4b,phase-6c-work}.spec.ts`, `tests/visual/home-phase-4b.spec.ts`, README, animation guidelines, decision log, progress, roadmap, 6B and 6B.1 approval status and this report.

[Home](http://127.0.0.1:3000/) · [Introduction](http://127.0.0.1:3000/#intro) · [Showreel](http://127.0.0.1:3000/#showreel) · [Recent Works](http://127.0.0.1:3000/#works) · [Work](http://127.0.0.1:3000/work) · [Case Studies](http://127.0.0.1:3000/case-study) · [Contact](http://127.0.0.1:3000/contact) · [Resume](http://127.0.0.1:3000/resume) · [Playground](http://127.0.0.1:3000/playground) · [Components](http://127.0.0.1:3000/dev/components) · [Phase 5 production baseline](http://127.0.0.1:3101/). Work History has no audited section ID.

**Review gate.** D072 authorizes [6D](PHASE-6D-REPORT.md) to measure the artwork ticker and Services transition, Technology Stack, Testimonials, Contact CTA and Footer in 6D. Defer fitted timing, dark grain, wave phase and the 3.59px menu difference at 1024px to 6G. Carry the ~32ms frame intervals at 2560px and physical-device profiling to Phase 8. No Git checkpoint or deployment.
