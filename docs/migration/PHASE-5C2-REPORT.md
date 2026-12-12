# Phase 5C.2 project details

2026-12-12 (Asia/Manila). The owner approved Phase 5C.1 and authorized only the four remaining Work interior pages in this batch under D061.

## Implemented routes and navigation

| Project | Previous | Next | Audited live link |
| --- | --- | --- | --- |
| [The Builder Brand](http://127.0.0.1:3000/work/the-builder-brand) | Sevendollarsites | TWLVONE | Figma prototype |
| [TWLVONE](http://127.0.0.1:3000/work/twlvone) | The Builder Brand | Pink Parlour | Figma prototype |
| [Pink Parlour](http://127.0.0.1:3000/work/pink-parlour) | TWLVONE | Maxsupport | Pink Parlour site |
| [Maxsupport](http://127.0.0.1:3000/work/maxsupport) | Pink Parlour | Techsourcify (5C.3) | Maxsupport 2022 site |

The four routes extend the typed Work detail data. They reuse the server-rendered facts, outcomes, media frames, gallery, related cards, Contact CTA without a ticker, SiteHeader and SiteFooter. The project title, facts, case copy, role labels, outcomes, and complete external URLs were checked against the original route and audit. They preserve the audited cover, full-width and paired square gallery frames, and final playback slot. Phase 5B.1 outcome styling and the GSAP/Lenis architecture carry forward.

All neighbor and related links retain their original labels and `#hero` fragments. The related cards point to LumenVoice and then Alex Carter. LumenVoice and Techsourcify are pending Phase 5C.3. Review of their existing audit and the adjacent ordering confirmed the malformed `/work/:yIyi0lGqy#hero` endpoint at both outside edges. The order provides no reliable replacement for LumenVoice Previous or Techsourcify Next. The two destinations still require explicit owner confirmation. [Navigation audit](13-APPROVED-DEVIATIONS.md)

## Nine-width visual comparison

Each cell shows the largest measured difference in CSS px and the source / local document heights. Chromium used the audited capture heights, DPR 1, en-US and Asia/Manila. Source related sections and navigation were measured in document flow after correcting for the sampled source transform. The local document ordinarily ends about 169 to 171px earlier at the Footer.

| Width | The Builder Brand | TWLVONE | Pink Parlour | Maxsupport |
| ---: | ---: | ---: | ---: | ---: |
| 1920 | 0.39 [10748 / 10579] | 0.39 [10682 / 10512] | 0.39 [10707 / 10538] | 0.39 [10759 / 10590] |
| 1440 | 0.30 [9597 / 9427] | 0.30 [9545 / 9375] | 0.30 [9545 / 9375] | 0.30 [9597 / 9427] |
| 1280 | 0.27 [9200 / 9030] | 0.27 [9008 / 8838] | 0.27 [9008 / 8838] | 0.27 [9060 / 8890] |
| 1024 | 0.22 [7769 / 7599] | 0.21 [7730 / 7560] | 0.21 [7730 / 7560] | 0.23 [7792 / 7622] |
| 768 | 0.55 [6183 / 6013] | 0.55 [6157 / 5987] | 0.55 [6157 / 5987] | 0.55 [6183 / 6013] |
| 430 | 0.33 [5171 / 5000] | 0.32 [5016 / 4846] | 0.32 [5088 / 4917] | 0.32 [5137 / 4966] |
| 390 | 0.30 [5049 / 4879] | 0.30 [4949 / 4779] | 0.30 [5009 / 4839] | 0.30 [5015 / 4845] |
| 375 | 0.32 [5036 / 4865] | 0.32 [4894 / 4724] | 0.32 [5002 / 4831] | 0.33 [5012 / 4842] |
| 320 | 0.26 [5070 / 4899] | 0.27 [4878 / 4708] | 0.26 [4945 / 4775] | 48.02 (0.26 adjusted) [5001 / 4879] |

- **Pink Parlour at 375px.** Framer lays out the heading as separate glyphs. The existing static kerning gave an unwrapped width of 334.52px in a 335px box, so the heading incorrectly stayed on one line. A project-scoped `font-kerning: none` rule reproduces the 338.36px advance and audited two-line heading without animation or hard-coded breaks.
- **Maxsupport at 320px.** The original forces a 326.08px-wide non-wrapping word into a 280px title box and clips the last letters. The shared fallback keeps the title readable and within the same box by flowing to two 48px lines. The owner approved this responsive deviation under D062. The title grows from 48px to 96px and the following sections move down 48px through normal flow. The measured raw maximum is 48.02px. The remaining maximum at that width is 0.26px after accounting for the added line. Assertions retain their 1px tolerance on all measured bounds and explicitly check the added 48px.
- **All other measurements.** The greatest section difference was 0.55px rounded to two decimals. Maximum text block width or height difference was 0.094px, media difference 0.25px, and navigation row difference 0.18px after accounting for the Maxsupport reflow. With source glyph transforms disabled for measurement and fonts settled, 179 of 180 sampled title, overview and outcome layouts matched the source line breaks. The remaining sample is the 320px Maxsupport title. None of the four routes had horizontal page overflow at the nine widths.

## Validation, assets, and evidence

- TypeScript, ESLint, 23 targeted Chromium functional checks and 117 visual checks passed. The latter include 36 new detail checks, 36 Batch 1 checks, 18 Alex Carter and Upcountry checks, 18 listing checks, and nine homepage checks. Keyboard activation, listing destinations, implemented neighbor navigation in both directions, header and footer, script-free copy, narrow title fit, and browser errors were checked. Previously approved typography and the Upcountry overflow fix passed again. Cross-browser and production checks remain in Phase 5F.
- All 1,250 original reference hashes and six approved Hero hashes matched. The repository remains on `migration/framer-to-nextjs`, uncommitted, above checkpoint `ee490dc6cec6ae2b2b6fe971b5fabe971287137a`. Main remains at `0bada3c`.
- Approved shared fonts, wordmark and booking portrait are reused. Art, tool images, related posters and marks, player backdrops, and playback remain provisional. The detail videos are video-original-14, video-original-15, video-original-09 and video-original-08 respectively. All 15 originals are mandatory for release. Shared CTA effects, gallery parallax, overlap transforms, preview motion, page transitions and exact GSAP/Lenis calibration remain in Phase 6. [Asset IDs, placements, dimensions and clearance status](04-ASSET-INVENTORY.md#phase-5c2-work-detail-placements)

Desktop and mobile full-page comparisons are under `.git/phase5c2/visual/work--<slug>/1920/comparison.png` and `390/comparison.png`. The source is on the left. The targeted heading comparisons are `work--pink-parlour/375/comparison.png` and `work--maxsupport/320/comparison.png` under the same folder. Per-width `geometry.json` records the raw measurements and any expected reflow. Additional local evidence includes `.git/phase5c2/line-breaks.json`, `titles.json` and the cropped source headings. Original reference files were preserved.

Added four route entries under `src/app/work/`, extended `src/components/projects/work-detail-data.ts`, added Pink Parlour's heading rule in `project-detail.css`, expanded `tests/visual/phase-5b-details.spec.ts`, and consolidated the two interior batches into `tests/e2e/phase-5c-work-details.spec.ts`. Updated the decisions, progress, roadmap, Batch 1 status and asset inventory.

[Homepage](http://127.0.0.1:3000/) | [Work](http://127.0.0.1:3000/work) | [Case Studies](http://127.0.0.1:3000/case-study) | [Component gallery](http://127.0.0.1:3000/dev/components)

## Phase 5C.3

The final batch remains `/work/lumenvoice`, `/work/techsourcify`, `/case-study/molly`, and `/case-study/oh-japan`. The owner approved Phase 5C.2 and authorized the final detail batch under D062. See the [Phase 5C.3 report](PHASE-5C3-REPORT.md). [Established batch mapping](PHASE-5C1-REPORT.md#phase-5c-route-to-batch-mapping)
