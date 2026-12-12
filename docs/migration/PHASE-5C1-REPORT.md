# Phase 5C.1 project details

2026-12-12 (Asia/Manila). The owner approved Phase 5B and 5B.1 and authorized the first four remaining details.

## Phase 5C route-to-batch mapping

| Batch | Exact routes | Template and dependency |
| --- | --- | --- |
| 5C.1 | `/work/pruvia-marketing`, `/work/riceville-autobody-trailer-llc`, `/work/jaruda-aesthetics`, `/work/sevendollarsites` | Contiguous Work interior pages. Use the approved Work variant and connect the already implemented Alex Carter page. |
| 5C.2 | `/work/the-builder-brand`, `/work/twlvone`, `/work/pink-parlour`, `/work/maxsupport` | Remaining interior Work pages. Reuse the same structure and adjacent links. |
| 5C.3 | `/work/lumenvoice`, `/work/techsourcify`, `/case-study/molly`, `/case-study/oh-japan` | Two Work boundary pages with unresolved endpoints, and two related-only editorial cases. |

Phase 5C.2 and 5C.3 require separate authorization.

## Implemented pages

| Project | Previous | Next |
| --- | --- | --- |
| [Pruvia Marketing](http://127.0.0.1:3000/work/pruvia-marketing) | Alex Carter | Riceville Autobody & Trailer LLC |
| [Riceville Autobody & Trailer LLC](http://127.0.0.1:3000/work/riceville-autobody-trailer-llc) | Pruvia Marketing | Jaruda Aesthetics |
| [Jaruda Aesthetics](http://127.0.0.1:3000/work/jaruda-aesthetics) | Riceville Autobody & Trailer LLC | Sevendollarsites |
| [Sevendollarsites](http://127.0.0.1:3000/work/sevendollarsites) | Jaruda Aesthetics | The Builder Brand (5C.2) |

Each route extends the typed Work data and uses the existing server-rendered Work detail composition with the shared SiteHeader, facts, outcome grid, MediaFrame gallery, related cards, Contact CTA and SiteFooter. The galleries retain the single cover, paired square frames, three full-width images and final player backdrop in their original order. The source Work CTA has no ticker. Titles and roles retain per-project wrapping, including Riceville's multi-line heading and different role counts. The approved equal-height outcome rows, balanced outcome text and scoped letter spacing are reused. No shared layout or motion code needed to change. Sevendollarsites retains the exact Figma prototype URL under the original Visit Live Site label.

All Previous/Next and related links preserve `#hero`. The related cards are LumenVoice (5C.3) then Alex Carter, independently of the neighbor links. Sevendollarsites' Next and all four LumenVoice cards point to their audited later-batch routes. Audit review confirms the original chain starts at LumenVoice and ends at Techsourcify, with the same malformed `/work/:yIyi0lGqy#hero` at the two outside edges. The verified order does not establish a wrap-around policy. Both destinations remain open for owner confirmation before their pages are finalized. [Navigation audit](13-APPROVED-DEVIATIONS.md)

## Nine-width comparison

Each cell gives the maximum absolute measured geometry difference (CSS px), followed by source and local document heights. Chromium used the audited viewport heights, DPR 1, en-US and Asia/Manila. Related section and navigation positions are compared in document flow after normalization for the sampled source transform.

| Width | Pruvia Marketing | Riceville | Jaruda Aesthetics | Sevendollarsites |
| ---: | ---: | ---: | ---: | ---: |
| 1920 | 0.39 (10707 / 10538) | 0.39 (10847 / 10678) | 0.39 (10774 / 10604) | 0.39 (10722 / 10552) |
| 1440 | 0.30 (9545 / 9375) | 0.30 (9877 / 9707) | 0.30 (9597 / 9427) | 0.30 (9597 / 9427) |
| 1280 | 0.27 (9148 / 8978) | 0.27 (9288 / 9118) | 0.27 (9200 / 9030) | 0.27 (9200 / 9030) |
| 1024 | 0.22 (7761 / 7591) | 0.22 (7825 / 7655) | 0.24 (7792 / 7622) | 0.22 (7769 / 7599) |
| 768 | 0.55 (6157 / 5987) | 0.56 (6205 / 6035) | 0.55 (6183 / 6013) | 0.55 (6183 / 6013) |
| 430 | 0.32 (5107 / 4936) | 0.32 (5181 / 5010) | 0.32 (5214 / 5043) | 0.32 (5214 / 5043) |
| 390 | 0.30 (5014 / 4844) | 0.30 (5114 / 4944) | 0.30 (5092 / 4922) | 0.30 (5134 / 4964) |
| 375 | 0.33 (4985 / 4815) | 0.32 (5059 / 4889) | 0.32 (5063 / 4893) | 0.32 (5079 / 4908) |
| 320 | 0.27 (4886 / 4716) | 0.26 (5067 / 4897) | 0.26 (5023 / 4853) | 0.26 (5064 / 4894) |

- All four documents fit the viewport at every tested width. The 180 sampled title, overview and outcome line breaks matched the live source. Audited text block width and height differences were at most 0.094px. Cover and gallery measurements were within 0.25px, and the Previous/Next navigation row within 0.18px. Shared header and footer were verified in route previews and functional checks. The pages end at the Footer, about 169 to 171px before the end of the source's trailing area.
- TypeScript, ESLint, 19 targeted Chromium functional checks and 81 visual comparison cases passed. The visual set includes 36 new cases, 18 for Alex Carter and Upcountry, 18 listing cases and nine homepage cases. Checks cover keyboard navigation, exact external and internal destinations, shared page shell, no unexpected runtime or hydration errors, server-rendered content without JavaScript, and responsive overflow. Upcountry's approved overflow correction and both representative pages' typography thresholds passed again.
- All 1,250 original reference hashes and six approved Hero image hashes matched. The work remains uncommitted with checkpoint `ee490dc6cec6ae2b2b6fe971b5fabe971287137a`. Main remains at `0bada3c`. Cross-browser and production validation remain assigned to 5F.

## Media and visual evidence

The four pages reuse approved fonts, wordmark and booking portrait. Cover art, tool artwork, gallery images, player backdrops, posters, marks and playback use reserved geometry pending rights and delivery. Detail videos are video-original-10 (Pruvia), video-original-11 (Riceville), video-original-05 (Jaruda) and video-original-12 (Sevendollarsites). All 15 originals remain mandatory. The CTA gradient and uncleared global icons remain provisional. Gallery parallax, related section overlap, previews, transitions and exact GSAP/Lenis calibration remain assigned to Phase 6. [Asset placements, dimensions and provenance](04-ASSET-INVENTORY.md#phase-5c1-work-detail-placements)

Desktop and mobile comparisons are stored locally under `.git/phase5c1/visual/`. For each route key, `1920/comparison.png` and `390/comparison.png` include the preserved source on the left and the full local page on the right. The paths use keys `work--pruvia-marketing`, `work--riceville-autobody-trailer-llc`, `work--jaruda-aesthetics`, and `work--sevendollarsites`. Each width contains `geometry.json`. Live typography evidence is in `.git/phase5c1/line-breaks.json`.

Added the four route entries and `src/components/projects/work-detail-data.ts`. Extended `tests/visual/phase-5b-details.spec.ts` and added `tests/e2e/phase-5c1-details.spec.ts`. Updated the relevant decisions, progress, roadmap, Phase 5B refinement status and asset inventory.

[Homepage](http://127.0.0.1:3000/) | [Work](http://127.0.0.1:3000/work) | [Case Studies](http://127.0.0.1:3000/case-study) | [Component gallery](http://127.0.0.1:3000/dev/components)

The owner approved this batch under D061. The [Phase 5C.2 report](PHASE-5C2-REPORT.md) covers The Builder Brand, TWLVONE, Pink Parlour and Maxsupport. The mapping for Phase 5C.3 continues to apply.
