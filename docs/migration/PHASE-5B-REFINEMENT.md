# Phase 5B.1 typography and shared template refinement

2026-12-12 (Asia/Manila). The owner conditionally approved the two Phase 5B detail pages and authorized this targeted refinement, then accepted its results under D060. The branch remains `migration/framer-to-nextjs`, above the uncommitted Phase 5A and 5B work.

## Findings and corrections

- **Alex Carter**. At 375px the Solution text was already four lines and 83.19 CSS px high in both versions. The outcome grid caused the 20.80px height deficit. Its first and second rows were 87.98px and 108.78px locally. The original audit measured two 108.78px rows even though the Problem text in the first row took only three lines. Flexible equal-height rows reproduce that design at all widths and replace the earlier minimum-height approximation. The source also balances outcome text. Applying that rule restores the Problem line breaks at 1920, 768, 430, 390 and 375px without changing its line count. The Work overview now preserves whitespace and can break overlong words as the source does.
- **Upcountry Manpower Agency**. The Overview lead wrapped an extra line at 1024 and 375px. Final thoughts wrapped an extra line at 768, 430 and 390px. Both inherited the body copy's computed pixel tracking even though their type was larger. Explicit tracking of `-.03em` on the shared editorial lead computes to -0.96, -0.78 or -0.60px at the source's 32, 26 or 20px lead sizes. Before the edit, the inherited values were -0.60, -0.48 and -0.42px. For example, the 1024px Overview used a 952px content box in both versions. Its unwrapped advance was 3678.52px locally and 3590.92px in the source. Applying lead tracking alone reproduced the source advance and line breaks. All three editorial leads now use the measured rule.
- **Font and capture checks**. Chromium loaded matching custom Plus Jakarta Sans faces in the source and local preview. The 700 WOFF2 downloads have the same SHA-256 (`4da94e8c55421d0f8b25b9e73eb77451149e71d709688101b40f34c3d51b927a`). The 600 and 800 files also match. Computed weight, normal style, size, line height, content widths, and zero text padding agreed. The comparison checked font stretch, kerning, optical sizing, word spacing, white-space, word breaking, grid and flex sizing, and content-box calculation. Alex's outcomes use 16, 20 or 24px text at a 1.3 line height. Upcountry's leads also use a 1.3 line height. Framer's fallback family and feature flags differed, but the measured glyph advances and breaks matched with the existing font once tracking was corrected. The live comparison waited for document fonts and used the audit's Chromium viewport heights, DPR 1, en-US and Asia/Manila. The source heights agree with the preserved captures.

## Before and after

Text heights and Footer offsets are CSS px. Positive offsets put the local Footer below the source position. The original Alex outcome grid was 241.56px high, and the local grid went from 220.77px to 241.56px.

| Route and text | Viewport | Text width | Source lines | Local lines before / after | Local height before / after | Footer offset before / after |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Alex Carter Solution | 375 | 139.5 | 4 | 4 / 4 | 83.19 / 83.19 | -21.12 / -0.32 |
| Upcountry Overview | 1024 | 952 | 4 | 5 / 4 | 168.98 / 135.19 | +33.88 / +0.08 |
| Upcountry Final thoughts | 768 | 672 | 4 | 5 / 4 | 130.00 / 104.00 | +26.25 / +0.25 |
| Upcountry Final thoughts | 430 | 334 | 9 | 10 / 9 | 260.00 / 234.00 | +25.89 / -0.11 |
| Upcountry Final thoughts | 390 | 294 | 10 | 11 / 10 | 286.00 / 260.00 | +25.88 / -0.13 |
| Upcountry Overview | 375 | 311 | 10 | 11 / 10 | 286.00 / 260.00 | +25.83 / -0.17 |

The table below includes title, facts, media, text section, related cards, CTA and Footer geometry. Related positions are normalized to source document flow as in Phase 5B. Page heights show original, local before, and local after. The remaining 169–171px page-height difference comes from the source's trailing area below the Footer.

| Width | Alex max delta (CSS px) | Alex page height | Upcountry max delta (CSS px) | Upcountry page height |
| ---: | ---: | ---: | ---: | ---: |
| 1920 | 0.39 to 0.39 | 10774 / 10604 / 10604 | 0.39 to 0.39 | 11144 / 10974 / 10974 |
| 1440 | 0.30 to 0.30 | 9649 / 9479 / 9479 | 0.30 to 0.30 | 10378 / 10208 / 10208 |
| 1280 | 0.27 to 0.27 | 9060 / 8890 / 8890 | 0.27 to 0.27 | 9963 / 9794 / 9794 |
| 1024 | 0.24 to 0.24 | 7792 / 7622 / 7622 | 33.88 to 0.20 | 8847 / 8711 / 8677 |
| 768 | 0.55 to 0.55 | 6183 / 6013 / 6013 | 26.25 to 0.45 | 6710 / 6566 / 6540 |
| 430 | 0.32 to 0.32 | 5166 / 4995 / 4995 | 25.91 to 0.34 | 6240 / 6096 / 6070 |
| 390 | 0.30 to 0.30 | 5096 / 4926 / 4926 | 25.91 to 0.34 | 6210 / 6066 / 6040 |
| 375 | 21.12 to 0.32 | 5083 / 4891 / 4912 | 25.88 to 0.38 | 6226 / 6082 / 6056 |
| 320 | 0.27 to 0.27 | 5049 / 4879 / 4879 | 0.47 to 0.47 | 6430 / 6260 / 6260 |

## Validation and scope

- Across all nine widths, a total of 63 measured text samples matched the source line breaks. The largest text-width or height differences were 0.094px for Work and 0.016px for Case Study. All tested local section rectangles met the 1 CSS px bounds target. The largest remaining section differences were 0.55px on Alex Carter and 0.47px on Upcountry. The original media, motion and trailing-page differences from Phase 5B still apply.
- Passed TypeScript, ESLint, 14 targeted Chromium functional checks, and 45 visual comparisons. The visual set includes 18 detail checks, 18 listing checks, and nine homepage checks. Detail tests now assert the audited text line counts, text bounds, outcome grid geometry and section bounds. Upcountry retained its viewport-width document at all checked sizes, including 390, 809 and 810px. The homepage, listings, audited project links, server-rendered template and motion provider passed their focused checks.
- All 1,250 original reference files and all six approved Hero images matched their SHA-256 baselines. The Phase 4 checkpoint remains `ee490dc6cec6ae2b2b6fe971b5fabe971287137a` and main remains `0bada3c`. Changes are uncommitted.
- Changed the scoped `src/components/projects/project-detail.css`, extended `tests/visual/phase-5b-details.spec.ts`, and updated the Phase 5B report, progress, roadmap and decisions. No fonts, packages or assets were added.

## Evidence and next phase

Evidence is local under `.git/phase5b-refinement/`. `alex-375-outcome-grid-before-after.png` shows the original local rules reapplied in the browser on the left and the correction on the right. Both heights were verified against before-and-after geometry. The five `upcountry-<width>-<lead>-before-after.png` files show the captured local typography changes. `visual/<route-key>/<width>/geometry.json` records all nine widths for both pages, with full-page previews and comparisons at 1920 and 390px.

The shared templates are ready for Phase 5C review. After owner approval, implement the eight interior Work pages, resolve or explicitly represent the LumenVoice Previous and Techsourcify Next navigation gaps for the two boundary Work pages, then apply the editorial template to Molly and Oh! Japan. Preserve per-project links and media geometry. Artwork and playback remain provisional, all 15 original videos remain mandatory, and exact GSAP/Lenis motion stays in Phase 6. Phase 5C.1 was subsequently authorized. See the [current batch map](PHASE-5C1-REPORT.md#phase-5c-route-to-batch-mapping). [Full route sequence](PHASE-5B-REPORT.md#proposed-phase-5c-sequence)

[Alex Carter](http://127.0.0.1:3000/work/alex-carter) | [Upcountry Manpower Agency](http://127.0.0.1:3000/case-study/upcountry-manpower-agency)
