# Phase 7A — Responsive layout and breakpoint audit

Status: implemented and validated on 2026-12-22. Approved by the owner under D083 on 2026-12-28 and committed as "fix: optimize responsive layouts and breakpoint behavior" on `migration/framer-to-nextjs`. Phase 7B has not started.

Base: `f422c55` (Phase 7A.2, D082) on `migration/framer-to-nextjs`.

All results are browser emulation: Playwright Chromium, Firefox and WebKit on Windows, with emulated viewport size, device scale and text settings. None of it is physical-device testing. Real iOS and Android behavior belongs to Phase 7B: touch, the browser toolbar and dynamic viewport, safe areas and the custom cursor.

## Summary

- **Coverage.** All 20 routes at 32 widths (2560–320, including both sides of every breakpoint), in three engines. Representative templates were compared with the original at all 32 widths. Landscape, short, tall and zoomed viewports, text spacing and minimum font size were also tested.
- **Horizontal overflow.** No local route overflows horizontally at any tested width, in any engine. The original overflows on Upcountry at every width from 809 down to 320; local already corrects that (Phase 5).
- **Six discrepancies fixed:**
  1. tablet header (810–1199px);
  2. Introduction pill wrap at 360–364px;
  3. footer label wraps on phones;
  4. /work card title wraps at 349–370px;
  5. Resume list items 1.7px too tall in Firefox;
  6. Contact scrolling sideways under enlarged text.

  Each now matches the original, or, where the original is itself defective, avoids its defect.
- **Approved implementations unchanged:** D080–D082 (CTA variants, header, Resume navigation, Contact gradient and footer, blur), and GSAP and Lenis (lerp 0.0775, one ticker).
- **One undocumented deviation found and kept for approval:** the Hero's 630px minimum height. It keeps the Hero statement visible on landscape phones, where the original hides it.

## 1. Route and viewport coverage

| Sweep | Routes | Widths | Engines | Rows |
| --- | --- | --- | --- | --- |
| Local, full scroll pass, measured at the end and back at the top | all 20 | 32: 2560, 1920, 1729, 1728, 1727, 1600, 1536, 1440, 1366, 1280, 1201, 1200, 1199, 1024, 1023, 834, 820, 811, 810, 809, 768, 767, 600, 480, 430, 414, 390, 375, 361, 360, 359, 320 | Chromium | 640 |
| Original, same measurement | 9 templates: `/`, `/work`, `/case-study`, `/contact`, `/resume`, `/playground`, `/work/alex-carter`, `/case-study/oh-japan`, `/case-study/upcountry-manpower-agency` | 32 | Chromium | 288 |
| Local, cross-engine | the 9 templates | 20 boundary widths (2560, 1729–1727, 1201–1199, 1024, 1023, 811–809, 768, 767, 430, 390, 361–359, 320), plus 12 more in Chromium | Chromium, Firefox, WebKit | 648 |
| Local, special conditions | 8 templates | 18 viewports: <ul><li>landscape: 844×390, 932×430, 667×375, 1024×768, 1180×820, 1366×1024;</li><li>short: 1440×600, 1280×650, 1024×600, 390×600;</li><li>tall: 768×1024, 820×1180, 834×1194, 2560×1440;</li><li>browser zoom: 1280 at 125% (1024 @1.25), 150% (853 @1.5), 200% (640 @2) and 400% (320 @4).</li></ul> | Chromium | 144 |
| Original, special conditions | `/`, `/work`, `/contact`, `/resume` | 844×390, 1440×600, 1024×768, 768×1024 | Chromium | 16 |
| Text resilience | 8 templates | 1440, 390 | WCAG 1.4.12 spacing (Chromium); 20px minimum font size (Firefox) | 32 |

Viewport heights follow the Phase 1 convention: 1000px from 1024 wide, 900px below.

Each run measures:
- document width;
- unclipped elements past the viewport;
- text clipped by an ancestor (intentional marquees and reveals excluded);
- the fixed header's box;
- every text block's box, font size and line height, matched by text to the original;
- in the conditions sweep, menu reachability.

The original's text blocks are compared by content, so a wrap shows up as a height change and a layout shift as a step in vertical offset.

## 2. Breakpoints

- **Source.** The source is a Framer site with layout breakpoints at **810px** (tablet) and **1200px** (desktop) plus a wide desktop variant from **1728px**. Local CSS and JS use the same three, with `matchMedia` and `innerWidth` checks at 810 and 1728.
- **Local only.** One local boundary has no source counterpart: **360px**. Below it the narrow-phone constraints approved under D047 and D051 apply: the Introduction pill wrap, the Services labels and the testimonial attribution.
- **Other widths.** 1024/1023 and 768/767 are not breakpoints in either implementation. Both were tested and show no step.
- **Steps at boundaries.** Original and local change at the same boundaries, and their page heights match at every tested width on each side, except for the items below.

## 3. Discrepancies and root causes

| # | Discrepancy | Widths | Root cause | Status |
| --- | --- | --- | --- | --- |
| 1 | Tablet header showed "Based in PH", the clock and a centered 16px identity. The source shows only the 14px identity at the left, with GET IN TOUCH and the menu on the right. All routes. | 810–1199 | The header had rules for phones and desktop only. The source's tablet header variant was never implemented, so the desktop layout applied from 810px. | Fixed |
| 2 | "No-Code Builder (Framer / Wordpress)" wrapped onto two lines; the source keeps one line. Homepage 20px taller. | 360–364 | `.home-disciplines li { max-width: 100% }` limits the 333px pill to the 16px-padded row. The source lets it run up to 5px into the left gutter. | Fixed |
| 3 | Footer labels wrapped: "Peek at my code" at 349–390, all four small tiles at 320. The source keeps them on one line. | ≤ 390 | The labels wrap inside the 32px tile padding. The source lets a label use the tile's right padding. | Fixed, see note |
| 4 | /work card titles wrapped ("Riceville Autobody & Trailer LLC"); the source keeps one line until the title reaches the category (10px apart at 361). | 349–370 | Fixed 20px gap before the right-aligned category. | Fixed, see note |
| 5 | Resume list items 1.7px taller in Firefox only (+18px over the page). | all, Firefox | Firefox draws disc markers in its internal bullet font, whose metrics enlarge the first line box. The source sets the marker in the text font. | Fixed |
| 6 | Contact scrolled sideways under WCAG 1.4.12 text spacing (1959px wide at 1440, 524px at 390) and under a 20px minimum font (443px at 390). The source does not. | all | The viewport-sized "Contact Now" heading already overhangs its container by about 0.85%, as on the source. Contact had no horizontal clip; the homepage and listings do. | Fixed |

**Notes on the source's own defects, which are not reproduced:**
- **Footer at 320px (#3):** the source's "Peek at my code" overruns its tile by about 3px. Locally it wraps, keeping 8px clear of the tile edge.
- **/work cards at 320px (#4):** the source's title runs into the category, and "Busine…" is cut off at the card edge. Locally the title wraps below 349px, with at least 8px before the category.

## 4. Before and after

Local is compared with the original (Chromium). "Before" is `f422c55`.

| Item | Width | Original | Before | After |
| --- | --- | --- | --- | --- |
| Header identity (x, y, w × h, size) | 1024 | 16, 21.6, 214.7 × 17, 14px | 385.3, 20.4, 246.8 × 20, 16px; location and clock shown | 16, 21.6, 214.2 × 17, 14px; no location or clock |
| Header identity | 810 / 1199 | 16, 14px | 278.3 / 472.8, 16px | 16, 14px |
| Header at 1200 and 809 | — | desktop / phone | same | unchanged |
| Homepage height | 361 | 12934 | 12954 | 12933 |
| Homepage height | 360 | 12928 | 12949 | 12928 |
| No-Code pill rows (height) | 360 | one line | 70px, two lines | 49px, one line, left edge 11px |
| "Peek at my code" | 390 | one line, 120.6 wide | two lines (41.6 high) | one line (20.8) |
| Footer labels | 320 | one line; "Peek" overruns its tile | four labels on two lines | three on one line; "Peek" wraps, 8px clear |
| "Riceville Autobody & Trailer LLC" | 361 / 360 / 359 | one line | two lines | one line |
| Resume height, Firefox | 767 / 390 | 5155 / 6023 | 5173 / 6041 | 5154 / 6022 (Chromium and WebKit unchanged at 5155) |
| Contact width, text spacing | 1440 / 390 | 1440 / 390 | 1959 / 524 | 1440 / 390 |
| Contact width, 20px minimum font, Firefox | 390 | — | 443 | 390 |

At default text settings the Contact change has no visible effect: the page and footer geometry tests are unchanged.

## 5. Responsive corrections

All corrections are CSS only, each scoped to its breakpoint and commented in place.

| File | Change |
| --- | --- |
| `src/styles/components.css` | `@media (810px <= width < 1200px)`: hide `.header-location`; `.header-identity` is 14px/16.8px. The footer label may use 24px of the tile's right padding (`margin-inline-end: -24px`), leaving 8px clear. |
| `src/app/home.css` | `@media (360px <= width < 810px)`: `.home-disciplines li { flex-shrink: 0; max-width: calc(100% + 16px) }`. Below 360px the approved D047 wrap is unchanged. |
| `src/components/listing/project-listing.css` | `@media (width < 810px)`: `.listing-work-meta { gap: 8px }`. |
| `src/app/resume/resume.css` | `.resume-page .resume-bullets li::marker { font-family: inherit }`. |
| `src/app/contact/contact.css` | `.contact-page-hero { overflow-x: clip }`. The vertical axis stays visible; sticky and stacking are unaffected. |

No component, route, animation, provider or asset changed.

## 6. Areas checked with no change needed

The audit checked the owner's list and the Phase 6 recommendations.

- **Horizontal overflow and clipping:**
  - document width equals the viewport on all 20 routes at all 32 widths, at the top and the end of the scroll, in all three engines;
  - also in all 18 special viewports.
  - The only clipped text is intentional: the marquee tracks (role tickers, service tags, Contact status) and the scroll-scrubbed section titles before their reveal.
- **Typography scaling and wrapping:** text matched to the original has the same box height (wrapping) at every width, apart from the items fixed above and the approved 320px constraints.
  - The viewport-scaled display headings were checked: Hero, Work History, Recent Works, Services, Modern Techstack, the Contact CTA and "Contact Now". Each block is exactly as wide as the original's.
  - The Modern Techstack "K" ends at 1590px against 1584px at 1600, inside the viewport.
- **Containers, spacing, alignment and project grids:**
  - Page heights equal the original within ±1px at all 32 widths on `/`, `/work`, `/contact`, `/resume` and `/playground`, apart from the fixed items, the approved 320px and 359px narrow-phone constraints, and the CTA and footer deviations below.
  - /work at 1728–1729 is the exception: the original reports either 6147 or 7832px on repeated loads of the same width, a Framer lazy-layout race. Local equals its settled 7832px, and both match at 1920 and 2560.
- **Persistent header and menu:**
  - the header is fixed, full-width and 20px from the top on all 20 routes at all widths (D080);
  - the menu panel scrolls inside landscape, short and zoomed viewports, its close button stays visible and every link is reachable (844×390, 667×375, 1024×600, 1440×600, 640 @2, 320 @4).
- **Hero canvas and content:** the canvas covers the Hero box exactly at 23 sizes from 2560×1440 to 359×900, including the short and landscape sizes. The canvas buffer scales with the box. See item 1 in section 7 for the minimum height.
- **Sticky and pinned boundaries:**
  - the sticky Introduction, Work History, Recent Works, Showreel stage and footer release produce the original's page heights and section offsets at every width (the text-offset comparison shows no step);
  - the footer release ends at the original's position on Contact at 11 widths (Phase 7A.2).
- **Testimonial visibility:** the last testimonial is fully visible and unobstructed above the CTA gradient at 20 extended widths, from 2560 to 359, and at 844×390, 1440×600 and 1024×600 (9 sample points each).
- **CTA, footer and blur:** the listing CTA on all 16 project routes and the homepage default CTA, at every width. One blur on 19 routes and none on /resume, at every width.
- **Resume navigation:** unchanged (D080). Resume heights equal the original at all widths in Chromium and WebKit, and in Firefox after fix 5.
- **Playground:**
  - the height equals the viewport (`100vh`) on both sites, and page heights match at all widths;
  - at short heights (430–650px tall) the title sits behind the project field on both sites, so no defect is reproduced or introduced.
- **Safe area:**
  - Neither the original (`width=device-width`) nor local (`width=device-width, initial-scale=1`) uses `viewport-fit=cover` or `env(safe-area-inset-*)`, so browsers keep content inside the safe area.
  - The fixed header and blur are therefore inset by the browser on notched devices.
  - No change; confirm on devices in 7B.
- **Dynamic viewport:**
  - The Hero, Showreel and Work sections use `svh` (stable while toolbars move).
  - Playground uses `100vh` like the source, so with a mobile toolbar shown its bottom edge sits under the toolbar on both sites.
  - Flagged for 7B device checks, not changed.

## 7. Intentional deviations

1. **Hero minimum height of 630px** (from Phase 4, previously undocumented).
   - On viewports shorter than 630px the original Hero follows the viewport height, and its statement ("Transforming Visions…") is pushed above the top of the page. At 844×390 it starts 164px above the page, so landscape-phone visitors never see it. Local keeps the Hero at least 630px tall, so the statement shows below the wordmark.
   - Result: the homepage is 240px taller at 844×390 and 30px taller at 1440×600, and identical at every height of 630px or more.
   - **Owner decision (D083):** retained as an intentional responsive and accessibility improvement over the original. The extra height is accepted.
2. **Footer and card wraps at 320px** do not reproduce the source's overrun and overlap (section 3).
3. **Contact horizontal clip** prevents sideways scrolling under enlarged text (accessibility, non-disruptive).
4. **Already approved deviations, measured across all widths:**
   - **D080:** fixed header on all 20 routes, and the sliding footer on Case Study pages. Local is 169–170px shorter than the original from 1728px.
   - **D081/D082:** the listing CTA on the 16 project routes, compared with the original's page-specific CTAs:

     | Pages | ≥ 1728 | 810–1727 | < 810 |
     | --- | --- | --- | --- |
     | Work pages | +200 | +100 | +150 |
     | /case-study and Case Study pages (with the D080 footer) | −170 | −263 | −452 |

## 8. Text resilience

Two stress tests ran on the eight templates at 1440 and 390: WCAG 1.4.12 text spacing in Chromium, and a 20px minimum font size in Firefox.
- **Contact:** fixed (item 6).
- **Remaining clipping:**
  - The Book a call label in the approved Phase 6H button (D079) has a fixed 207×58px animated mask. Under 0.12em letter spacing its label is partly clipped (80% visible at 1440, 50% at 390). The link's accessible name is unaffected. Changing the mask would alter the approved button, so this is reported, not changed.
  - At a 20px minimum font, the 9px CTA labels ("COLLABORATE … LAUNCH") no longer fit one row on phones, and "LAUNCH" is half clipped. The five Contact action labels lose about 10% inside their rolling-label windows.
  - Both are decorative or duplicated text. Under D083 these, and the Book a call mask, move to Phase 8 accessibility remediation, with final verification in Phase 9.

## 9. Validation

| Check | Result |
| --- | --- |
| TypeScript, ESLint | pass (ESLint with zero warnings) |
| New spec `tests/e2e/phase-7a.spec.ts` | 35 tests in each engine (23 width tests, 6 fix tests, 6 viewport tests), 105 in total; part of the runs below. All pass. |
| Development e2e, full suite, Chromium/Firefox/WebKit | 585 tests: 578 passed, 7 skipped, 0 failed (45.9 min). All 7 skips are pre-existing: 3 production-only route-isolation checks, and 4 Chromium-only touch tests (Playground and 6F) in Firefox and WebKit. |
| Production e2e (isolated build) | BUILD_ID `mv12aKsYvz7krtvaeA3b6`, full suite, all three engines: 585 tests, 551 passed, 34 skipped, 0 failed (36.8 min). The skips are pre-existing: development-only fixtures and probes (component gallery, motion counters, provider harness) and Chromium-only touch tests in Firefox and WebKit. |
| Visual suite (Chromium, immutable references, unchanged tolerances) | 225 passed, 27 skipped (the opt-in whole-page pixel cases), 0 failed. Same as Phase 7A.2. |
| Production build (isolated copy) | pass, 23 static pages, BUILD_ID `mv12aKsYvz7krtvaeA3b6` |
| Original reference integrity | 567 of 567 captures match their recorded size and SHA-256; none tracked or changed |

The new spec, `phase-7a.spec.ts`, covers:
- **Overflow, header, blur and CTA variant** at the 16 extended widths and 7 boundary widths: all 20 routes in Chromium, the 8 templates in Firefox and WebKit.
- **The fixes:**
  - the pill threshold at 360px, with the approved wrap below it;
  - footer labels, from 430 to 320;
  - card titles against the category;
  - Contact under text spacing;
  - the tablet header at 809/810/1024/1199/1200;
  - whole 21px Resume lines in every engine.
- **Landscape, short and zoomed viewports:** no overflow, and a reachable menu that closes with Escape.

Existing assertions and tolerances are unchanged, and no retries were added. The isolated Firefox failure from Phase 7A.2 (1 in 192 runs) did not recur in these runs and stays a Phase 9 risk.

## 10. Housekeeping

- **Duplicate proposal IDs.** The 2026-12-18 proposals reused P001–P007, which already identify the Phase 1 proposals. They are renumbered **P021–P027**, the next unused IDs, with statuses unchanged. Cross-references are updated in DECISION-LOG, PROGRESS, ROADMAP and CLAUDE.md.
- **ARCHITECTURE.md.** Updated:
  - current through Phase 7A.2;
  - shared surfaces (fixed header D080, CTA variants D081/D082, blur on 19 routes);
  - actual component directories;
  - `motion-curves.ts` and `visible-track.ts`;
  - `tests/fixtures`.
- **TESTING-GUIDELINES.md.** Updated:
  - the visual suite is the active geometry comparison, and only the whole-page pixel cases stay opt-in;
  - `PW_REUSE_PREVIEW` for the running preview;
  - the limits now state emulation against physical devices.
- **External reference backup.** Still planned and not created. No destination has been approved, so none was used.

## 11. Gallery

The gallery is Git-ignored, at `docs/migration/evidence/phase-7a/index.html`. It shows original, before (`f422c55` rules restored by injected CSS) and after for:
- the Introduction pills at 360;
- the footer at 390;
- the /work card at 361;
- Contact under text spacing at 390;
- the tablet header at 1024;
- the Firefox Resume list at 767.

## 12. Remaining issues

- Hero minimum height: retained under D083 (section 7).
- Text-resilience clipping in the fixed Book a call mask and the 9px CTA and Contact labels (section 8): Phase 8 remediation, Phase 9 verification (D083).
- Real-device behavior is untested: touch, the iOS and Android toolbars and dynamic viewport (Playground `100vh`), safe areas, zoom gestures and performance.
- Pre-existing items, unchanged:
  - provisional media and icons, including the Tech Stack tool icons and their divider lines, which the source draws with the icons;
  - the 15 original videos;
  - rights and General Sans;
  - the isolated Firefox failure (Phase 9).

## 13. Recommended Phase 7B scope

1. **Real iOS Safari and Android Chrome**, at minimum one notched phone, one 360px Android and one tablet:
   - navigation, menu and focus;
   - fragments and history;
   - touch scrolling with Lenis (`syncTouch` off);
   - the toolbar and dynamic viewport (Hero `svh`, Playground `100vh`);
   - safe areas in landscape;
   - pinch zoom and text-size settings.
2. **The custom cursor** deferred from Phase 6H (D079): implement or confirm the source cursor dot on fine pointers only.
3. **Touch interactions:**
   - Book a call press states;
   - the footer tile and rolling-label hover fallbacks on touch;
   - the Resume controls;
   - Playground gestures (7C).
4. **Device performance profiling:** the Hero canvas, the marquees and the scrubbed sections on mid-range Android.
5. **Re-run the Phase 7A spec** after any 7B change.

## 14. Approval and checkpoint

Under D083 the owner approved Phase 7A, including all six corrections and the retained Hero minimum height, and authorized one commit, "fix: optimize responsive layouts and breakpoint behavior", and a normal push of `migration/framer-to-nextjs` as kasaneii.

- The validation results above were reused: the implementation and test files are byte-identical to the validated build.
- The checkpoint includes the proposal renumbering and the documentation reconciliation (section 10).
- Not included: the comparison gallery, protected references and evidence. They are Git-ignored.
- Not authorized: Phase 7B, video recovery, asset integration, hosting or deployment.
