# Phase 5E — Playground and standalone Résumé

Implemented on `migration/framer-to-nextjs` for owner review. The approved Phase 4 checkpoint remains `ee490dc6cec6ae2b2b6fe971b5fabe971287137a`.

## Playground

- `/playground` uses a dedicated, clipped viewport with the audited `#f4f4f7` background and the existing header. The desktop header keeps the published email action and Philippine clock. From 810px through 1199px the full identity is left-aligned at 14px, the clock is hidden and the email action stays visible. Mobile keeps the compact identity and menu. The source has no shared footer or visible gesture instructions. The rebuilt field adds screen-reader instructions, keyboard arrow controls and a focus indicator. The Framer platform badge is absent.
- The server emits the Playground heading and initial field. The audited Instrument Serif 400 normal heading uses a 350:120 scale, −0.05em tracking, a 90% width and 134px top inset at 1728px and above. It uses an 80% width and a 401px top inset from 810px, then 355px below 810px. The title sits behind the tiles.
- The audited field starts at x=0 and y=75px, with a viewport-height clipping region, 64px gutters and 400/300/200px square tiles at the same breakpoints. The 75px header strip remains outside the field. The field recycles tiles in both directions using the audited 20-image coordinate sequence. The source has no edges, image click action, custom zoom or reset control. The field starts at its audited origin on a fresh entry. Panning does not scroll the document.
- Pointer and touch share capture and cleanup. Drag tracks both pointer axes at 1:1. Wheel input uses the audited 0.4 multiplier and ±120 CSS px input cap per axis, after normalizing nonpixel deltas. Arrow keys move one tile pitch. The field opts out of Lenis locally using `data-native-scroll`. It cleans up the wheel listener and resize observer and releases capture on cancel, loss, or unmount. The shared GSAP/Lenis provider and ticker are unchanged. All inputs move directly, including under reduced motion. The source's entrance scale and tile reveal, eased motion, velocity-dependent blur and release inertia remain assigned to Phase 6.
- All 20 original images are available in the local audit. Each still needs production clearance, including the rights to any third-party and client material it contains. Every intended placement uses a provisional, centered frame with the exact original aspect ratio. Playground reuses the approved Instrument Serif and shared header typography and bundles no new assets or runtime URLs. [Playground image placements](04-ASSET-INVENTORY.md#phase-5e-playground-image-field)

## Nine-width Chromium comparison

Existing thresholds remain at 1 CSS px. The comparison uses the audited viewport heights, DPR, locale and time zone. The Playground table covers the field, heading, every visible square and each corresponding contained frame. Header comparisons use the original clock capture time. The menu trigger matched at all nine widths. The visible identity, location and contact action measurements stayed within 1.00 CSS px. The mesh intentionally continues beyond the viewport, and the document has no horizontal or vertical overflow. The comparison settles the source by excluding its sampled offscreen reveal transforms. Imagery and deferred effects remain outside these geometry results.

The Résumé audit confirms absence of the shared footer at all nine widths. The correction removes only the shared footer from that route. The previously approved shared header, anchors, profile, project links and email copy action remain in place. The shared Contact, home and listing footers remain as before. Résumé measured component geometry stayed within 0.40 CSS px. Total document height differs from the original by at most one CSS px due to subpixel rounding.

| Viewport (CSS px) | Playground visible tiles | Playground max delta (CSS px) | Résumé height before | Résumé height after | Original Résumé height |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1920 × 1000 | 10 | 0.03 | 6424 | 5760 | 5760 |
| 1440 × 1000 | 12 | 0.03 | 6424 | 5760 | 5760 |
| 1280 × 1000 | 12 | 0.03 | 6424 | 5760 | 5760 |
| 1024 × 1000 | 9 | 0.03 | 6260 | 5596 | 5596 |
| 768 × 900 | 12 | 0.03 | 5819 | 5155 | 5155 |
| 430 × 900 | 8 | 0.13 | 6504 | 5840 | 5840 |
| 390 × 900 | 8 | 0.13 | 6686 | 6022 | 6023 |
| 375 × 900 | 8 | 0.13 | 6759 | 6095 | 6095 |
| 320 × 900 | 8 | 0.13 | 7282 | 6618 | 6619 |

## Validation and evidence

TypeScript and ESLint passed. Chromium passed 27 visual checks across Playground, corrected Résumé and the unchanged Contact layout. All 37 focused functional checks passed across the final targeted runs, including desktop drag and wheel, native Chromium touch and cancellation, keyboard and reduced motion, repeated entry and Lenis scroll handoff, and rendering without scripts. The regressions cover the homepage, both listings, all 14 project detail routes, both Work wraparound links, Contact and Résumé anchors and copy-email. Chromium reported no unexpected runtime or hydration errors. All 1,250 original reference hashes and all six approved Hero hashes matched. The 20 [audited content routes](route-inventory.md) returned HTTP 200 in development. The malformed Framer project route returned 404 as expected.

- Playground originals and local initial screenshots appear side by side in `.git/phase5e/visual/playground/{1920,390}/source-and-preview.png`. Each width has its own `geometry.json`.
- Desktop drag/wheel and mobile touch states are under `.git/phase5e/interactions/`.
- Résumé before/after and bottom crops are under `.git/phase5e/visual/resume/{1920,390}/`, with the original and corrected side-by-side in `comparison.png`. The nine width-specific files record the retained About line counts and corrected page heights. Measurements and images remain local to the repository metadata directory.

Changed `src/app/playground/{page.tsx,playground-field.tsx,playground.css}`, `src/app/resume/page.tsx`, the focused Phase 5D/5E functional and visual specs, progress, roadmap, decision log, Phase 5D report and consolidated asset inventory.

[Playground](http://127.0.0.1:3000/playground) · [Résumé](http://127.0.0.1:3000/resume) · [Contact](http://127.0.0.1:3000/contact) · [Home](http://127.0.0.1:3000/) · [Work](http://127.0.0.1:3000/work) · [Case Studies](http://127.0.0.1:3000/case-study) · [Component gallery](http://127.0.0.1:3000/dev/components)

## Phase 5F readiness

- Structural coverage includes Home, Work and Case Studies listings, 11 Work details, three case-study details, Contact, Résumé and Playground, for 20 routes. Preserve the approved listing and Contact/Resume responsive recoveries, Upcountry facts width, narrow project title reflow, 320px Hero pill and 320/375px testimonial constraints, and both approved Work wraparound links.
- Preserve original audited external URLs until replacements are approved. Dribbble returned 404 in Phase 5D. LinkedIn and the portfolio domain remain unverified. The original CV needs distribution clearance and download integration. The Résumé email copy control retains a scoped Inter Display fallback until the official licensed General Sans Regular 400 normal web kit is available. The shared and route-specific media slots remain provisional. All 15 original videos are mandatory for release, alongside the existing playback mapping, rights and delivery requirements.
- For 5F, run the nine-width functional and reference matrix across Chromium, Firefox and WebKit, including direct routes, history, menu keyboard focus, anchors and copy-email, project chains, responsive overflow, Playground pointer, touch, keyboard and reduced motion, and Lenis handoff. Check a production build, including the gallery returning 404 and route assets resolving locally. Track unresolved external, asset and typography items independently of structural results. The complex entrance, Hero canvas and grain, ticker, pinned and scroll effects, and exact GSAP/Lenis and Playground motion remain Phase 6.
