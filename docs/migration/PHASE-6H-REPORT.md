# Phase 6H — Visual and animation parity refinements

18 December 2026 · **Approved (D079), with Phase 6H.1 completed.** This report is part of the checkpoint commit "fix: refine homepage gradients and animation parity" on `migration/framer-to-nextjs`, above `5c755d28fba03c165108c0f3a2c5e1126739ff50` (Phase 6 checkpoint, D077). The Phase 6 documentation reconciliation is a separate, following commit. Main remains at `0bada3c`. No deployment or Phase 7 work.

## Executive summary

All three original discrepancies and the two found in the owner's later manual review are fixed and validated against [the Framer source](https://katepearzel.framer.website/). The later two are covered under "Revision: Modern Techstack heading and CTA gradient spot" below. A final verification pass (next section) re-checked the three original requests. The wave and Testimonials gradient already matched. The hover needed one more fix: the End State entrance of "LET'S TALK!".

1. **Tech Stack → Testimonials transition.** The original uses a raster wave (asset-025) that was never implemented locally. It now ships as the original PNG, with the original placement, rotation and breakpoint offsets. At 1920px the mean error against the original fell from 58.07 to 3.36 (0–255 scale).
2. **Final testimonial card.** The local CTA gradient was an opaque CSS approximation whose box starts above the CTA, so it painted over the lower half of Chris Nutbeen's card. The original artwork (asset-033) is transparent there. Replacing the approximation with the original artwork makes the card fully visible at all nine widths, with no layout change. The revision later switched this layer to the AVIF the live page actually receives.
3. **Book a call hover.** I rebuilt it from the Framer component's variant definitions:
   - Default → Start, then an automatic Start → End after 500ms;
   - the source's "sticky" leave (leaving during Start goes to End);
   - a 0.4s spring with bounce 0.2, expressed as a CSS `linear()` curve.

   Geometry and duration match within about 1px and 20ms where sampled.

The owner confirmed both gradients are their own artwork (D078). The new layers use unmodified source files: the archived PNG for the wave, and Framer's delivered AVIF for the CTA field. No Framer runtime, hosted asset or new dependency is involved.

I'm not claiming full 1:1 parity. Measured differences are listed under "Remaining differences". They are mostly pre-existing gates such as rights-pending portraits and logos and the provisional CTA ticker, plus a few CSS-versus-Motion approximations.

**Links:** [Local preview](http://127.0.0.1:3000/). For the local comparison gallery, open `docs/migration/evidence/phase-6h/index.html`. It's Git-ignored and references 256 images:
- nine widths of Testimonials and CTA frames, with "Local now" recaptured in the final verification;
- onset-aligned Book a call frames for four scenarios at 1920 and 390;
- the wave and gradient metric tables;
- Techstack reversal frames at 1920 and 1728;
- CTA triptychs at nine widths.

## Phase 6H.1: homepage bottom-edge blur and closure

**Source.** The original homepage has a fixed 150px band of eight `backdrop-filter` layers in a `position: fixed` container (z-index 9, `pointer-events: none`, opacity 1). I checked it at 1440, 768 and 390:
- Radii are 0.078125, 0.15625, 0.3125, 0.625, 1.25, 2.5, 5 and 10px, with z-index 1–8.
- Each layer is masked with `linear-gradient(transparent a%, black a+12.5% a+25%, transparent a+37.5%)`, where a steps by 12.5%. The last two masks are open at the bottom edge.
- The height is 150px at every width. It doesn't depend on the viewport and is present at every scroll position.
- The original menu overlay (z-index 10) covers it.

These are the same values as the local `ViewportBlur` used on Contact and Playground. Its layers rely on source order instead of explicit z-index 1–8, which paints the same way.

**Change.** The homepage renders the existing `ViewportBlur` after the footer (`src/app/page.tsx`). No new component, style, animation owner or script was added. GSAP, ScrollTrigger and Lenis are untouched.

The approved 6F accessibility behavior carries over:
- the band disappears while any element shows a keyboard focus ring, so focus is never obscured;
- it's removed under reduced motion, reduced transparency and forced colors;
- `aria-hidden` and `pointer-events: none` let content underneath receive the pointer.

The local menu `<dialog>` renders in the browser's top layer, above the band, as the original menu is.

**Comparison** (mean absolute RGB error against the original, bottom 150px only, matched scroll positions, before → after):

| Width | Testimonials top | Last card mid | Last card top | CTA approaching | CTA top |
| --- | --- | --- | --- | --- | --- |
| 1920 | 4.50 → 3.66 | 5.80 → 5.06 | 3.76 → 3.25 | 6.37 → 4.14 | 3.47 → 3.06 |
| 1440 | 5.71 → 4.88 | 4.99 → 4.37 | 4.15 → 3.79 | 4.76 → 4.36 | 8.06 → 7.66 |
| 768 | 9.97 → 9.15 | 14.50 → 8.14 | 8.81 → 6.95 | 8.70 → 6.94 | 91.9 → 91.8 |
| 390 | 18.80 → 18.01 | 19.29 → 11.79 | 16.62 → 16.45 | 15.41 → 15.18 | 60.58 → 59.56 |

Every frame moves closer to the original. Visually, "Get in Touch" now dissolves into the bottom edge the same way at 1920 and 390.

The remaining band error comes from content that is still different underneath:
- the original's "Made in Framer" badge;
- rights-pending logos and portraits;
- the empty CTA ticker, which also causes the large CTA-top values at 768 and 390.

**Interaction.** Tests at 1440, 768 and 390 in three engines check:
- the layer values and the 150px box;
- `elementFromPoint` under the band resolving to Book a call;
- a hover through the band changing the button's state;
- the band hiding during keyboard focus and returning on blur.

A further test checks that the open menu covers the band and that reduced motion removes it.

**Frame pacing** (animation-frame intervals during a scripted 60-step wheel scroll; three runs each, blur on vs hidden):

| Renderer | Width | Blur on: median / p95 | Blur hidden: median / p95 |
| --- | --- | --- | --- |
| Chromium with GPU (NVIDIA RTX 3070 Ti, D3D11, 165Hz) | 1440 | 6.1 / 6.2ms | 6.1 / 6.1–6.2ms |
| Headless Chromium, software rendering (SwiftShader) | 390 | 16.7 / 16.7–16.8ms | 16.7 / 16.7ms |
| Headless Chromium, software rendering | 1440 | 66.7 / 83ms | 16.7 / 16.8–33ms |
| The original site, headless software rendering, same method | 1440 | 50–67 / 67–83ms | 17–33 / 34–50ms |

On GPU hardware the blur costs nothing measurable. The wide headless slowdown is a cost of CPU-rendered `backdrop-filter`; the original shows the same slowdown under the same renderer, so it isn't specific to this implementation. Headless test runs at desktop widths become slower, and the regression suites below still passed. Low-end and mobile GPUs were not measured; that belongs to Phase 7 hardware validation.

**Owner decisions (D079).**
- Keep the sticky End state.
- Accept the measured timing and minor geometry differences.
- Don't reproduce Framer runtime latency.
- Defer the cursor dot to Phase 7.
- Reuse asset-033 on listing and project CTAs only after a direct source comparison, in the asset integration batch.

Listing and project pages are unchanged in this batch.

## Final verification of the three original requests

The Modern Techstack heading and the CTA spot fixes were provisionally approved. This pass re-checked the three original requests against the live source. The screenshots mentioned in the instruction did not arrive, so the live site was the reference throughout.

| Request | Result | Change in this pass |
| --- | --- | --- |
| 1. Tech Stack → Testimonials wave | Already matched | None |
| 2. Testimonials gradient and transition into Get in Touch | Already matched, including Chris Nutbeen's card at all nine widths | None. One related out-of-scope finding: the original's homepage bottom-edge blur. |
| 3. Book a call hover | Mostly matched. One confirmed discrepancy: how "LET'S TALK!" enters End State | Fixed |

### 1. Wave transition

I measured the wave layer at five scroll positions on both sites (section top at +0.9, +0.6, +0.3, 0 and −0.3 viewport heights), at 1920, 1440, 1024, 768, 390 and 320.

| Property | Original | Local |
| --- | --- | --- |
| Offset above section | −400 / −150 / −100px | Same, at every position |
| Box | Full width × width × 1802/3952 (e.g. 875.5px at 1920, 177.8px at 390) | Same |
| Rotation | 180° | Same |
| Fit | object-fit cover | Same |
| Filter and opacity | None, 1 | None, 1 |
| Scroll behaviour | Fixed to the section, no parallax | Same |

The original serves a smaller derivative of the same image to narrow screens; it's the same artwork in the same box.

The pixel error inside the wave band, 30% before Testimonials, is 0.87–1.19 out of 255 at all nine widths. That's encoding noise. Composition, height, wave shape, blur and positioning therefore match. No change was made.

### 2. Testimonials gradient

The atmospheric field behind the end of Testimonials is the upper part of the CTA artwork (asset-033). Its box extends above the CTA over the last cards.

I compared 24px block averages at six matched scroll positions, from Testimonials top to CTA top, at all nine widths (table in the gallery):

- From 1920 to 375, the median block error is 0–1.3 out of 255.
- At 320 it's 5.6–9 for frames d–f, from the approved 320px card constraint (D051) and the pill-wrap offset. The original's cards overflow the right edge there.
- In the CTA frame (h) at 768 and below, the mean is about 32. That comes from the empty, rights-pending project ticker and the footer starting earlier as a result, not from the gradient.

The final-card visibility test still passes at nine widths in three engines. No change was made.

**Out-of-scope finding: homepage bottom-edge blur.** The original homepage has a fixed blur across the bottom 150px of the viewport: eight masked `backdrop-filter` layers from 0.078 to 10px, z-index 9. It's present at every scroll position and width I checked. It's the same effect as the local `ViewportBlur`, which 6F scoped to Contact and Playground only.

It's what blurs the bottom of "Get in Touch" as the CTA comes in; the local letters stay sharp. Adding it would introduce a page-wide layer outside these three requests, so it isn't implemented here. It's listed below for a decision.

### 3. Book a call hover

I recorded each scenario on both sites with a Chrome DevTools screencast. Local frames were compared at the same time after each site's own first visible change. In headless capture the original reacts 150–330ms later at 1920 and about 0ms later at 390.

| Scenario, 1920 / 390 | Original settles (ms after first change) | Local before | Local now |
| --- | --- | --- | --- |
| Enter and hold | 766 / 784 | 833 / 416 | 833 / 766 |
| Leave from End | 283 / 350 | 333 / 417 | 333 / 400 |
| Leave 150ms after entering (sticky End) | 350 / 433 | 433 / 150 | 483 / 433 |
| Re-enter 200ms into the exit | 1,000 / 983 | 1,049 / 650 | 1,066 / 984 |

At 1920 the original captures only about one frame per 100ms, so its settle times are accurate to about ±100ms.

**Already matching.** Settled states match (error at 1920, out of 255):
- **Rest:** error 0.80. The panel edge differs by 0.41px because the original's panel is 571.41px wide, from label text metrics.
- **End:** error 1.81. The difference comes from the known "LET'S TALK!" glyph widths and the source's cursor dot.

These also match:
- the inner shadow (−10px/12px at rest, −24px/24px pressed);
- the underline alpha;
- panel and ring colours (the same RGB values along the edges);
- the rotation directions: avatar through negative angles, YOU through positive, both overshooting past 0°;
- avatar blur and opacity;
- the 0.4s spring;
- sticky End and repeated entry;
- phone exit.

The original's returning phone avatars also slide but are fully transparent, so there's nothing visible to match.

**Confirmed discrepancy.** In the source, End State mounts "LET'S TALK!" inside the row's layout animation. Per-frame sampling at 1024 and 390 shows the text sliding in from the right on the same spring as the avatars. Normalised against the avatar's progress, its start offset is 127.5px on desktop at every frame; on phones it's about 34px. An ancestor with `overflow: clip` crops it to the padded content box: `[27.8, 28, 531.4 × 183]` with a 40px radius on desktop, `[24, 24, 271 × 106]` with 32px on phones. It's removed instantly on exit.

Locally the text appeared at once in its final position. On desktop the YOU circle slid across it for about 150ms, and on phones the End change was a single frame.

**Change** (`home-contact.css`, CSS only):
- the line sits `--enter` px to the right while hidden: 127.5px on desktop, 34px on phones;
- entering End sets the offset to 0, with a `translate` transition on the shared spring that applies only on entry into End;
- End State clips the people layer to `inset(28px round 40px)` on desktop and `inset(24px round 32px)` on phones;
- exit stays instant, as in the source;
- reduced motion shows End in place with no slide.

No new effect, dependency or animation owner was added.

| Desktop offset from rest, about every 33ms (px) | Original | Local now |
| --- | --- | --- |
| From the first End frame | 124.7, 89.8, 50.9, 22.4, 6.3, 0.2, −1.7 | 119.8, 83.7, 46.6, 20.9, 6.5, 0.2, −1.8 |
| Phone overshoot | −0.5 | −0.6 |

The original's phone middle frames run up to about 0.09 of the travel ahead of the spring, from Framer's layout projection; endpoints and overshoot match.

## Revision: Modern Techstack heading and CTA gradient spot

The owner's manual review found two more issues. The screenshots mentioned in the request did not arrive with it, so both issues were located on the live source and the local preview at matched viewports and scroll positions.

### 4. Modern Techstack heading animation

**Original implementation.** From 1728px, the heading is a Framer component (`Variant 1` / `Variant 2`) for each word, built from stacked 204px rows of letter copies. Two things drive it:

- **Trigger.** The page passes `__framer__scrollDirection: {direction: "down", target: Variant 2}` with `animateOnce: false`. In the source runtime (`Nl` hook, threshold `sC = 4`), any change of scroll direction only sets an anchor. Once scrolling continues more than 4px past the anchor in the same direction, the component switches: downward selects Variant 2, upward returns to Variant 1. This happens on every reversal, anywhere on the page. The position at mount anchors a downward run.
- **Transition.** A spring with stiffness 180, damping 80 and mass 1. It's overdamped, with roots −2.317 and −77.68 s⁻¹, so there is no overshoot and it takes about 3s to settle within half a pixel.

Each letter travels a signed number of rows between the variants:

| Word | Rows per letter (Variant 1 → 2) | Variant 2 vertical offsets (px) |
| --- | --- | --- |
| MODERN | −2, +1, +3, −1, −2, +2 | −2, −4, −2, −6, −2, +2 |
| TECHSTACK | −2, +1, +3, −1, −2, +1, −3, −2, +1 | −2, −4, −2, −6, −2, −4, −8, −12, −4 |

The letters are also hand-positioned horizontally. The source leaves a visible gap between TECH and STACK: S, T, A and K sit 35.6, 32.7, 12.1 and 10.1px further right than natural text flow.

Below 1728px the source heading is a static fitted SVG. There, only the section's existing −570px scroll travel applies, which local already matched within 0.3px (checked at 1440 and 390).

**Root cause.** Locally, the roll was a single time-based tween. It played once on the first scroll and reversed only at the very top of the page, with an exponential fit instead of the spring. Near the section, scrolling up and down did nothing. The settled offsets and the TECH STACK gap were also missing.

**Change.** `rollTechnologyLetters` in `lower-home-motion.ts` now does the following:

- It mirrors the source hook on one ScrollTrigger, so the trigger count is unchanged. That means the same 4px anchor rule, every reversal, and the same initial downward anchor.
- It tweens all 15 letters between the measured rolled and settled states with the closed-form spring (`letterSpring`, 3s). Each new tween overwrites the previous one.

The settled offsets and horizontal shifts are data on each letter. The shifts use `left` with `position: relative` from 1728px, so narrower widths are untouched. The word clip is now vertical-only (`overflow-y: clip`), so the shifted K is not cut off.

Reduced motion keeps static letters at their source positions. Lenis, the GSAP ticker and the section travel are unchanged, and accessible text is still one real letter per span.

**Original vs local (Chromium, 1920, in-page sampling every frame):**

| Measure | Original | Local |
| --- | --- | --- |
| Letter displacement per variant (all 15) | −410, 200, 610, −210, −410, 410 · −410, 200, 610, −210, −410, 200, −620, −420, 200 | Identical |
| Resting letter left edges (px) | M 455.5 · S 919.1 · T 1051.9 · A 1170.4 · K 1489.5 … | Identical to 0.1px (all 15 letters) |
| Reverse (up): 50% / 90% / 99% after first letter movement | 279 / 958 / 2,047ms | 299 / 988 / 1,938ms |
| Resume (down): 50% / 90% / 99% | 279 / 955 / 1,905ms | 297 / 993 / 1,943ms |
| Overshoot | 0 | 0 |
| First scroll → first letter movement | 314–404ms | 44–45ms |

The original's extra latency is its runtime under headless capture (React transition plus a heavy page), so it is not replicated. Under Lenis, local reacts once the smoothed scroll has moved more than 4px. For reference, the previous local build showed no movement in either reversal; see the gallery's "Before" column.

### 5. Get in Touch gradient spot

**Root cause.** The spot is inside the archived asset-033 file. That file (`565ea4af…`) is an 8-bit palette PNG (159 colours, 147 transparency entries). Its alpha is quantized into hard-edged steps (254 → 240 → 227), forming a rounded patch about 480 × 250 source px on the right, level with the button. Over the CTA's #171717 background, that more transparent patch reads as a darker blue spot.

The live page never shows this PNG. The Framer image service delivers an AVIF derivative of the same image (`?width=2440&height=2851`, 438,396 bytes), whose alpha falls off smoothly (255, 253, 250, 244…).

Everything else was checked and is identical:

- the CTA has no remaining CSS gradient, `::before` field, mask, filter, blend mode or extra opacity;
- image box, `object-fit: cover` and position match within 0.2px;
- the `next/image` re-encode differs from its source by at most 2/255.

**Change.** The homepage layer now uses the delivered AVIF, saved unmodified as `public/images/home/contact-gradient.avif` (SHA-256 `2d0eb934…58d79ba`). It goes through the existing `next/image` pipeline, which serves WebP to every engine; Playwright's Windows WebKit build cannot decode AVIF directly. The unused PNG copy was removed from `public/`; the archived reference is untouched.

The box, layering and transparent top are unchanged, so Chris Nutbeen's card stays fully visible: the nine-width visibility test still passes in all engines. Asset-025 was checked the same way. Its delivered AVIF differs from the archived PNG by a mean of about 1/255 with no artifact, so it is unchanged.

**Measurements.** The largest alpha step between neighbouring samples in the patch region is 1 for the served image (at widths 640–3840) and 27 for the archived PNG. Error against the original in the patch region (mean / max, 0–255):

| Width | Before | After |
| --- | --- | --- |
| 1920 | 4.70 / 17 | 1.05 / 4 |
| 1440 | 3.11 / 17 | 0.93 / 3 |
| 1280 | 1.77 / 15 | 0.96 / 3 |
| 1024 | 1.30 / 8 | 1.02 / 3 |
| 768 | Before → after change 3.94 / 19. The original's project ticker covers this region, so absolute error reflects the ticker. | — |
| 430, 390, 375, 320 | The cover crop puts the patch outside the viewport. | — |

## Root causes and original-implementation findings

### 1. Missing gradient transition

The original Testimonials section (`position: relative`, z-index 2, background #171717) contains an absolutely positioned wrapper. Its properties:

| Property | Original | Local before | Local after |
| --- | --- | --- | --- |
| Content | `<img>` of asset-025, 3952 × 1802, object-fit cover | Absent | Same original PNG via `next/image` |
| Box | Full width, aspect 3952/1802, `overflow: clip`, rotated 180° | — | Same |
| Top offset | −100px below 810; −150px 810–1727; −400px from 1728 | — | Same breakpoints |
| Motion | Static (no parallax or scroll transform found in the bundle or in scroll sampling) | — | Static |
| Alpha | Transparent wave edge; light band is #f5f5f7 at 50% alpha | — | Identical bytes |

**Layering.** The section is `position: relative; z-index: 0`, which creates a stacking context. The art sits at `z-index: -1` inside it. The art therefore paints after Tech Stack and above the section background, but below the heading and cards. This holds both with motion (sticky stage) and under reduced motion (static stage). The stage stays `position: static` under reduced motion, as approved earlier.

### 2. Final testimonial card visibility

- **Source.** The CTA (sticky, z-index 2, #171717) contains the "Gradient 2 1" layer, asset-033. The layer box is:
  - 120% of the CTA height below 810;
  - 155% from 810;
  - aspect 2440/2851 from 1728;
  - always with bottom −100px.

  So it extends above the CTA, over the end of Testimonials. The PNG is transparent in its top ~5% and bottom ~1%, so the cards behind it stay visible.
- **Local before.** A CSS radial-gradient approximation on an opaque #171717 base, in the same oversize box. The CTA paints after Testimonials, so the opaque top covered the lower half of the last card and part of the sticky heading.
- **Local after.** The original artwork, with object-fit cover and centred (the delivered AVIF since the revision; see issue 5). The box geometry was already correct and matches within ~0.5px at 1920.
- **Verification.** A test (`phase-6h.spec.ts`) uses `elementFromPoint` to confirm the last card's corners and centre hit the card at all nine widths in three engines. The CTA `::before` approximation has been removed. The listing and detail-page CTAs keep their previous provisional treatment (see recommendations).

### 3. Book a call hover

The Framer CTA Button component (`yaHZwEDgm`, in the captured bundle) defines six variants: Default / Start State / End State, plus Phone, Phone Start and Phone End. Each transition uses `{type: "spring", duration: .4, bounce: .2}`.

| Event | Source behavior | Local before | Local after |
| --- | --- | --- | --- |
| Pointer enters at Default | → Start | Single CSS transition to an End approximation | → Start |
| 500ms in Start | → End | — | → End (timer) |
| Pointer leaves during Start | → End, which then persists | → rest | → End, persists |
| Pointer leaves at End | → Default | → rest | → Default |
| Pointer enters at End | Ignored | — | Ignored |
| Keyboard | Not handled by the source | `:focus-visible` approximation | `:focus-visible` starts the same sequence; blur resets (approved accessibility improvement) |
| Touch | No hover; tap navigates | Navigates | Navigates (no state change from touch) |

The variant contents I measured and implemented:

- **Start, desktop:**
  - Padding goes 20 → 28 (outer 571 → 587).
  - The label slides up 113px as the mask switches to flex-end.
  - The inner shadow goes from `-10px 12px` to `-24px 24px`, and the blue underline fades out.
  - Kate's avatar rotates −180° → 0°, with opacity 0 → 1 and blur 5px → 0.
  - The YOU circle grows from 50 to 96 × 95 and rotates 180° → 0°. Its text goes from Inter 16px to Inter Display 600 32px.
  - "+" fades in and moves to the centre gap.
- **End, desktop:**
  - The row becomes 403px wide with a 64px gap; avatars sit at the left.
  - "LET'S TALK!" (Inter Display 700 40px, gradient text) mounts instantly.
  - "+" returns to opacity 0 and the 16px preset.
- **Phone:**
  - Start swaps the label for an 86px version (scaled from 48px, moved −135.5px).
  - Phone End unmounts the avatars and "+", leaving only "LET'S TALK!" centred.

**Root cause:** the local component had only one CSS state approximating End. It had no Start phase, no 500ms sequence, no spring and no sticky leave.

## Hover timing and easing

**Spring.** I solved Motion's duration/bounce spring (ω = 22.49 rad/s, stiffness 505.6, damping 35.98, peak overshoot 1.52%) and sampled it into a 41-stop CSS `linear()` curve, applied over 0.4s. I checked the solution against original frames:

| Progress point | Original | Spring model |
| --- | --- | --- |
| +67ms | 96.9% | 97.0% |
| Peak | 101.5% | 101.52% |
| +234ms | 100.6% | 100.5% |

**Sampled sequences (Chromium, headless, 1920).** Times are from the pointer event.

| Measure | Original | Local |
| --- | --- | --- |
| Event → first visible motion | 226–298ms | 81–91ms |
| Leave (End → Default) active duration | ~400ms | ~417ms |
| Enter → End settled | 1,115ms | 1,024ms |
| Label overshoot on enter | −46.7px (target −45) | −46.7px |
| Outer width overshoot | 587.65 (target 587.41) | 587.24 (target 587) |

The original's extra 150–200ms latency comes from the Framer runtime under headless capture (heavy main thread, sparse ~80ms frames). I didn't replicate it, because it isn't part of the design. After latency is removed, durations agree within sampling resolution. Phone sampling on the original lost elements when the variant unmounted them, so phone checks rely on frame geometry (below).

**End/Start geometry (element centres relative to the button):**

| State | Element | Original | Local |
| --- | --- | --- | --- |
| Desktop End | Avatar | 116.0 | 116.3 |
| Desktop End | YOU | 194.0 | 194.3 |
| Desktop End | LET'S TALK! | 363.0 (w 213.9) | 362.3 (w 212.1) |
| Desktop End | Label offset | 6.5 | 6.6 |
| Phone Start | Avatar | 98.8 | 98.7 |
| Phone Start | YOU | 220.0 | 219.8 |
| Phone Start | "+" | 157.9 | 157.7 |
| Phone End | LET'S TALK! | 159.5 | 158.6 |

**Reduced motion.** All Book a call transitions are 0s, and the states still change, so the information isn't lost.

## Before/after comparison

Mean absolute RGB channel error against the original (0–255), with the header strip excluded. Scroll positions are matched to each site's own section offsets (see the gallery).

| Width | a Tech end | b Transition | c Testimonials top | d Last card enters | e Last card mid | f Last card top | g CTA approaching | h CTA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1920 (before → after) | 58.07 → 3.36 | 61.84 → 1.66 | 56.74 → 8.73 | 5.04 → 5.31 | 10.15 → 8.20 | 16.74 → 11.79 | 5.61 → 3.34 | 3.36 → 2.45 |
| 1440 | 2.76 | 7.83 | 6.32 | 8.36 | 14.66 | 12.97 | 3.27 | 2.71 |
| 1280 | 3.16 | 7.67 | 7.61 | 9.20 | 13.54 | 9.76 | 3.08 | 5.66 |
| 1024 | 4.33 | 6.20 | 13.77 | 7.51 | 13.58 | 8.75 | 2.18 | 11.58 |
| 768 | 4.25 | 13.21 | 13.10 | 16.06 | 13.06 | 4.42 | 4.81 | 35.39 |
| 430 | 7.05 | 13.84 | 14.85 | 19.02 | 14.73 | 6.81 | 8.53 | 33.40 |
| 390 | 7.69 | 15.39 | 13.93 | 21.81 | 14.02 | 8.23 | 8.71 | 33.07 |
| 375 | 8.01 | 14.58 | 17.33 | 19.62 | 14.28 | 8.48 | 9.24 | 33.73 |
| 320 | 9.26 | 18.95 | 18.86 | 29.72 | 26.97 | 29.24 | 16.77 | 32.22 |

"Before" was captured only at 1920. Values in the 5–20 range come from content that is identical in structure but not in pixels:

- rights-pending portraits, badges and company marks (grey placeholders locally);
- the phase of the looping "Testimonial© – Reviews" ticker;
- slightly different text wrapping in the card copy (a font-metrics difference that predates this batch);
- the original's scroll-linked blur on the entering card;
- the "Made in Framer" badge.

Column h at 768 and below is dominated by two pre-existing items: the CTA project ticker is empty locally (thumbnails are rights-pending), and the footer release begins earlier. At 320 the approved Introduction pill wrap shifts every later section by 21–56px.

## Files modified

| File | Change |
| --- | --- |
| `public/images/home/testimonials-transition.png` (new) | Byte copy of asset-025, SHA-256 `afb4f6ff…8786c3` |
| `public/images/home/contact-gradient.avif` (new) | Unmodified AVIF of asset-033 as the live page receives it, SHA-256 `2d0eb934…58d79ba`. It replaced the palette PNG copy, which was removed. |
| `public/images/home/provenance.json` | Provenance entries for both, under D078, including the 033 derivation |
| `src/components/home/home-technology-stack.tsx` | Per-letter settled offsets and horizontal shifts measured from the source |
| `src/components/home/lower-home-motion.ts` | Direction-triggered, repeatable letter rolls (`rollTechnologyLetters`) |
| `src/lib/animation/motion-curves.ts` | `letterSpring`: the source's overdamped spring as a GSAP ease |
| `src/components/home/home-testimonials.tsx` | Decorative transition layer (`aria-hidden`, empty alt) |
| `src/app/home-content.css` | Section stacking context and transition layer with source breakpoints. Wide letters positioned relatively, with a vertical-only word clip. |
| `src/components/home/home-contact.tsx` | `gradient` prop renders the original artwork; listing and detail CTAs are unchanged |
| `src/app/page.tsx` | Homepage passes `gradient`; 6H.1 renders the shared `ViewportBlur` |
| `src/components/inner-pages/viewport-blur.tsx` | Comment only: now shared with the homepage |
| `docs/ANIMATION-GUIDELINES.md` | Bottom blur scope now includes the homepage |
| `src/app/home-contact.css` | Image fit for the gradient. Book a call rules replaced with the Default/Start/End state system, spring easing, phone variants, reduced-motion and forced-colors rules. Final verification: "LET'S TALK!" slides in on entering End (127.5px desktop, 34px phone) and the people layer is clipped to the padded content box in End. |
| `src/components/ui/booking-contact-link.tsx` (new) | Small client component: hover/focus state machine, 500ms timer and cleanup |
| `src/components/ui/elements.tsx` | `BookingLink` contact variant delegates to the client component; the inline variant is unchanged |
| `tests/e2e/phase-6h.spec.ts` (new) | Eighteen tests (see below) |
| `playwright.config.ts` | `PW_APP_DIR` lets production mode (`PW_SERVER_MODE=production`) start `next start` from an isolated, already built copy, so development-only tests are skipped there instead of failing, and the root `.next` is never rebuilt |
| `docs/TESTING-GUIDELINES.md` | Documents `PW_APP_DIR` |
| `tests/e2e/phase-6d-home.spec.ts` | The gradient assertion now expects the local image, not the CSS field |
| `docs/DECISION-LOG.md`, `docs/migration/04-ASSET-INVENTORY.md` | D078 (wording updated for the 033 AVIF), D079 (approval and 6H.1 decisions) and asset rows 025/033 |

The booking destination and the Lenis configuration (lerp .0775, single provider, GSAP ticker) are unchanged. No dependencies were added.

## Test results

| Check | Result |
| --- | --- |
| `npm.cmd run typecheck` | Pass |
| `npm.cmd run lint` (max warnings 0) | Pass |
| Production build | Pass: 23 static pages. The first pass was build `zPSXUB60qsHZ5JX4zjYe8`, the revision `PrdIMZiaGsRHcXcMWDj3d`, the final verification `OF494JWpS8hTd9Rzs2uaV`, and 6H.1 `TU4u1WPvdXBsRL8H3NcAY`. Built in an isolated copy under the session scratchpad from a clean `npm ci`, so the retained Phase 5 root baseline `.next` (`kIboZ0QZE4893CmJEWiS7`) was not replaced. |
| `phase-6h` + `phase-6d-home`, development, Chromium / Firefox / WebKit | 48 / 48 after the revision (39 / 39 before) |
| `phase-6h` + `phase-6d-home` + `phase-6a-motion`, production, final build `OF494JWpS8hTd9Rzs2uaV` (`PW_SERVER_MODE=production`, `PW_APP_DIR` = isolated copy, port 3102, server stopped by Playwright) | 84 passed, 3 skipped. The skips are the development-only `/foundation-validation` probe in each engine, now reported as skipped by the existing `test.skip`; no assertion was changed. Earlier in the revision these three showed as failures, because the run reused an external server without production mode set. |
| Final verification: `phase-6h` + `phase-6d-home` + `home-phase-4d` + `phase-6e1-listings`, development, three engines | 87 / 87 |
| Regression: home-phase-4c/4d/4e, phase-5a-listings, phase-6a-motion, 6b, 6c, 6d, 6e1, 6e2, 6g, 6h, three engines | 210 / 210 after the revision (201 / 201 before) |
| 6H.1 blur tests (`phase-6h`, 4 tests × 3 engines), development | 12 / 12 |
| 6H.1 regression: home-phase-4b/4c/4d/4e, phase-6a-motion, 6b, 6d, 6f, 6g, 6h, development, three engines, parallel (2 workers) | 187 passed, 2 skipped (the phase-6f touch test is Chromium-only by design), 0 failed, 0 retried |
| 6H.1 production: phase-6h, 6d-home, 6a-motion, 6f; build `TU4u1WPvdXBsRL8H3NcAY` from the isolated copy (`PW_SERVER_MODE=production`, `PW_APP_DIR`) | 115 passed, 8 skipped (development-only probe ×3, development-only motion-counter fixture ×3, Chromium-only touch ×2), 0 failed |
| 6H.1 Chromium visual suite, homepage specs (home-phase-4a–4e) | 45 / 45 |

The `phase-6h` tests cover:

1. Transition layer position, size and static behavior.
2. The final card fully visible at nine widths.
3. The contact gradient image, with no CSS field.
4. The variant sequence, including sticky interrupt, keyboard focus and blur.
5. Spring easing and desktop End layout.
6. Phone End layout and overflow.
7. Reduced motion.
8. No horizontal overflow at nine widths.
9. Contact gradient alpha smoothness in the former patch region.
10. Wide Techstack letters: rolled at load, settled after a downward jump, then rolled, settled and rolled again on wheel reversals. Also checks the TECH STACK gap and the static heading at 1440. The final pass added the same smooth-scroll readiness wait the other homepage motion tests use; one WebKit run under parallel load had jumped before the provider was ready.
11. Reduced motion: wide letters stay static at their source positions.
12–13. "LET'S TALK!" entrance at 1920 and 390, sampled every frame:
    - starts right of its place by at most the measured offset;
    - overshoot within the spring's ~1.5%;
    - settles within 1px;
    - End clip box present;
    - resets instantly while hidden on exit.
14. Reduced motion: "LET'S TALK!" appears in place with no transition.
15–17. 6H.1 homepage bottom-edge blur at 1440, 768 and 390: source layer values, 150px fixed box, pointer pass-through and hover through the band, hidden during keyboard focus.
18. The open menu covers the band; reduced motion removes it.

The existing phone End test now waits for the line to settle before checking its centre; the tolerances are unchanged.

Corrections made during validation:

- My first layering approach set the sticky stage to `position: relative`, which broke the approved reduced-motion static stage. I replaced it with the stacking-context approach above.
- One WebKit run hovered before hydration under parallel load. The tests now wait for the component's hydration marker.
- A WebKit `phase-6a-motion` failure at 768 seen once under full parallel load passed 10/10 in isolation and in the final regression. This is consistent with the WebKit concurrency flakiness recorded in 6G.

**WebKit under parallel load (unresolved test-environment flakiness).** During the final verification, one parallel run of four specs against the shared development preview had 6 WebKit failures:
- five timed out waiting 5s for `data-scroll-mode="smooth"`;
- one Techstack test found its letters still rolled after a programmatic jump.

The same six passed when re-run alone. The Techstack test passed 5/5 serially. Next run, the full four-spec set passed 87/87 after one change: the Techstack test now waits for smooth-scroll readiness, as the other homepage motion tests already do.

No assertion or tolerance was relaxed, and no retries are configured (`retries: 0`). Since then the 187-test regression and the production run have passed with no failures. The cause appears to be WebKit start-up and hydration slowing down when three engines share one development server. I haven't reproduced or measured it in isolation, so it remains a known risk for long parallel runs, not a fixed defect.

## Remaining differences

1. **Interrupted springs.** CSS transitions restart from the current value without carrying spring velocity. A reversal mid-motion is slightly softer than Motion's. Visible only on rapid in/out.
2. **Font-size animation.** YOU, "+" and the phone label animate font-size and translate, where Motion uses layout/FLIP scale. End positions match within ~1px. Glyph rasterisation during the 0.4s differs subtly.
3. **Event latency.** The original reacts 150–200ms later in headless capture because of its runtime. This is not replicated.
4. **LET'S TALK! width.** 212.1 vs 213.9px, from Inter Display metrics. Centres match within 0.7px.
5. **"+" at rest.** 6.3 vs 10.6px glyph width (a local Inter version). It's invisible at rest.
6. **Sticky End.** Leaving during Start leaves the button in End until the next enter/leave, exactly as the source does. Kept by owner decision (D079).
7. **Other CTAs.** The listing and detail-page CTAs still use the previous provisional gradient. Under D079 they change only after a direct source comparison, in the asset integration batch.
8. **Techstack interruption.** A GSAP tween restarts from the current position without carrying spring velocity, so a reversal mid-roll is slightly softer than Motion's. Local also reacts after Lenis smoothing instead of on the first native scroll event.
9. **Homepage bottom-edge blur.** Implemented in 6H.1. The band's remaining error comes from the content underneath, not the blur. Approved difference: it hides during keyboard focus (6F accessibility rule).
10. **Hover sub-pixel and phase differences.** The resting panel is 571 vs 571.41px wide, from label metrics. The original's phone layout-projection frames run up to about 0.09 of the travel ahead mid-slide. The source's 150–330ms headless event latency is not replicated. All accepted under D079.
11. **Source cursor dot.** The original shows a small dot at the pointer position over the page. Deferred to Phase 7 interaction validation (D079).
12. **Pre-existing, outside scope:**
   - rights-pending portraits, logos and badges;
   - the empty CTA project ticker;
   - the narrow-width footer release offset;
   - card copy wrapping;
   - the original's entering-card blur;
   - the approved 320px wrap offset.

## Recommendations

1. Phase 7A (responsive and touch validation) can proceed when authorized. Carry forward:
   - the cursor-dot decision;
   - the blur's cost on low-end and mobile GPUs;
   - physical-device hover and touch checks;
   - the WebKit parallel-load flakiness.
2. In the asset integration batch, compare the listing and detail CTAs with their source pages before reusing asset-033 (D079).
3. If interrupted-hover feel matters, a later batch could drive the button with GSAP and a spring ease to carry velocity. CSS was kept here to avoid adding a runtime owner to a link.
