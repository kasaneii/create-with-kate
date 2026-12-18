# Phase 6G — Comprehensive motion calibration and QA

15 December 2026 · **Approved under D077.** See [Phase 6 closure](PHASE-6-CLOSURE.md). D076 approves 6F and authorizes this batch only. Local work on `migration/framer-to-nextjs` above `22542a9c4783689c17853ffc54fc8b742150307c`. Main remains at `0bada3c`. This validation batch preceded the authorized Git checkpoint.

## Executive summary

Calibrated the tablet menu and CTA gradient. Fixed lost presses on Resume and project links, temporary title overflow, fallback heading overflow and Firefox booking bounds. All 20 routes passed the final nine-width smoke matrix on both servers. A01–A15 have tested media-independent behavior or an intentional static variant. A16 still requires original media. Exact procedural frames, physical input, complete visual parity and release readiness remain open.

[Development](http://127.0.0.1:3000/) · [Development gallery](http://127.0.0.1:3000/dev/components) · [Current production](http://127.0.0.1:3102/) · [Phase 5 baseline](http://127.0.0.1:3101/)

Open `.git/phase6g/comparison.html` locally for 50 frames, corrections, state pairs, traces and links to eight prior galleries. Paths below are under `.git/phase6g/` unless stated. The source was [Framer](https://katepearzel.framer.website/), the immutable audit and the [6A family map](PHASE-6A-REPORT.md). New samples supplement the matched entry, intermediate, rest, reverse and exit sequences in 6A–F. Source video requests were blocked during sampling.

## Route coverage

| Routes | Motion status and variants |
| --- | --- |
| / | All ten sections, wide art transition, shared header and Footer. A01–13 and A15 checked. A16 blocked. |
| /work and /case-study | Shared entrance, header, track and CTA. Separate poster/preview and three-layer tilt behavior. All 14 destinations exercised. |
| /work/ followed by alex-carter, jaruda-aesthetics, lumenvoice, maxsupport, pink-parlour, pruvia-marketing, riceville-autobody-trailer-llc, sevendollarsites, techsourcify, the-builder-brand, twlvone | Shared Work title, gallery, body recession, Previous/Next, related and CTA. LumenVoice Previous → Techsourcify and Techsourcify Next → LumenVoice. Retain approved narrow title wraps. |
| /case-study/ followed by molly, oh-japan, upcountry-manpower-agency | Editorial hero outside recession, separate related distance, 810px transition and Upcountry overflow correction. |
| /contact | Moving header, static title, five actions, reversible preview, edge blur and Footer. |
| /resume | Standalone ending, group reveals, eight anchors, copy status and keyboard controls. CV and General Sans pending. |
| /playground | Isolated cycling field, reveal, drag, keyboard, wheel, cancellation and reduction. All 20 images provisional. |

## Discrepancy register before edits

Source → previous preview. P1 affects use or continuity, P2 visible motion, P3 fine timing. Numeric states are repeatable unless noted as cadence dependent. Evidence directories under `.git/phase6*/` correspond to the linked reports. The final column records the initial action and asset dependencies.

| Priority / family | Route and observed difference | Evidence and disposition |
| --- | --- | --- |
| P1 A01 / A15 | Wheel 600 → 223 at 107ms vs model 223 at 100ms. Resume Experience 1593 → 1613 with approved header. Timing varies. | 6A anchor and wheel samples. Preserve .0775 and focus offsets. Verify all fragments, no asset dependency. |
| P1 A07 | No reliable source exit. Firefox fragment, WebKit anchoring and #hero history had previously needed explicit fixes. | 6D/E return samples. Exercise all card destinations, hard reloads and reversible navigation. |
| P1 A03 | Introduction release 18224.75 → 18225.58 at 1920 and 17848.45 → 17849.16 at 1728. Risk of early release. | 6B.1 boundary captures. Verify sticky container and both anchors. |
| P1 A16 | Source playback vs inactive local slots on Home, listings and details. | 6C/E and video register. Blocked until original delivery, rights, mapping and hosting. No synthetic playback. |
| P2 A06 / A13 | Work menu first link 121.20 → 124.80 at 1024. Dialog .5 alpha at 359 → 295ms there. Label movement 28.41 → 29.20px. | 6A source and preview traces. Inspect tablet typography. Timing varies. Keep keyboard access and mobile panel. |
| P2 A02 / A09 | Home WebGL band vs 2D fit, wave phase and dark grain vary. Loader and +300px reveals depend on start. Follower measured 16px. Earlier 2560px frame interval ~32ms. | 6B/B.1. Profile draw vs composition, verify recovery. Original grain uncleared. No renderer change. |
| P2 A04 | Showreel rapid reversal frame scale .652 → .575, settled 1 → 1. | 6C stepped samples. Check temporal fit independently of blocked playback. |
| P2 A05 / A02 | Recent preview .953 at ~700ms, listing .921 at 670 → .923 at 698ms with faster early response. Case Studies title 666 → 733ms wide, 850 → 801ms phone. Detail first scale 1.1466 → 1.1467, related motion differs mid-scrub. | 6C/E.1/E.2. Check both template variants and timing spread. Artwork and clips blocked. |
| P2 A08 / A10 | Home wide columns 1421.20px restored. Technology Y −160.64 → −132.43 on short step. Services, work headings, tags and letter paths fitted. | 6C/D. Verify reverse, visibility and transitions. Missing columns and tool art limit appearance. |
| P2 A11 / A12 | Quotes cross a sticky stage. Heading phase varies. CTA static asset 033 vs CSS fit, provisional falloff. Footer overlap −170 → −170 where applicable. | 6D. Preserve mobile constraints, check colors and overlap. Portraits, icons and art blocked. |
| P2 A14 | Playground 120px drag settles 147.86 → 149.49. Faster releases vary with event intervals. | 6F paced traces. Vary distance, direction, velocity and hold. Input measurable independently of 20 blocked images. |
| P3 A13 / A02 | Contact label travel 27.56 → 27.59px. Resume Experience opacity .324 → .296 in independent samples. | 6F. Recheck focus, fades and controls. CV, font, icons and artwork blocked. |

## Corrections and evidence

| Resolved issue | Before → current | Evidence |
| --- | --- | --- |
| A06 Work menu at 1024 × 1000 | Caption inherited desktop 14/16.8px instead of 11/13.2. First link Y 124.797 → 121.188 against 121.203, reducing error from 3.594 to .016px. Let's talk 579.984 → 583.203 against 583.203. Socials 751.578 → 748.781 against 748.797. | `{original,before,after}-menu-1024.*`. Tablet 810–1199 uses fitted type, 14px location and centered details in remaining space. Retain 500px panel, full mobile width, 390px first Y 102.797, desktop Y 124.797, focus scroll and Escape. |
| A12 Contact gradient fit | Isolated 610 × 713 source 033 on #171717 versus CSS. Mean absolute RGB error 4.19 → 3.56 of 255, P95 11 → 11. Rows 220–639 improved 5.05 → 3.97 and P95 15 → 12. | `cta-*`. Adjusted blue band and lower falloff. Artwork still provisional. |
| A13/A15 Resume | During opening, focus cancelled scale and moved Work from X621.02 to 579.61 between down and up. It now stays at 579.61 and reaches #work. | `corrections.json`, `*-resume.png`. Freeze at 55ms for inspection. Backdrop scales while links fade in place. |
| A07 related links | Hydration moved Previous by 43–44px mid-press and WebKit released over a heading. With scripts delayed, press through hydration now shifts 0 / .4 / 0px in Chromium / Firefox / WebKit and succeeds in each. | `wrap-probe.json`, `press-3103-*` (motion activation before), `hold-3102-*` (actual delayed scripts after). Shared detail setup waits for an already active link to release, cancel or lose window focus. Abort pending listeners on cleanup. No navigation delay or scroll override. |
| A02 / A12 overflow | Upcountry doubled letters at 320px produced 322px in Chromium, 321 in WebKit. Local hero clipping contains decorative glyphs at 320. At 390 Alex's fallback CTA made the document 400px wide. It now reflows at 390. Firefox counted pre-transform booking bounds at 327 / 351px on Work / editorial details. Grid centering gives 320 / 320 with a 319px button. | `*-glyphs.png` recreates the doubled state at raised opacity for inspection. `*-fallback.png` disables fonts and scripts. Tests also sample actual animated entry and scroll to the CTA. No global clipping. |

## Motion states and approximations

- **A01, A02, A06, A07, A13, A15.** Retained the fitted .5s header delay, 1.5s descent from −50px, .8s dialog fade, +2000px panel and six simultaneous +10px entrances. Dismissal, interruption, hover return, focus trapping and Escape restore navigation. At Y600 Home and case headers stay near 21px. Work, Work details and Contact move to −579px. Footer focus and return links remain usable. No artificial page transition.
- **A02 / A09 Hero.** Keep Canvas 2D, contiguous pixel writes, 9s fitted wave, 16px pointer follower, cached 400px grain tile at 200 CSS px and 5% opacity. Source band crossings span roughly 52–70% on desktop. Prior dark crop green contrast .12 versus .23 and lower light crop 3.04 versus 3.07 at 1440 remain acceptable fits for review. Retained loader lift at 2.25s over .52s, staggered heading and thumbnail entries, hash bypass and failure exits. Phase and loader start vary.
- **A03 / A04.** Reached the bottom in steps with loaded fonts. Sticky release uses parent bottom in document coordinates minus untransformed intro height. At 1920 the source / build release was 18224.750 / 18225.578, at 1728 it was 17848.453 / 17849.156. Both passed ±20px boundary samples. Both Intro fragments work. At 1727 the stage is relative and the wide ticker is absent. From 1728 the ticker is 1421.188px versus 1421.203. See `original-*.json`, `current-*.json` and `qa-boundary.json`. At 1920 Showreel frame scale starts .1 / .1, settles at .548 / .550 at Y1782 and .999 / 1 at Y2782. Reversing from Y3532 to 1482 gave .684 / .641 around 250ms and .418 / .415 around 1.65s. Retained timing given observed cadence spread.
- **A02 / A05 / A08.** Work History reveal, row interaction, Recent Works and Services return to their endpoints. Work preview 358.91 → 396.14px source, 358.89 → 396.13px rebuilt. Case Studies travel −200px on both, exit overshoot −15.1 / −15.3 at 250ms. Tracked layers remain separate from artwork. Detail overlay letters scale 2 → 1 over .5s with .05s stagger, gallery 1.2 → 1, body 1 → .9, related −570 / −870 → 0. Retain fitted scrub and underline variants. Stationary targets protect anchors. Recheck real preview timing with assets.
- **A08 / A10–13.** Wide ticker columns, tool tracks and review cards reverse or stop at their audited boundaries. Technology Y −237.31 / −236.92 with a longer settle, review approach opacity .50 / .53, CTA title .98 / .99. Short-step deltas in the register remain fitted. Preserved Contact roll and preview travel, Resume fades and separate ending. All eight anchors, copy success and failure states, reduced motion and keyboard focus covered.

### A14 Playground

The approved 6F 120px pair remains 147.86 / 149.49px. New 390 × 900 Chromium traces use four moves, varying hold and direction, unwrapping the 264px tile pitch. Each pair below is source / current. Endpoints use the final sample after 1.7s. Settle time is the last sample outside 1px of that endpoint. The final move intervals differed, so these are observations at different delivered velocities, not paired accuracy scores.

| Drag XY in px | Hold ms | Actual final event interval ms | Position at release | Settled | Settle ms |
| --- | ---: | --- | --- | --- | --- |
| +120, 0 | 1400 | 357 / 319 | 120 / 120 | 150.5 / 152.9 | 766 / 261 |
| −80, 0 | 600 | 199 / 114 | −78.2 / −80 | −118.9 / −141.5 | 733 / 339 |
| 0, −160 | 0 | 174 / 275 | −126.7 / −126.4 | −234.1 / −211.0 | 917 / 349 |
| +80, +120 | 120 | 158 / 181 | (70,105) / (76,114) | (125,188) / (119,178) | 884 / 333 |
| −160, 0 | 0 | 149 / 112 | −82.5 / −119.4 | −257.9 / −285.6 | 944 / 420 |
| 0, +96 | 900 | 234 / 307 | 96 / 96 | 132.7 / 123.3 | 847 / 270 |

Source remaining travel ratios .82, .67, .55 and .45 per moving frame agree with the 60Hz model. Source frames often took 35–45ms during movement under automation. The rebuild uses elapsed time and typically settled sooner. Dividing extra travel by last velocity measured at source handler delivery gives 349.5–350.8ms. Retain 350ms, ±420px per-axis cap and direct reduced-motion input. Source and local event timestamps can differ from delivery times. The repeating field has no terminal edge. Wheel delta modes, bound, blur, release, cancellation, resize, keyboard pan, recycling, route exit and isolation were tested. Use `{original,current}-drags2.json`. The earlier center-start probe produced no source travel and is excluded from drag timing. Physical touch, trackpad, high refresh and final inertia still need review.

## Lifecycle, accessibility and performance

- One Lenis owner with .0775 lerp, autoRaf off, native touch, one GSAP ticker feeding milliseconds and ScrollTrigger updates. Provider teardown removes tick and scroll subscriptions. Route, pageshow and history synchronization coexist with scoped GSAP contexts and breakpoint teardown. No competing application loop. Development Strict Mode probes cover trigger counts, menu timelines, responsive tracks and repeated route changes. No accumulating trigger or listener count observed. Refresh frequency and long-term heap retention are not exhaustively profiled.
- In production each browser repeated Home → Work → Alex → Contact → Playground → Resume → Home twice. Listing to detail replaced the document. Client segments kept four window wheel registrations in aggregate, one live field pointer subscription only on Playground and no surviving Hero canvas after exit. The detached write count rose once on first grain generation per document, then stayed flat. No page exceptions. Two touch taps with synthetic move events per engine released capture at Y scroll 0. See `lifecycle-*.json`. This supplements the two Chromium protocol gesture tests skipped on each other engine. It does not reproduce native touch event generation or hardware momentum.
- Reduced motion, keyboard and visible focus, no-script content, loader bypass and interaction cleanup passed applicable tests. With a deliberately failed wheel registration and unavailable canvas context in Chromium, the provider selected native mode, the loader hid, heading opacity was 1 and PageDown reached Y630. No uncaught error. The failure path logs its diagnostic. See `qa-boundary.json`.

### Wide viewport profile

Headless Chromium, DPR 1, height 1000, idle local production, 2.6s per state after entry. Median / P95 in ms. The same renderer ran before and after restoring simulated visibility. Draw spans reading canvas width through pixel upload. Main thread busy share uses CDP task duration.

| Width | Buffer | Active interval | Restored interval | Active draw | Busy |
| --- | --- | --- | --- | --- | --- |
| 1440 | 480 × 333 | 16.6 / 17.4 | 16.6 / 17.5 | .4 / .5 | 4.6% |
| 1920 | 640 × 333 | 17.0 / 21.6 | 16.6 / 17.4 | .5 / .6 | 5.3% |
| 2560 | 640 × 250 | 18.7 / 22.4 | 19.4 / 21.7 | .4 / .5 | 3.8% |

No layout or style recalculation in active samples. Zero canvas writes under simulated hiding or 600ms fully offscreen at Y3000. First offscreen attempt during a live wheel ease did not establish the requested position, so `isolated.json` records the confirmed bounds after the wheel settled. One pointer and wheel event per size reached the next animation callback in .6–.8 and 1.6–2.6ms respectively. Wheel reached 463–469px after about 300ms. These measurements exclude device and display latency.

Earlier ~32ms at 2560 was variable. Another production run measured 22.9 / 27.0ms and the earlier development median was 24.9. Pausing updates returned ~16.5ms. Layer promotion did not reliably improve pacing. JavaScript drawing cost alone does not explain the change. Paint/composition and GPU costs remain unisolated. Keep the existing renderer. See `perf-before.json`, `layers.json`, `profile.json` and `isolated*.json`.

## Validation ledger

TypeScript, ESLint with zero warnings and production build passed. A later test-only offsetWidth type diagnostic was corrected by typing the HTML element and rerunning both checks. npm dependency tree passed, audit found zero vulnerabilities, Git integrity and whitespace checks passed. No package, lockfile, hosting or production asset changes. All 1,250 distinct reference files and six approved Hero images matched SHA-256.

Build `nq23Y_T11RBUNfAXeN9oT` at 3102 uses an isolated copy under `qa/`. Its 115 source, public and build-input files match the project. No temporary test route. Root production baseline `kIboZ0QZE4893CmJEWiS7` remains on 3101. The intermediate 3103 build used for geometry differs from final only in the guard for an actively pressed detail link. The 3102 initial functional run predates the interaction and overflow fixes. Both final matrices and affected functional reruns used the current application. Gallery status verified by browser navigation, 200 on 3000 and 404 on 3102 in all three engines.

| Playwright run | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: |
| Initial full development / production | 332 / 306 | 9 / 8 | 7 / 34 |
| Corrected development / production incl. matrix and new tests | 91 / 91 | 2 / 2 | 0 / 9 |
| Focused development / production | 30 / 36 | 6 / 0 | 0 / 0 |
| Isolated development WebKit / repeated production WebKit reloads | 7 / 4 | 0 / 0 | 0 / 0 |
| **Latest unique functional development / production** | **353 / 326** | **0 / 0** | **7 / 34** |
| Chromium structural comparisons development / production | 225 / 216 | 0 / 0 | 27 / 27 |

Counts merge the latest outcome by spec, title and browser. They are not single all-green invocations. See `dev-summary.json`, `prod-summary.json` and the logs named dev, prod, devcheck, prodcheck, devlast, prodlast, redev, reload, devvis and prodvis.

- Initial failures covered the overflow, Resume and project press bugs, Firefox menu coordinates, cancelled development resources, WebKit navigation context and #hero reload. Corrected runs flagged Firefox fractional CSS width, one Firefox wraparound and one WebKit reload. Compare mobile panel CSS width exactly with its dialog and integer layout width exactly with the viewport. Keep exact 500px desktop width. Project tests observe destination readiness before reading fonts or leaving a page. No relaxed geometry or timing thresholds.
- Six concurrent development WebKit failures concerned two editorial entries, menu and wraparound navigation, and both detail hydration checks. All seven related cases passed serially. WebKit intermittently retained the departure Y on a hard #hero reload under load. Both final production checks and four extra reloads followed the fragment. Preserve native behavior. Monitor this variability at release. No reproducible failed destination remains in the final checks.
- Development skips three production-only gallery checks. Production skips nine development gallery checks and 21 fixture-only counter or harness checks. Both skip four Firefox/WebKit CDP gestures. The 27 opt-in whole-page zero-pixel snapshots per environment remain excluded due to missing layers and procedural frames. No original capture updates.
- **Smoke** covered 20 routes × nine sizes × Chromium, Firefox and WebKit × two environments = 1,080 visits at DPR 1. Widths 1920, 1440, 1280 and 1024 used height 1000. Widths 768, 430, 390, 375 and 320 used 900. Checked document width, content structure, local requests, links and anchors. All 54 matrices recorded 20 routes and no unexpected destinations or third-party origins.
- **Detailed geometry** used Chromium in both modes. 45 homepage checks, 18 listings, 126 project details, 27 Contact/Resume/Playground, plus nine development component checks. Maximum absolute CSS px discrepancies were .828 homepage adjusted section Y, .563 Work, .453 Case Studies, .556 details adjusted for approved reflow, .164 Contact, .391 Resume, .125 Playground field/title/media and 1 shared Playground identity. Preserved 320px pill wrap, narrow testimonials, Upcountry, Maxsupport, LumenVoice, Techsourcify, Firefox width and wide ticker exceptions. Compare structure separately from active transforms.
- **Functional and motion** used representative variants, including all card destinations, both project wraparounds, direct entry, Firefox fragment return, WebKit anchoring, back/forward, hard reloads, reentry, focus and reduced motion. Detailed phase-aligned Framer comparisons are sampled, not a frame capture of every combination.

## Remaining decisions and proposed checkpoint

| Classification | Disposition |
| --- | --- |
| Resolved | Corrections above, smoke, structural checks and media-independent interactions within tested scope. |
| Provisionally acceptable | Motion timing, wave and grain appearance, CTA approximation, hover, reversal and inertia. Monitor the load-dependent navigation observations. |
| Asset-blocked | [Consolidated register](04-ASSET-INVENTORY.md). All **15 original videos** mandatory, mapping across 28 stream references and Showreel, rights and independent delivery. No real playback or failure parity. Project marks, posters, art, Work History, Services, ticker and CTA imagery, contacts 209/025/035–043, Resume imagery, Playground 211–230, icons and portraits need clearance. CV 294 and official General Sans Regular web kit require licensed delivery. No substitutions. |
| Deferred to Phase 7 | After approval, test intermediate widths, rotation, real iOS/Android, keyboard and focus, physical touch, wheel and trackpad, sticky boundaries, native history and final inertia. Preserve accepted responsive corrections. |
| Deferred to Phase 8 | Profile GPU, paint, refresh rates, high DPR, background tabs, memory over long sessions, and real media decoding costs. |
| Deferred to Phase 9 | Repeat final native reload, navigation, replay, accessibility and performance QA with cleared assets and actual media, including errors and slow networks. |
| Awaiting explicit approval | Phase 7 and later implementation. Resolve Dribbble, Maxsupport, LinkedIn and domain destinations. Backup verification, hosting eligibility, deployment integration, DNS and cutover remain separate gates. |

**6G changes.** `src/styles/components.css`, `src/app/{home-contact.css,resume/resume.css}`, `src/components/{listing/project-listing.css,projects/project-detail.css,projects/detail-motion.tsx}`, `tests/e2e/{phase-5b-details,phase-5c-project-details,phase-6e1-listings,phase-6e2-details,phase-6f,phase-6g}.spec.ts`, README, progress, roadmap, decision log, animation/testing guidelines and 6F/6G reports.

**Proposed Phase 6 inventory.** Review the accumulated provider, animation utilities, shared components, homepage, listings, project and standalone surfaces, tests and fixture, project documentation, asset register and 6A–G reports together. See local `proposed.txt` for the individual paths. Exclude all QA snapshots, logs, generated builds, browser files, references, credentials and unapproved assets. This inventory preceded closure.
