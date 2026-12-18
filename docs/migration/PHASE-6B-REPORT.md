# Phase 6B — Hero and Introduction motion

13 December 2026 · D069 · Approved under D071 on `migration/framer-to-nextjs`. Phase 6A is approved. Both batches remain uncommitted on 22542a9. No production rebuild.

## What the browser showed and what changed

Playwright Chromium inspected the [original homepage](https://katepearzel.framer.website/) alongside the retained Phase 1 captures and [motion map](PHASE-6A-REPORT.md). Compared 1920 and 1440 × 1000, 768 and 390 × 900 at DPR 1. The entry and pointer traces, browser animation records and sampled colors inform the fits below. Network and hydration latency varied. Compare corresponding stages, not identical timestamps.

### A02 · Hero

- **Field.** The source acquired WebGL2. Samples across 11 columns showed an opaque, horizontally travelling band through #171717, #1c3c82, #3563b4, #6293c7 and #efff82. The green channel crossed 140 at roughly 52–70% of Hero height. The crest moved left with variable speed. Mouse probes did not isolate a change in displacement. The shader and exact time function remain unknown.
- **Local fit.** The full-section Canvas 2D surface shifts columns along a sampled color ramp at normal opacity. The sinusoid uses a center near 61.5% of height, amplitude 8.6% landscape or 9.5% portrait, and 3.45 or 2.9 radians per Hero height. A modulated nine-second cycle approximates the observed speed of roughly 0.5–0.95 rad/s. The source and preview show the same dark upper area, rolling blue band and light lower area. Crest phase, contour and color interpolation vary. No frame-by-frame parity claim or inferred mouse distortion.
- **Texture.** A static, normal-blend grain layer at 5% sits above the field and below the approved gradient, copy and thumbnails. The original grain image (asset-051) stays excluded. Local seeded black alpha noise fills a 400 × 400 tile repeated every 200 CSS px at all widths. Density and fine contrast are estimates. The separate cover uses inverted noise at 2.7% effective opacity and a fitted five-step movement per second. No asset request, copied runtime or new dependency.
- **Cover.** Observed on initial visits, reload and fresh Work → Home navigation. The dark cover centers “Create with Kate” and “A design developer, redefining digital” at 48/14px desktop and 32/9px phone. Animation records show the label scaling 2 → 1 over 970ms, words losing 2px blur over 800ms starting at 125/225/325ms and the subtitle scaling 1.5 → 1 over 800ms after 700ms. Alpha rises from .001 to 1. Sampled curves approximate the easing. Framer's wait varied by seconds. Locally the cover rises one viewport at 2.25s over .52s, independent of media. The approved header starts at .5s and settles underneath.
- **Reveal.** Heading, statement and wide five-thumbnail row rise from +300px to rest at full opacity, in that order. Local starts are 2.3/2.4/2.5s with a one-second fitted spring and about 4.5px overshoot. The real heading remains accessible instead of importing the source SVG mask. No independent extra label reveal was evident. Transforms clear at rest. The image row retains its 1728px breakpoint.
- **Recovery.** Entry skips fragments, restored scroll, document history restores, reduced motion and existing header focus. Focus, scroll or page hide can finish it early. CSS and a separate JS timeout bound the cover to 3.6s even if initialization or the animation clock fails. Source history replay and reduced-motion timing were inconclusive. These safeguards prioritize access.

### A09 · Hero pointer

The 16px #7c7c7c dot tracks mouse coordinates directly at x − 9, y − 11. Entry takes approximately .2s. Local exit reverses the fade on leave or blur. A GSAP setter avoids React updates. The decorative dot cannot intercept clicks, replace the native cursor or appear on touch-only or reduced-motion layouts. Exact exit easing remains a fit.

### A03 · Introduction

The original [#intro](http://127.0.0.1:3000/#intro) target coexists with #introduction. Each of 14 pills enters once when it reaches the viewport, scaling .5 → 1 and fading 0 → 1. The fitted exponential takes 1.3s. Delays in DOM order are 300, 100, 100, 100, 300, 200, 300, 200, 400, 400, 400, 100, 500 and 100ms from 390/1280 traces. Scrolling back restores the section scale without replaying pills. Experience and biography showed no separate entrance.

At 1728px and wider the section sticks at the top with the experience block at 100px. Scale follows scroll reversibly from 1 to .4 over two viewport heights starting when the lower edge enters view. At 1920 × 1000 the measured scales were:

| Scroll Y (px) | 900 | 1100 | 1300 | 1600 | 2300 | 2900 |
| --- | --- | --- | --- | --- | --- | --- |
| Source | .9643 | .9043 | .8443 | .7543 | .5443 | .4 |
| Preview | .9646 | .9046 | .8446 | .7546 | .5446 | .4 |

The .0003 scale difference amounts to about .12px at the visible top edge. Local sticky positioning releases after the next section covers it (about y2782 here). The source remains sticky longer underneath. At y2900 the source top is 235px versus −1665px locally, outside the visible transition. Recheck this boundary with Showreel and in 6G. At 1440, 768 and 390 the Introduction scrolls normally. At 768 the source and preview top positions were 900, 450, 0 and −400px at scroll 0, 450, 900 and 1300px.

## Validation and limits

- TypeScript and ESLint passed. **27/27 development functional checks**, nine per engine in Chromium, Firefox and WebKit, and **18/18 Chromium visual checks**, no skips or retries needed in the final runs. A moving header initially produced 22.00000095px versus 22px. Waiting for actual settlement fixed sampling without widening tolerances.
- Default 1440 × 1000 entry, refresh, pointer movement and exit, keyboard interruption, menu focus, navigation, two Work/back cycles, failure to allocate the field and script-free rendering passed. Additional blocked-script probes in all three engines confirmed the CSS timeout exposed the heading. No unexpected runtime or hydration errors surfaced. One field painted on return and none after departure. 1920 scroll and reverse, resize through 1024, 390 and 320, emulated 390 × 900 touch at DPR 3, live motion preference changes and direct fragment access passed. Physical device coverage remains open.
- Reduced motion keeps a static crest and fine grain, visible text and pills, with no loader, pointer, entrance or scrub. Without JS or Canvas 2D the underlying CSS gradient and server content remain available.
- Settled Chromium element checks use reduced motion for static references and normal motion for assembly after entry. Maximum absolute deterministic differences in CSS px were **.344, .500, .500, .500, .141, .078, .064, .063 and .083** at 1920, 1440, 1280, 1024, 768, 430, 390, 375 and 320 respectively. Desktop thumbnails matched. The approved 320px No-Code Builder wrap adds 20.8px. No unintended horizontal overflow or change to section order. No pixel score for independent procedural frames.
- **Lifecycle and cost.** One provider, Lenis .0775 and the existing GSAP ticker. Scoped matchMedia reversion cleans up triggers and tweens. Observers and listeners disconnect on unmount. The field pauses when offscreen, hidden or reduced. The smooth color buffer scales with DPR divided by three, capped at 640 × 400. The 1920, 1440 and 390 captures used 640 × 333, 480 × 333 and 130 × 300. Median / p95 intervals between canvas writes were 19.3/33.4, 16.7/20.4 and 16.7/17.9ms respectively. These include development screenshot overhead and are not render durations. Profile wide-screen pixel writes, grain encoding and compositing on real hardware in Phase 8.
- SHA-256 matched **1,250/1,250** original references and **6/6** approved Hero images. No new production assets or external runtime requests. All 15 original videos remain mandatory. Artwork, Playground images, CV, General Sans, external links and outstanding rights remain open.

## Review material

Open `.git/phase6b/comparison.html` locally for paired entry, settled, pointer, zoomed grain and Introduction views. The same excluded directory contains `entry-*`, `field-*`, `track-*`, `follow-*`, `scroll-*`, `source-*`, `mobile-*`, `preview-*`, `geometry/<width>/`, `assembly/`, `functional.json` and `settled.json`. The source cover still obscured some early captures. The gallery selects visible stages and labels independent clocks.

**Files changed in 6B** — `src/app/{page.tsx,home.css}`, `src/components/home/{home-hero.tsx,home-introduction.tsx,home-motion.tsx,hero-field.ts}`, `src/lib/animation/motion-curves.ts`, `tests/e2e/phase-6b-home.spec.ts`, `tests/visual/home-phase-{4a,4e}.spec.ts`, README, animation guidelines, progress, roadmap, decision log, 6A review status and this report.

[Homepage](http://127.0.0.1:3000/) · [Introduction](http://127.0.0.1:3000/#intro) · [Work](http://127.0.0.1:3000/work) · [Contact](http://127.0.0.1:3000/contact) · [Resume](http://127.0.0.1:3000/resume) · [Playground](http://127.0.0.1:3000/playground) · [Components](http://127.0.0.1:3000/dev/components) · [Phase 5 production baseline only](http://127.0.0.1:3101/)

**Review gate.** Approved under D071 following provisional acceptance under D070. See [6B.1](PHASE-6B-REFINEMENT.md) for the revised sticky release, grain and timing results. Proposed 6C order is Showreel boundary and frame motion, Work history interactions, then Recent works card states using only cleared media. Keep 6A fitted timings and the 3.59px vertical menu difference at 1024px for 6G. No artificial shared page transition.
