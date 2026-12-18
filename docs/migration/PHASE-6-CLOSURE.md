# Phase 6 closure — Portfolio motion system

15 December 2026 · **Approved and closed under D077.** The owner accepted [Phase 6G](PHASE-6G-REPORT.md) without another refinement batch and authorized one normal checkpoint on `migration/framer-to-nextjs`. Phase 7 is ready for separate approval. Exact visual parity, playback and release readiness remain open.

## Delivery by batch and family

| Approved batch | Implementation and remaining limits |
| --- | --- |
| [6A](PHASE-6A-REPORT.md) | A01 single Lenis and GSAP scroll clock, A02 header entry, A06 menu, A07 navigation and history, A13 label transitions, A15 anchors. Route-specific header behavior and reduced motion preserved. |
| [6B](PHASE-6B-REPORT.md) and [6B.1](PHASE-6B-REFINEMENT.md) | A02 loader, Hero, thumbnail and heading sequences, A03 native sticky Introduction and A09 pointer follower. Canvas 2D waves and cached grain are fitted. |
| [6C](PHASE-6C-REPORT.md) | A04 reversible Showreel frame and A05 Work History and Recent Works responses. A16 playback is blocked across Home, listings and details. Only geometry and independent layer transitions have been verified. |
| [6D](PHASE-6D-REPORT.md) | Services reveals, A08 visible tracks and wide artwork transition, A10 Technology letters, A11 Testimonials travel, A12 CTA and shared Footer. Missing imagery and CTA approximation remain provisional. |
| [6E.1](PHASE-6E1-REPORT.md) and [6E.2](PHASE-6E2-REPORT.md) | A02 title variants, A05 layered hover and reversible project galleries, A07 related and wraparound links, A08 role tracks and A13 link states. Two shared detail layouts. |
| [6F](PHASE-6F-REPORT.md) | Contact preview and masked actions, Resume groups, copy and anchors, A14 isolated Playground pan, release, recycling and keyboard controls. Inertia remains provisional. |
| [6G](PHASE-6G-REPORT.md) | All 16 families reviewed. A01–A15 accepted for the tested behavior and applicable static variants. A16 remains asset-blocked. See the linked report for measurements and rerun history. |

## Public route status

| Routes | Accepted behavior |
| --- | --- |
| `/` (1) | Ten sections, shared navigation, both Introduction anchors, sticky release and Footer. Preserve the 320px pill wrap, 375/320px quote constraints and wide ticker from 1728px. |
| `/work`, `/case-study` (2) | Distinct entrances, card states and all 14 destinations. |
| `/work/` plus alex-carter, jaruda-aesthetics, lumenvoice, maxsupport, pink-parlour, pruvia-marketing, riceville-autobody-trailer-llc, sevendollarsites, techsourcify, the-builder-brand and twlvone (11) | Work detail sequence. Preserve narrow headings, Firefox bounds and LumenVoice Previous ↔ Techsourcify Next. |
| `/case-study/` plus molly, oh-japan and upcountry-manpower-agency (3) | Editorial detail sequence with distinct hero and related travel. Preserve Upcountry width correction and 809/810 transition. |
| `/contact`, `/resume`, `/playground` (3) | Five Contact actions, standalone Resume with eight anchors and copy feedback, isolated Playground interaction. Media and external destination gates apply throughout. |

## Approved corrections and validation

At 1024px the first menu link error fell from 3.59 to .016 CSS px. Introduction release remained within .83px at 1920 and .71px at 1728. Central CTA gradient mean channel error fell from 5.05 to 3.97 out of 255. Kept Resume hit areas stable and protected a held related link during motion initialization. Contained enlarged case glyphs, allowed fallback CTA type to wrap and centered the booking button in layout. Firefox now reports 320px document width for the narrow Work and editorial probes.

The final [validation ledger](PHASE-6G-REPORT.md#validation-ledger) consolidates affected reruns by browser and test. No unresolved reproducible functional failure was identified. The closure check repeated the tablet menu spec in both modes after a test-only type annotation. All six passed and are already represented in the totals. WebKit had intermittent fragment reload and navigation failures under concurrency. Isolated cases passed, including four extra production reload checks. Recheck on hardware and at release.

| Evidence | Result |
| --- | --- |
| Development functional | 353 passed, 7 skipped. Chromium 119, Firefox 117, WebKit 117 passes. |
| Local production functional | 326 passed, 34 skipped. Chromium 110, Firefox 108, WebKit 108 passes. |
| Chromium structural comparisons | 225 development + 216 production = 441 passed. Approved reflow and sampled transforms accounted for. The separate opt-in whole-page pixel suite excluded 27 states per build because artwork and procedural frames are unresolved. |
| Smoke matrix | 20 routes × nine audited viewports × three engines × two builds = 1,080 visits. No unexpected internal destinations or third-party requests in the matrices. |
| Build and integrity | TypeScript, ESLint, production build, dependency tree and Git checks passed. Zero reported audit vulnerabilities. All 115 production inputs matched the verified build. SHA-256 matched 1,250 original references and six approved Hero images again. No dependency or production asset additions. |
| Preview isolation | Development gallery 200, production 404. Phase 6 production build `nq23Y_T11RBUNfAXeN9oT` is distinct from the preserved Phase 5 baseline `kIboZ0QZE4893CmJEWiS7`. |

### All 41 functional exclusions

Each ID below represents one skipped test in the indicated environment. In three-engine rows, consecutive IDs mean Chromium, Firefox, WebKit in that order. In two-engine rows they mean Firefox, WebKit. Each has a passing counterpart. Local production also repeated navigation, wheel ownership, field cleanup and simulated taps across all three engines.

| Development IDs | Production IDs | Test | Why excluded and alternative evidence |
| --- | --- | --- | --- |
| D01–03 | — | Gallery isolation | Only production should return 404. All three production checks passed. |
| D04–05 | P01–02 | Playground mobile movement and cancellation | Native touch dispatch uses Chromium CDP. Chromium passed in each build. Other engines exercised simulated pointer moves, tap and release. |
| D06–07 | P03–04 | Playground touch release and inertia | Same CDP limitation. Chromium passed in each build. Other engines exercised bounded coast, cancellation and field isolation. Physical flicks remain pending. |
| — | P05–07 | Shared layouts and breakpoints | Development gallery only. All three development checks passed, supplemented by production geometry and matrix checks. |
| — | P08–10 | Dialog focus trap, lock and return | Gallery only. Development passed. Public menu open, dismissal and navigation ran in production. |
| — | P11–13 | Menu hover, clock and reduced motion | Gallery only. Development passed. Public header and reduced-motion checks cover production. |
| — | P14–16 | GSAP fixture trigger and menu timeline cleanup | Test counters are excluded from production. Development counts and production menu cycles passed. |
| — | P17–19 | Homepage section triggers across navigation and resize | Development harness only. Counts passed, with production resize and reentry coverage. |
| — | P20–22 | Listing role tracks offscreen, at breakpoints and on exit | Development harness only. Counts passed. Production exercised listing variants and history. |
| — | P23–25 | Alex Carter trigger and track reentry | Development counters passed. Production exercised Work entry, return, reversal and cleanup. |
| — | P26–28 | Upcountry trigger and track reentry | Development counters passed. Production exercised the editorial variant, history and reload. |
| — | P29–31 | Contact, Playground and Resume cleanup over two cycles | Development counters passed. Production separately checked listener lifetime and repeated navigation. |
| — | P32–34 | Lenis, ScrollTrigger and overlay lock contract | Temporary probe only. Development contract passed. Production exercised scroll response, menu lock release and back/forward behavior. |

## Approved deferrals

- **Provisional motion.** The 120px controlled Playground drag settled at 147.86px source and 149.49px rebuilt. Retain the velocity fit pending hardware input. Canvas wave phase, grain, CTA gradient and remaining fitted timing, easing and scrub parameters require continued review.
- **Asset and release gates.** Follow the [asset register](04-ASSET-INVENTORY.md). Require all 15 original videos, master mapping across 28 stream references and Showreel, rights, independent delivery and real playback, error and recovery QA. Project artwork, marks and posters, Work History, Services, CTA and ticker art, all 20 Playground images, remaining icons, portraits and Resume artwork stay provisional. Obtain the original CV PDF and official General Sans Regular web kit with licensed delivery. Resolve Dribbble, Maxsupport, LinkedIn and domain destinations. Preserve independent backup, hosting eligibility, integration visibility and DNS/cutover gates.
- **Phase 7 recommendation, pending approval.** 7A should check intermediate widths, landscape, zoom, overflow and sticky boundaries across shared layouts. 7B should exercise navigation, focus, fragments, history and touch on real iOS and Android devices. 7C should calibrate Playground gestures and validate nested scroll, wheel, trackpad and reduced motion, then rerun responsive regressions.
- **Phase 8.** Investigate variable 2560px frame pacing, high DPR, refresh rates, paint and GPU composition, background activity, memory and media decoding costs.
- **Phase 9.** Repeat physical-device navigation and input, native reload, accessibility, final motion and performance QA. Validate every required asset and playback path after integration. No automatic approval for deployment.

## Checkpoint inventory

One approved commit, `feat: implement and validate portfolio motion system`, on `migration/framer-to-nextjs` from `22542a9c4783689c17853ffc54fc8b742150307c`. The repository selects kasaneii locally. ax-support stays the CLI default. Main stays at `0bada3c`. Preflight showed no visible workflows, runs, deployments, hooks or environments. Pages returned 404 and installed-app visibility was restricted.

**93 paths** across 47 application files, 26 test and fixture files and 20 documentation files.

| Directory | Files |
| --- | --- |
| Root | `AGENTS.md`, `README.md` |
| `docs` | `ANIMATION-GUIDELINES.md`, `ARCHITECTURE.md`, `BLUEPRINT.md`, `DECISION-LOG.md`, `PROGRESS.md`, `ROADMAP.md`, `TESTING-GUIDELINES.md` |
| `docs/migration` | `04-ASSET-INVENTORY.md`, `PHASE-6-CLOSURE.md`, `PHASE-6A-REPORT.md`, `PHASE-6B-REFINEMENT.md`, `PHASE-6B-REPORT.md`, `PHASE-6C-REPORT.md`, `PHASE-6D-REPORT.md`, `PHASE-6E1-REPORT.md`, `PHASE-6E2-REPORT.md`, `PHASE-6F-REPORT.md`, `PHASE-6G-REPORT.md` |
| `src/app/contact` | `contact-content.tsx`, `contact.css`, `page.tsx` |
| `src/app` | `home-contact.css`, `home-content.css`, `home-work.css`, `home.css`, `page.tsx` |
| `src/app/playground` | `field-motion.ts`, `page.tsx`, `playground-field.tsx`, `playground.css` |
| `src/app/resume` | `page.tsx`, `resume-surface.tsx`, `resume.css` |
| `src/components/home` | `hero-field.ts`, `home-contact.tsx`, `home-hero.tsx`, `home-introduction.tsx`, `home-motion.tsx`, `home-recent-works.tsx`, `home-section-heading.tsx`, `home-services.tsx`, `home-showreel.tsx`, `home-technology-stack.tsx`, `home-testimonials.tsx`, `home-work-history.tsx`, `lower-home-motion.ts`, `work-motion.ts` |
| `src/components/inner-pages` | `action-link.tsx`, `resume-controls.tsx`, `viewport-blur.module.css`, `viewport-blur.tsx` |
| `src/components/layout` | `footer-surface.tsx`, `site-footer.tsx` |
| `src/components/listing` | `listing-surface.tsx`, `project-listing.css`, `project-listing.tsx`, `project-tracks.ts` |
| `src/components/navigation` | `site-header.tsx` |
| `src/components/projects` | `detail-motion.tsx`, `project-detail.css`, `project-detail.tsx` |
| `src/components/providers` | `smooth-scroll-provider.tsx` |
| `src/lib/animation` | `motion-curves.ts`, `visible-track.ts` |
| `src/styles` | `components.css` |
| `tests/e2e` | `home-phase-4b.spec.ts`, `home-phase-4c.spec.ts`, `home-phase-4d.spec.ts`, `phase-5b-details.spec.ts`, `phase-5c-project-details.spec.ts`, `phase-5d-contact-resume.spec.ts`, `phase-5e-playground.spec.ts`, `phase-6a-motion.spec.ts`, `phase-6b-home.spec.ts`, `phase-6c-work.spec.ts`, `phase-6d-home.spec.ts`, `phase-6e1-listings.spec.ts`, `phase-6e2-details.spec.ts`, `phase-6f.spec.ts`, `phase-6g.spec.ts` |
| `tests/fixtures` | `scroll-harness.tsx` |
| `tests/visual` | `components.spec.ts`, `home-phase-4a.spec.ts`, `home-phase-4b.spec.ts`, `home-phase-4c.spec.ts`, `home-phase-4d.spec.ts`, `home-phase-4e.spec.ts`, `phase-5a-listings.spec.ts`, `phase-5b-details.spec.ts`, `phase-5d-contact-resume.spec.ts`, `phase-5e-playground.spec.ts` |

The inventory excludes original captures, raw assets, QA evidence, browser binaries, generated builds, credentials and the transient test route. The separate [6G report](PHASE-6G-REPORT.md) records local evidence paths.

[Development](http://127.0.0.1:3000/) · [Component gallery](http://127.0.0.1:3000/dev/components) · [Phase 6 production](http://127.0.0.1:3102/) · [Phase 5 baseline](http://127.0.0.1:3101/)
