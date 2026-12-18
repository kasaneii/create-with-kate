# Phase 6D — Remaining homepage animations

13 December 2026 · D072 · Approved under D073. Phase 6C is approved. Work remains local on `migration/framer-to-nextjs`, checkpoint `22542a9`. The approved CTA approximation still needs calibration.

## Homepage status

| Section | Implemented | Open work |
| --- | --- | --- |
| 1 Hero | Bounded loader, entrances, pointer, optimized local canvas and cached grain | Approximate field, wave phase, dark-area grain and entry timing. Profile on hardware. |
| 2 Introduction | One-time pills, native wide sticky and reversible scale, both anchors | 6G calibration. Preserve 320px pill wrap. |
| 3 Showreel | Reversible clipped expansion and title scale | 6G reversal timing. Playback and rights blocked. |
| 4 Work history | Masked title, desktop hover and focus notes | Intermediate timing and role imagery. |
| 5 Recent works | Masked title, poster and preview layers, project links | Art, marks, arrows and real previews blocked. Wide transition motion now works on empty frames. |
| 6 Services | Masked title and copy, tags, image scale, procedural grain | Artwork 012–014, texture and timing fit. |
| 7 Technology stack | Section travel, wide letter rolls, tool surfaces | Icons 015–024, exact letter paths and timing. |
| 8 Testimonials | Sticky heading, running text and normal-flow cards | Upper transition 025, portraits, verification badge and mark 027. |
| 9 Contact CTA | Static CSS gradient, responsive title, booking states and running strip | Field approximation and assets 035–043. |
| 10 Shared Footer | Reversible release where observed, six tile interactions | Five uncleared icons and final timing review. |

## Measurements and implementation

Compared [Framer](https://katepearzel.framer.website/) with the local homepage using Chromium at DPR 1. Source captures blocked video and Mux requests. Stepped forward and backward at 1920, 1728, 1727 and 1440 × 1000 and 390 × 900. Checked additional typography and layout boundaries at 809/810 and 1199/1200. See [family map](PHASE-6A-REPORT.md), [animation inventory](animation-inventory.md) and the comparison files below. Distances and observed endpoints are measured. Scrub durations, easing, trigger fits and hover timing are approximations.

**Wide artwork transition · A08.** Hidden through 1727px. From 1728px the original 1421.203px region between Recent works and Services remains in flow. The 200px lead-in precedes a clipped 1221.203px window. Three centered 700px columns use 20px gaps and three frames each. As that window crosses the viewport bottom, scale falls from 1.5 to 1 and both outer columns move from +100 to −100px. The center column travels −150 to +150px with whole-document progress. All reverse with scroll. No time loop. At 1920 the initial side frame is 1050 × 590.6px. At the section top the side offset was −31.04 source / −30.93 local, center −16.03 / −16.05 and both scales 1.17. The reserved region still looks empty without the nine originals.

**Services.** Reuses the 6C +170px title mask. Stationary windows drive the +160px introduction, +60px descriptions from 810px, and +40px tag groups to zero. Artwork scales 1.2 to 1 inside fixed frames. Alpha stays 1. Rows enter according to their own position. No separate number, title, tag stagger or image hover verified. One-second reversible smoothing is fitted. At Y 9959 the first description settled at +9.7 / +8px and both media scales at 1.154. At 10109 both scales were 1.02. The original grain layers measured .3 × .09 opacity. The local .027 treatment reuses the Hero texture with fitted stepped movement, limited to visible Services.

**Technology stack · A10.** The inner composition travels from −570px to zero across the Services scroll interval, clipped behind its boundary. The section itself stays stationary for fragment positioning. Fitted 1.25s scrub. At wide sizes the original rolls repeated letters by one to three 204px lines in alternating directions very early in the document. The local 2.7s exponential fit starts on scrolling and reverses at the top. Text shadows provide copies without duplicating accessible text. Exact trigger, per-glyph offsets and hand-positioned spacing remain approximate. Smaller widths retain the two static words. No separate icon stagger established. Fine-pointer tiles from 810px expand a transparent surface from a 22px inset and 14px radius to solid #1d64ff, edge to edge. CSS fits .6s with focus support. On the compact source no equivalent expansion was observed.

**Testimonials · A08/A11.** The 100svh stage sticks at top zero through its section. Six opaque cards pass over it in document flow. No independent quote or avatar reveals, drag, autoplay carousel, card hover or controls were established. The clipped heading rises 140px while alpha goes 0 → 1 and reverses on scroll. The source runs left at 100px/s (4232px in 42.32s wide and 1353px in 13.53s on phone). Rebuilt repeat widths were 2116.31 and 1353.22px for a single phrase. Type sizes 208/166/133px use a 168px line. The accessible heading occurs once. Track phases differ because visibility and capture times vary.

**Contact CTA · A08/A12/A13.** The source uses a static, centered cover image 033 at full opacity and normal blending. No pointer response or gradient animation observed. Its bottom sits 100px below the CTA. Height is 120% on phone, 155% at intermediate widths and follows 2440:2851 from 1728px. The local CSS layers five radial fields over #171717 with a dark fade from 63% to 100%. Olive and teal above the blue center transition to pale blue at the right. In isolated crops below the first 80px, sampling every eleventh RGB channel gave mean absolute errors of 3.82, 3.75 and 4.05 out of 255 at 1920, 1440 and 390 respectively. The 95th percentile was 9 in each. Center at viewport Y 300 was #3d7bea / #4780e0 wide and #4982db / #5287d7 on phone. Curvature, falloff, foreground stacking near the footer and missing art remain provisional.

The heading enters once at widths below 810 and from 1728px, scale .3 → 1 and Y +50 → 0, alpha 1. The source reached .947 around 381ms and 1 near 830ms. The local .8s exponential tween observes actual visibility. The middle range retains its static title. Labels stay fixed. The original sticky container has no additional travel. The booking label lifts about 113px wide. Its inset expands, shadow deepens and avatars turn from 180° toward zero beside “LET'S TALK!”. Compact pointer treatment uses the text alone. CSS timing is fitted over .4–.6s. Keyboard focus exposes the same action. The original project strip runs left 3094px in 77.35s wide and 1547px in 38.675s compact. The local 1547px repeat uses 40px/s.

**Shared Footer · A12/A13.** The initial −170px overlap releases to zero as the preceding CTA crosses viewport center. Contact uses its preceding strip. The source Work listing was measured again after lazy layout settled. Work and Alex Carter release like Home. Case Studies and Upcountry stayed at −170px even at the end, so those layouts retain their static overlap. At 1920, Footer Y at CTA top was 1421.58 / 1421.37 and first tile Y at document end was 352.04 / 352.03. At 390 the end values were 244.26 / 243.66. No independent tile or label entrances found. All six icon discs turn 180° with backdrop blur 10 → 15px, reversing on exit. Local .75s fit also responds to focus. Resume remains standalone. The Philippine clock code was unchanged.

## Validation and limitations

- TypeScript and ESLint passed. **51 distinct development checks passed after affected reruns**, 17 each in Chromium, Firefox and WebKit, zero skipped in this selection. **18 Chromium layout comparisons passed**. Coverage included script-free content, keyboard focus and activation, emulated touch, anchor navigation, CTA, card links, responsive cleanup, header/menu fixture cleanup, Hero canvas teardown, Introduction release and Showreel reverse. Shared Footer checks included Work, Case Studies, Alex Carter, Upcountry and Contact plus Resume absence. No unexpected application or hydration errors reported in passing runs.
- Initial failures exposed native scroll anchoring, footer height reversion and tests interacting before layout settled. Excluding the moving ticker from anchoring removed a WebKit 15px shift at 1728px (8054 → 8069 before, 8054 after). Firefox initially pulled direct fragments to the sticky Introduction or review stage. Both are excluded as anchors before hydration, without changing the Introduction containing block. Three Firefox CTA loads finished at Y 17471, target within .02px. Footer flow sizing now lives in CSS, avoiding a transient 170px shrink during context reversion. The tests wait for layout, check the scroll position after movement and explicitly focus links across platform tab conventions. The existing 1px layout checks remain.
- Normal motion keeps the existing Lenis .0775 owner and GSAP clock. No new RAF, pin or manual refresh. At page top the fixture measured 36 triggers wide, 30 intermediate, 36 on return, zero when reduced, one Footer trigger on Work. The two repeating strips use measured widths, inert copies, resize and intersection observers and document visibility. Simulated hidden state stopped the review track. Switching preference removed copies and transforms. Local reduced motion keeps readable static headings and native scrolling even though source probes still showed initial transformed states. Physical touch, background tabs, GPU and real wheel/trackpad coverage remain open.
- Forward/reverse continuity samples covered the nine widths plus 809/810, 1199/1200 and 1727/1728 in Chromium, and 390/1727/1728/1920 in Firefox and WebKit. From Recent works through the CTA, adjacent layout edges differed by less than .001px. Footer edge error after accounting for its transform stayed below .008px. No horizontal overflow. Firefox fractional end clamping reached .334px. Introduction release remained at 18225.58 vs 18224.75 at 1920 and 17849.16 vs 17848.45 at 1728. No unsupported section heights or spacers.
- Intermediate timing remains fitted. At 1920 after the short jump to 450px before Technology, Y was −160.64 source / −132.43 local. At 850px before it, with longer settling, −237.31 / −236.92. At the review approach Y was 70.59 / 66.24 and opacity .50 / .53. At the CTA approach title scale was .98 / .99. The first Services description differed by 1.7px during partial reveal. Leave these timing and easing differences for 6G. Retain 6C Showreel reversal and heading timing, 6A header/menu timing and 3.59px menu offset at 1024, 6B loader latency, dark grain and wave phase. Phase 8 still needs device profiling for mixed DPR 2 results and ~32ms intervals at 2560px.

### Resting layout

Maximum absolute differences in CSS px for measured sections and children relative to their own section. Reduced motion separates flow geometry from source transforms. All six Footer tiles matched at every width.

| Width | Services | Technology | Testimonials | CTA and Footer |
| ---: | ---: | ---: | ---: | ---: |
| 1920 | .547 | 0 | 0 | .391 |
| 1440 | .422 | .016 | 0 | .297 |
| 1280 | .359 | 0 | 0 | .266 |
| 1024 | .281 | .016 | 0 | .203 |
| 768 | .047 | .016 | .516 | .016 |
| 430 | .047 | 0 | .563 | .026 |
| 390 | .094 | 0 | .578 | .007 |
| 375 | .047 | 0 | 3 | .021 |
| 320 | .047 | 0 | 58 | .024 |

The two approved card constraints account for the last two testimonial results, including 34.95px of section reflow at 320. The 320px No-Code Builder adjustment is unchanged. These measurements do not establish pixel or playback parity.

## Evidence and release gates

Open `.git/phase6d/comparison.html` locally for 51 paired states. Adjacent `source-*` and `local-*` samples cover transforms, timing, gradient close-ups and hover/focus. `tools-*`, `tree-*`, `sizes-*`, `fragment-*`, `continuity-*` and `source-end-foot-*` cover the focused probes. See `geometry-content/<width>/`, `geometry-cta/<width>/`, `visual-verification.json` and `functional-summary.json`. The summary maps each case to its latest run. The interrupted run's partial logs are superseded by the verification files.

SHA-256 matched **1,250 unique originals and all six Hero files**. No new production assets, source-host dependency, packages or tracked evidence. The [asset inventory](04-ASSET-INVENTORY.md) retains all nine wide frames, both transition layers, technology marks, five Footer icons, CTA strip, portrait and client rights. All **15 original videos** remain mandatory, including master mapping, hosting and playback validation. Keep project imagery, marks, posters, Work history imagery, 20 Playground images, original CV, official General Sans Regular web kit and unresolved external URLs under the [Phase 5 gates](PHASE-5-CLOSURE.md).

**Changes in 6D** — `src/app/{page.tsx,home.css,home-content.css,home-contact.css}`, `src/components/home/{home-motion,home-contact,home-services,home-technology-stack,home-testimonials}.tsx`, `lower-home-motion.ts` in the same folder, `src/components/layout/{site-footer,footer-surface}.tsx`, `src/styles/components.css`, `tests/e2e/{home-phase-4c,home-phase-4d,phase-6a-motion,phase-6c-work,phase-6d-home}.spec.ts`, `tests/fixtures/scroll-harness.tsx`, `tests/visual/home-phase-4{c,d}.spec.ts`, README, animation guidelines, decision log, progress, roadmap, asset inventory, 6C approval and this report.

## Review and next decision

[Home](http://127.0.0.1:3000/) · [Introduction](http://127.0.0.1:3000/#intro) · [Showreel](http://127.0.0.1:3000/#showreel) · [Recent works](http://127.0.0.1:3000/#works) · [Services](http://127.0.0.1:3000/#services) · [Technology stack](http://127.0.0.1:3000/#techstack) · [CTA](http://127.0.0.1:3000/#cta). Scroll to the wide ticker before Services and to Testimonials below Technology. Neither has an audited fragment.

[Work](http://127.0.0.1:3000/work) · [Case Studies](http://127.0.0.1:3000/case-study) · [Alex Carter](http://127.0.0.1:3000/work/alex-carter) · [Upcountry](http://127.0.0.1:3000/case-study/upcountry-manpower-agency) · [Contact](http://127.0.0.1:3000/contact) · [Resume](http://127.0.0.1:3000/resume) · [Playground](http://127.0.0.1:3000/playground) · [Components](http://127.0.0.1:3000/dev/components) · [Unchanged Phase 5 production baseline](http://127.0.0.1:3101/). Both servers restarted after the session interruption. No rebuild.

**Recommend splitting 6E.** First compare Work and Case Studies listing cards, hover layers, tracks and navigation together (A05/A07/A08). Then use Alex Carter and Upcountry to calibrate the two detail templates, related projects and previous/next navigation before extending verified behavior to the other 12 pages. Keep A16 playback gated until originals are cleared. D073 subsequently authorized [6E.1](PHASE-6E1-REPORT.md) only.
