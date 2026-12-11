# Phase 4 - Homepage implementation and QA

2026-12-11 (Asia/Manila) | `migration/framer-to-nextjs`

## Summary

The homepage has all ten audited sections in order and is ready for the owner's Phase 4 checkpoint review. The deterministic section geometry meets the 1 CSS px target at all nine widths after accounting for approved narrow-screen reflow and the source Technology stack transform. Phase 4E restored the desktop artwork ticker's measured space, fixed intermediate-width Showreel clipping and addressed small-text contrast and accessibility. Full visual parity, playback and release readiness remain open. The working tree is uncommitted.

| Order | Section | Implemented and outstanding |
| ---: | --- | --- |
| 1 | Hero | Verified type and six approved local images. Settled blue canvas, grain and entrance motion remain Phase 6. |
| 2 | Introduction and service pills | Verified structure and layout. The owner-approved 320px No-Code Builder wrap remains. |
| 3 | Showreel | Verified stage, title and viewport-relative media geometry. Playback, original master and picture/music rights remain pending. |
| 4 | Work history | Roles, dates, employers and descriptions, plus wide hover/focus notes. Original note artwork and portraits await clearance. |
| 5 | Recent works | Four project entries, card links and verified media areas, plus the wide three-column artwork ticker geometry. Card posters, marks, previews and ticker images remain provisional. |
| 6 | Services | Original titles, descriptions, tags and responsive artwork frames. Illustrations and source texture remain provisional. |
| 7 | Technology stack | Ten verified destinations and responsive placements. Tool marks await clearance. Letter and section transforms remain Phase 6. |
| 8 | Testimonials | Six verified quotes and attribution. Narrow-card constraints are preserved. Portraits, badge, mark, transition artwork and motion remain provisional. |
| 9 | Contact CTA | Original labels, Cal.com destination and keyboard-accessible booking portrait state. Gradient and ticker imagery await clearance. Sticky and ticker motion remain Phase 6. |
| 10 | Footer | Shared six-tile component, measured breakpoint and overlap, plus an in-page return link. Two navigation pictograms and three social icons remain provisional. |

## Full-page comparison

Chromium captured all nine widths using the manifest's original heights, DPR 1, locale and Asia/Manila timezone. Full-page pairs keep the original Framer screenshot on the left. The preserved references show changing reveal, loading and sticky states, including a blank lower area in several desktop images. The paired section measurements use the original DOM evidence. The settled supplemental Phase 4D captures remain the desktop CTA and Footer color references.

| Width (px) | Framer page height | Local page height | Max normalized section top delta | Max deterministic section height delta |
| ---: | ---: | ---: | ---: | ---: |
| 1920 | 19671 | 19502 | 0.828 | 0.547 |
| 1440 | 20889 | 20719 | 0.359 | 0.297 |
| 1280 | 20093 | 19923 | 0.297 | 0.266 |
| 1024 | 18562 | 18391 | 0.125 | 0.219 |
| 768 | 13960 | 13789 | 0.594 | 0.516 |
| 430 | 12898 | 12728 | 0.604 | 0.563 |
| 390 | 12909 | 12739 | 0.632 | 0.578 |
| 375 | 12887 | 12717 | 0.615 | 0.578 |
| 320 | 12992 | 12877 | 0.037 | 0.047 |

Dimensions and differences are in CSS px. The original scroll extent includes approximately 170px after the measured Footer tiles. The local page ends at the Footer and preserves its 170px overlap into the Contact CTA. At 320px approved pill and quote reflow add 20.797px and 34.953px respectively. The 320px height maximum excludes those two approved reflows. Technology stack's sampled transform raises its Framer rectangle by 570px, which is accounted for in normal-flow comparisons. Raw and normalized positions are included in each `geometry.json`. Shared header dimensions, Footer tile geometry and the earlier section-level geometry checks passed. The full pairs retain differences from assets, reveal states and motion.

## Refinements and responsive QA

- **Desktop transition.** Framer's artwork `Ticker-Section` sits between Recent works and Services, enters normal flow at 1728px and has a measured height of 1421.203125px at 1728, 1920 and 2560px. It is absent through 1727px. The outer block is relative and clipped. Its three artwork columns animate within that space. At 1920px the preview placed Services 1421.297px early before the fix and 0.109px early afterward. The nine exact frame positions and dimensions were verified against the 1920px audit. The restored stage shows the original paper base with empty frames until image rights are cleared. Phase 6 should reproduce the column motion, scale, clipping and scroll ranges on these targets and calibrate the Technology stack overlap. [Animation audit](03-ANIMATION-AUDIT.md#phase-4e-desktop-ticker-and-contact-cta-evidence)
- **Showreel.** At 810px the old heading reached x=819.406px. Live Framer uses a centered 810px title box independent of the media's 20px horizontal inset. The preview now follows that layout. It also uses the measured compact and standard viewport-relative frame heights of 30% and 50%. Wide sticky-stage geometry is preserved.
- **Contrast and semantics.** Small Work history and Recent works text on the paper background improved from 3.12:1 or 3.80:1 to 4.96:1 without changing geometry. Desktop work dates now remain available to assistive technology. The Footer's return link has a focusable main target. Landmark, heading, focus, keyboard and no-script checks passed. Screen-reader use on physical devices and motion-dependent contrast remain open.
- **Contact, Hero and Footer.** The settled Contact gradient is a centered, cover-cropped PNG (asset-033) with measured absolute bounds. It can be integrated statically once cleared. The current preview shows the measured dark base pending rights. The Hero settled canvas and grain remain Phase 6. The shared Footer retains its verified dimensions, text styling and blur-backed tiles. The source's scroll-dependent transition appearance and five uncleared icons remain visible differences.

A Chromium sweep tested 38 widths from 320px to 2560px, including neighboring sizes around 810px, 1200px and 1728px. It found no remaining horizontal overflow, clipped sampled headings or overlapping Footer tile content. The cross-browser responsive checks included intermediate widths and shorter viewports. Menu tap tests ran in all three engines, and a native touch swipe ran through Chromium touch emulation. Physical touch hardware was outside this run.

## Functional, production and integrity results

| Check | Result |
| --- | --- |
| TypeScript, ESLint and production build | Passed. |
| Development functional suite | 66 passed, 3 intentional skips. Each of Chromium, Firefox and WebKit passed 22. The skipped gallery isolation case runs in production. |
| Production functional suite | 57 passed, 12 intentional skips. Each browser passed 19. The three dev-gallery checks and one temporary ScrollTrigger harness check per browser are development-only. |
| Chromium visual and component suites | 54 checks across nine homepage comparisons, four batches of earlier section checks and shared components. |
| Production isolation | Component gallery returned 404 in all three engines. No dev gallery copy in client chunks. Four route traces and 493 trace entries contained no audit, test or Git artifacts. Production browser runs observed no external asset requests or unexpected runtime or hydration errors. |
| Dependencies and Git | Installed dependency tree valid, npm audit reported zero known vulnerabilities, and Git whitespace and object integrity checks passed. All 1,250 original reference hashes and six approved Hero image hashes matched. The repository Git configuration is unchanged. Both GitHub accounts remain authenticated and ax-support remains the CLI default. Main is still `0bada3cccb1cb7594e09e17bc4bfd3dc2250909b`. |

The browser checks covered desktop/mobile menu, current route, focus trap and restoration, Escape, scroll locking, local return link, ten Technology stack destinations, the booking link and portrait state, Work history hover/focus, six static testimonials, and content without animation initialization. Services metadata is static. Unimplemented inner-page destinations were checked as links. External forms and booking were left untouched.

The provider still owns a single Lenis instance with `autoRaf: false`, one GSAP ticker callback and one ScrollTrigger scroll subscription. Regression checks exercised preference teardown/reinitialization, no duplicate wheel listener, keyboard/wheel scroll, native nested scroll, anchor navigation, touch swipes, modal locks and fixture ScrollTrigger progress. Final pins, ticker calibration and route-to-route restoration on the eventual inner pages remain to be validated.

Initial QA exposed one Firefox responsive-image cancellation during resize and a Chromium synthetic gesture that did not produce touch scrolling. The harness now distinguishes Firefox's canceled image candidate from a failed resource and exercises a touch event sequence. Initial visual runs also surfaced an eager-loading issue in the capture harness and a 10px ticker-height error. Final applicable suites were rerun with the viewport and geometry thresholds intact. The older zero-pixel-diff parity harness is reserved until missing media and motion are integrated.

## Assets and next phase

The existing [homepage asset inventory](04-ASSET-INVENTORY.md#outstanding-homepage-assets-through-phase-4c) records original identifiers, placement, rights, availability and resolution by readiness class. It includes Work history imagery, Recent works posters and marks, nine newly identified desktop ticker images, Services illustrations, Technology stack icons, Testimonials portraits and artwork, the CTA gradient and ticker, and Footer icons. It links the [15 mandatory originals and their exact per-route placements](video-inventory.json), the 13 additional playback IDs, and the separate Showreel reference sample. Owner-provided masters, rights clearance and a production delivery decision remain release gates. The six approved Hero images and booking portrait are integrated. Phase 4E added no production assets or dependencies.

Once authorized, Phase 5 should start with /work and /case-study listings to satisfy homepage navigation, then the shared project-detail template and its work and case-study variants. Continue with /contact, /resume and /playground. Apply the previously approved source-responsive fixes and obtain the unresolved detail navigation destinations before wiring their links. General Sans remains gated by the authorized kit and the resume email component. [Audited route inventory](route-inventory.md)

## Preview and evidence

[Homepage](http://127.0.0.1:3000/) | [Component gallery](http://127.0.0.1:3000/dev/components)

- Full-size preview and side-by-side comparison at `.git/phase4e/visual/<width>/homepage.png` and `homepage-comparison.png`. The matching per-width geometry is `geometry.json`.
- `.git/phase4e/nine-width-contact-sheet.png` indexes all nine pairs.
- Desktop transition before/after is `.git/phase4e/desktop-transition-before-after.png`. Framer's supplemental capture and measurement are `source-transition-works.png` and `source-transition.json` in the same directory.
- Showreel 810px before/after is `.git/phase4e/showreel-810-before-after.png`. The left side reproduces the pre-fix inset from the old stylesheet. The recorded original responsive and contrast baselines are `before-responsive.json` and `work-history-contrast-before-after.png`.
- Development, production, build and final visual logs are under `.git/phase4e/`.

Phase 4E updated `src/app/page.tsx`, `src/app/home-work.css`, `home-recent-works.tsx` and `home-work-history.tsx` under `src/components/home/`. Test changes are under `tests/e2e/`, `tests/visual/`, `tests/helpers/browser.ts` and `playwright.visual.config.ts`. Project decisions, progress, the roadmap, and the existing animation and asset inventories were updated. The earlier Phase 4A-4D work remains in the same working tree. The owner approved the Phase 4 structure and checkpoint under D055. See [Phase 4 closure](PHASE-4-CLOSURE.md). Phase 5 awaits explicit authorization.
