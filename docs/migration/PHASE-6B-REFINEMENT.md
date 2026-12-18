# Phase 6B.1 — Hero and Introduction refinement

13 December 2026 · D070 · Owner approval confirmed under D071. Continues the uncommitted [6B implementation](PHASE-6B-REPORT.md) on migration/framer-to-nextjs at 22542a9.

## Introduction release

Chromium inspected the [Framer homepage](https://katepearzel.framer.website/), the 6B preview and this revision. At 1920 × 1000 the source Intro sits below the 1000px Hero. Its 782.453px box stays sticky at top 0 inside a 19,007.203px container through Contact. The intervening wrapper uses display contents. Overflow is visible there. Later opaque layers cover it, including the Showreel stage beginning at document Y 1782.453. The source's moving media and the current static Showreel frame differ.

6B removed sticky positioning when the scale tween ended near Y 2782. Between Y 2781 and 2783 the hidden top jumped from +234.62 to −1548.26px. The original stays sticky until the full container bottom reaches the unscaled box bottom. This was independent of wheel smoothing.

The wide motion context now keeps CSS sticky for its lifetime. Native layout determines the release, and later sections paint above it in isolated stacking contexts. Neither the ScrollTrigger scale range nor document flow changed. Both fragment targets sit at the untransformed flow position so Lenis can return from below the section. No pin spacer, synthetic scroll length or new clipping.

| CSS px | Original | Before | After |
| --- | ---: | ---: | ---: |
| 1920 sticky start | 1000 | 1000 | 1000 |
| 1920 release | 18224.75 | ~2782 | 18225.58 |
| 1728 release | 17848.45 | ~2782 | 17849.16 |
| 1920 transformed top at Y 1300 | 60.91 | 60.80 | 60.80 |
| At Y 2900 | 234.74 | −1665.26 | 234.74 |
| At Y 18225 | 234.49 | −16991.26 at 18226 | 234.74 |
| At Y 18325 | 134.49 | −17091.26 at 18326 | 135.31 |

The 0.83/0.70px residuals follow existing parent heights. At 1920 the reversible scale is .9646 at Y 900, .8446 at 1300 and .4 at 2900, within .0003 of source. At 1727, 1440, 768 and 390 both versions use normal flow. Tested the boundary in both directions, wheel activity, anchor return and later section coverage. No visible jump, exposed underlay, blank seam, unintended overflow or extra scroll distance in the samples.

## Field and texture

Reviewed the 94-image 6B comparison set and underlying samples. The largest variable difference is wave phase, particularly at the right edge of the blue band. Source green-channel 140 crossings ranged from 52–70% of height at 1440/1920 and 51–70% at 390. The fitted amplitude, leftward movement, palette and native pointer response remain appropriate. Kept the existing wave, opacity, layer order and 16px mouse follower. No repeatable pointer displacement of the source canvas was found.

A consistent difference was weaker grain in the light lower area. Source alpha statistics showed about 38% transparent samples, mean 100 and standard deviation 97 on a 0–255 scale. Local seeded noise now approximates those statistics independently, still 400 × 400 repeated at 200 CSS px and 5% opacity. No original texture pixels were imported. In the 1440px crop at x 10–36%, y 86–90%, mean absolute adjacent green-channel difference was **3.04 original / 2.29 before / 3.07 after**. At 390 it was 3.02 / 2.22 / 2.98. The dark 1440 crop (x 50–72%, y 30–34%) remains slightly grainier at .23 versus .12. These are local contrast indicators, not frame parity scores. Carry fine contrast, wave phase, loader timing fits and the 1024px menu Y difference of 3.59px into 6G.

## Canvas measurements

Same machine and headless Chromium 159.0.8154.6, development server, 1000px viewport height, one 3.3s sample per condition after warmup without screenshot capture. Timed canvas width read at draw entry through putImageData return. Intervals measure consecutive draw starts. Main-thread task share uses Chromium TaskDuration over elapsed time. Values are before → after. Delays over 25ms indicate late submissions relative to 60Hz, not measured display drops.

| Width / DPR | Buffer | Draw median/p95 ms | Interval median/p95 ms | Late / total | Task % |
| --- | --- | --- | --- | --- | --- |
| 1280 / 1 | 427×333 | .9/4.0 → .5/1.3 | 17.4/22.9 → 16.6/19.1 | 5/189 → 0/198 | 15.5 → 8.1 |
| 1440 / 1 | 480×333 | .6/2.8 → .5/2.5 | 18.2/20.6 → 17.1/19.9 | 1/181 → 2/189 | 9.2 → 9.2 |
| 1920 / 1 | 640×333 | .8/3.4 → .6/1.5 | 23.7/28.0 → 20.8/22.7 | 35/138 → 0/158 | 10.1 → 6.9 |
| 2560 / 1 | 640×250 | .6/2.9 → .5/1.0 | 32.7/38.3 → 32.0/33.4 | 99/100 → 102/102 | 6.4 → 3.7 |
| 1920 / 2 | 640×333 | .7/1.4 → .6/1.2 | 19.3/21.1 → 21.4/23.1 | 2/170 → 0/154 | 7.9 → 6.5 |

- At 1920 DPR 1, column computation and writes took .6ms median versus .2ms upload before. Reused column offsets now allow contiguous row writes. The immutable encoded grain tile is cached across mounts. Strict Mode encoded it twice before (9.5 + 7.9ms here) and once after (5.4ms). Resolution and animation ownership are unchanged.
- At 1920 DPR 1 pointer event to next animation-frame callback p95 was 8.3 → 1.8ms with placement error below .001px. First 600px wheel event to scroll was 18.7 → 20.2ms. At 2560, added to stress display area beyond the buffer cap, it was 25.4 → 32ms. At DPR 2 the baseline wheel moved 300px, so the repeat scaled wheel input and explicitly waited for the offscreen threshold. Exclude the unconfirmed DPR 2 baseline offscreen window and differing gestures from input comparisons.
- Confirmed offscreen windows (380ms) and simulated hidden windows (440ms) produced zero draws after refinement. Painting resumed in each case. Headless visibility changes were simulated with document.hidden and visibilitychange. Physical background tabs, refresh rates and GPU costs remain unverified.
- Draw costs improved in these samples, but total frame pacing remains mixed. At 2560 every after interval exceeded 25ms despite low CPU draw cost. DPR 2 median intervals also increased. These short automation samples cannot isolate compositor or host scheduling costs. Profile on hardware in Phase 8 before changing resolution or renderer.

## Validation

TypeScript and ESLint passed. Development Playwright passed **33/33** targeted cases (11 each in Chromium, Firefox and WebKit), including release and reverse, both anchors from below, resize, pointer tracking, header/menu focus, loader and allocation failure, reduced motion, touch emulation, visibility cycles and two Work/back cycles. No stale dot updates or departed field paints observed. Lenis .0775, one provider, one GSAP ticker and the approved header remain unchanged.

Chromium passed **18/18** focused comparisons, nine static and nine settled assembly checks. No skips, flaky results or relaxed tolerances. At 1920, 1440, 1280, 1024, 768, 430, 390, 375 and 320px, maximum deterministic Hero/Intro element errors were .344, .500, .500, .500, .141, .078, .064, .063 and .083px. Approved 320px wrapping remains. All 1,250 reference and six approved Hero SHA-256 hashes matched. No new dependencies, production images or tracked QA outputs.

**Files** — `src/components/home/{home-motion.tsx,home-introduction.tsx,hero-field.ts}`, `src/app/home.css`, `tests/e2e/phase-6b-home.spec.ts`, `tests/visual/home-phase-{4a,4e}.spec.ts` (separate evidence paths), README, animation guidelines, decision log, progress, roadmap, 6B review status and this report.

**Local evidence** — Open `.git/phase6b1/comparison.html` for the paired captures, scroll table and timing results. Adjacent `ancestors.json`, `{original,before,after}-<width>.json`, `*-perf-*.json`, `geometry/`, `assembly/`, `functional.json` and `settled.json` hold raw evidence. The previous 94-image gallery remains at `.git/phase6b/comparison.html`. Both directories are outside tracked files.

[Home](http://127.0.0.1:3000/) · [Introduction](http://127.0.0.1:3000/#intro) · [Work](http://127.0.0.1:3000/work) · [Contact](http://127.0.0.1:3000/contact) · [Resume](http://127.0.0.1:3000/resume) · [Playground](http://127.0.0.1:3000/playground) · [Gallery](http://127.0.0.1:3000/dev/components) · [Unchanged Phase 5 production baseline](http://127.0.0.1:3101/)

**Review gate** — Approved under D071. See [6C](PHASE-6C-REPORT.md) for the subsequent overlap checks. All 15 original videos and existing asset, typography, CV and link clearances remain release requirements.
