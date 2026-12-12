# Phase 5C.3 final project details

2026-12-12 (Asia/Manila). D062 approves Phase 5C.2 and Maxsupport's 320px heading deviation and authorizes the final four detail routes.

## All 14 detail routes

The final four are [LumenVoice](http://127.0.0.1:3000/work/lumenvoice), [Techsourcify](http://127.0.0.1:3000/work/techsourcify), [Molly](http://127.0.0.1:3000/case-study/molly), and [Oh! Japan](http://127.0.0.1:3000/case-study/oh-japan). Each detail route has its audited listing link and `#hero`.

| Detail route in original listing order | Audited detail video | Batch |
| --- | --- | --- |
| `/work/lumenvoice` | video-original-06 | 5C.3 |
| `/work/alex-carter` | video-original-22 | 5B |
| `/work/pruvia-marketing` | video-original-10 | 5C.1 |
| `/work/riceville-autobody-trailer-llc` | video-original-11 | 5C.1 |
| `/work/jaruda-aesthetics` | video-original-05 | 5C.1 |
| `/work/sevendollarsites` | video-original-12 | 5C.1 |
| `/work/the-builder-brand` | video-original-14 | 5C.2 |
| `/work/twlvone` | video-original-15 | 5C.2 |
| `/work/pink-parlour` | video-original-09 | 5C.2 |
| `/work/maxsupport` | video-original-08 | 5C.2 |
| `/work/techsourcify` | video-original-13 | 5C.3 |
| `/case-study/upcountry-manpower-agency` | video-original-21 | 5B |
| `/case-study/molly` | video-original-16 | 5C.3 |
| `/case-study/oh-japan` | video-original-19 | 5C.3 |

LumenVoice and Techsourcify reuse the server-rendered Work facts, outcome grid, cover, gallery, and player backdrop. LumenVoice shows Alex Carter then Pruvia Marketing. Techsourcify shows LumenVoice then Alex Carter. Molly and Oh! Japan reuse the editorial template with Overview, Collection 1, Challenges and its Figma prototype link, Collection 2 with playback geometry, Final thoughts and two related cards. Both show UMA first. Molly then shows Oh! Japan, and Oh! Japan then shows Molly. The mobile body-to-button gap is 64px on both pages and 48px on Upcountry. Molly uses 16px related-section gutters at compact widths, while Oh! Japan and Upcountry use 12px. Approved typography, Upcountry facts sizing, shared chrome, CTA structure and GSAP/Lenis architecture carry forward.

## Consolidated navigation

The 11 Work routes follow the listing sequence above. All internal neighbor pairs were activated by keyboard in both directions. The three Case Studies use related cards in place of the separate Work navigation row. The crawl checked all 14 listing destinations and 48 active internal detail links, including their fragments. The audited external hrefs were verified in Chromium. No unexpected broken internal detail links were found.

The original boundary links still resolve to HTTP 404. The corresponding source pages remain HTTP 200 and still publish the broken href. The controls are visible and inactive in the rebuild pending approval. The two proposed destinations implement a circular sequence. Confidence is high that the destinations are the two ends of the verified sequence, and low that the original designer intended wraparound.

| Control | Original href | Evidence | Proposed destination for explicit owner approval |
| --- | --- | --- | --- |
| LumenVoice Previous | `/work/:yIyi0lGqy#hero` | LumenVoice is first, with Next to Alex Carter. Techsourcify is last. LumenVoice's related cards are Alex Carter and Pruvia Marketing and supply no backward destination. | `/work/techsourcify#hero` |
| Techsourcify Next | `/work/:yIyi0lGqy#hero` | Techsourcify is last, with Previous to Maxsupport. Its first related card points to LumenVoice, which is first in the verified sequence. That card has a separate function from Next. | `/work/lumenvoice#hero` |

See the [navigation audit](13-APPROVED-DEVIATIONS.md#broken-project-navigation) and local live evidence at `.git/phase5c3/navigation-boundaries.json`. The owner later approved both proposed destinations under D063. The [Phase 5D report](PHASE-5D-REPORT.md) records their activation and validation.

## Nine-width comparison

Each cell gives the maximum measured geometry difference in CSS px and the source / local document height. Chromium used audited viewport heights, DPR 1, en-US and Asia/Manila. Related positions use the audited normal-flow correction for source transforms. Local pages normally end 169 to 171px earlier at the Footer.

| Width | LumenVoice | Techsourcify | Molly | Oh! Japan |
| ---: | ---: | ---: | ---: | ---: |
| 1920 | 0.39 [10757 / 10588] | 0.39 [10759 / 10590] | 0.39 [11071 / 10901] | 0.39 [11113 / 10943] |
| 1440 | 0.30 [9545 / 9375] | 0.30 [9597 / 9427] | 0.30 [10098 / 9928] | 0.30 [10165 / 9995] |
| 1280 | 0.27 [9058 / 8888] | 0.27 [9060 / 8890] | 0.27 [9663 / 9493] | 0.27 [9717 / 9547] |
| 1024 | 0.24 [7806 / 7636] | 0.22 [7761 / 7591] | 0.20 [8850 / 8680] | 0.20 [8884 / 8714] |
| 768 | 0.55 [6200 / 6029] | 0.55 [6183 / 6013] | 0.45 [6703 / 6533] | 0.45 [6730 / 6560] |
| 430 | 0.32 [5156 / 4986] | 0.32 [5137 / 4966] | 0.33 [6237 / 6067] | 0.34 [6290 / 6120] |
| 390 | 0.30 [5078 / 4908] | 48.02 (0.30 adjusted) [5018 / 4896] | 0.39 [6244 / 6074] | 0.36 [6331 / 6161] |
| 375 | 0.32 [5065 / 4895] | 48.02 (0.32 adjusted) [4989 / 4867] | 0.41 [6293 / 6123] | 0.39 [6372 / 6202] |
| 320 | 48.02 (0.26 adjusted) [4982 / 4860] | 48.02 (0.26 adjusted) [4933 / 4811] | 0.47 [6445 / 6275] | 0.48 [6496 / 6326] |

- **Responsive deviations.** Maxsupport's two-line title at 320px and 48px shift are approved under D062. The source also clips LumenVoice at 320px and Techsourcify at 390, 375 and 320px. The shared static title wraps each in its original box and font size. The additional line adds 48px in normal flow. These four newly observed title reflows are submitted for owner review. Tests assert the exact extra line and retain the 1 CSS px target on the remaining layout. The largest raw difference is 48.02px. The maximum after accounting for these reflows is 0.55px.
- **Typography and media.** 212 of 216 sampled title, overview, outcome and editorial text layouts matched source line breaks. The four differ only at the narrow titles above. Text bounds were within 0.157px, measured media positions and dimensions within 0.30px, and active Work navigation row geometry within 0.18px after accounting for title reflow. All nine settled widths fit the viewport. A cold, script-free Pruvia load briefly measured 327px at a 320px viewport before its font settled. The settled check measured 320px.
- **Regressions.** TypeScript, ESLint, 29 targeted Chromium functional checks, and 153 visual checks passed. The visual set covers all 14 details at nine widths, both listings, and nine homepage cases. The functional checks cover the 14 card destinations, keyboard controls, audited external hrefs and project order, all detail pages without scripts or embeds, header/footer, no unexpected browser errors, and the previously approved Upcountry and Maxsupport corrections. All 1,250 original reference hashes and six approved Hero image hashes matched. Cross-browser and production validation remain in Phase 5F.

## Assets and evidence

Only the approved shared fonts, wordmark and booking portrait render as production assets in these details. All 14 detail and related-media placements are mapped across the existing inventory. Project covers, galleries, tool art, player backdrops, posters, marks and videos remain provisional. Required resolutions are production placement rights, source masters and original video exports, plus approved independent delivery. All 15 original videos remain mandatory for release. The additional four detail exports are required to match their audited placements. Contact gradient, ticker art and global third-party icons remain provisional. Complex effects and exact GSAP/Lenis calibration stay in Phase 6. [Final asset placements and consolidated coverage](04-ASSET-INVENTORY.md#phase-5c3-final-detail-placements)

Desktop and mobile full-page comparisons are in `.git/phase5c3/visual/<route-key>/1920/comparison.png` and `390/comparison.png`, with the source on the left. Route keys are `work--lumenvoice`, `work--techsourcify`, `case-study--molly` and `case-study--oh-japan`. The affected narrow heading widths also contain comparisons and per-width `geometry.json`. The original narrow heading crops, source data and exact line-break evidence are under `.git/phase5c3/`. Original references were preserved.

Added the four route entries, extended typed Work and Case Study data, rendered the two unresolved endpoints as inactive controls, and added the measured case-study spacing variants. Expanded the shared visual suite and consolidated functional coverage in `tests/e2e/phase-5c-project-details.spec.ts`. Updated decisions, progress, roadmap, approved deviations, Phase 5C.2 approval status and the asset inventory. The branch remains `migration/framer-to-nextjs` with uncommitted work above `ee490dc6cec6ae2b2b6fe971b5fabe971287137a`. Main remains `0bada3c`.

[Homepage](http://127.0.0.1:3000/) | [Work](http://127.0.0.1:3000/work) | [Case Studies](http://127.0.0.1:3000/case-study) | [Component gallery](http://127.0.0.1:3000/dev/components)

## Phase 5D readiness

- **Contact** has the action hero, decorative graphic, word ticker and Footer. The audit captured five outbound controls for booking at `https://cal.com/katepearzel/call`, the recorded Contra profile and referral parameters, LinkedIn, `tel:+639505051127` and `mailto:hello@katepearzel.com`. Build the settled intermediate-width action layout and preserve its `#hero` return. The audit found no submission flow. Keep unapproved art provisional and defer exact decorative motion. [Route and interaction audit](route-inventory.md#contact)
- **Resume** uses a distinct profile and eight anchors (`#intro`, `#about`, `#work`, `#experience`, `#education`, `#skills`, `#stack`, `#contact`). Preserve the audited public CV download subject to production file clearance and local delivery, portfolio and project destinations, and Contacts for email, LinkedIn, Contra and Dribbble. Its booking card uses the distinct audited `https://cal.com/pearzelkate/create-with-kate-discovery-call` URL. Verify phone/tablet rendering and correct the audited anchor pointer hit area while retaining keyboard activation. [Functionality audit](06-FUNCTIONALITY-AUDIT.md)
- **General Sans** remains deferred to the Resume email button. The audit measured Regular 400 normal at 40px/40px. Obtain the authorized official unmodified web kit, retain the applicable license and provenance, and use the face only for the verified control. The ITF license permits own-site web embedding and restricts raw-file redistribution. Keep fonts out of public Git pending compliant delivery or separate permission. [Phase 3 font findings](PHASE-3-REPORT.md) · [Official General Sans kit](https://www.fontshare.com/fonts/general-sans) · [ITF Free Font License](https://www.fontshare.com/licenses/itf-ffl)

The owner authorized Phase 5D under D064. See the [Phase 5D report](PHASE-5D-REPORT.md).
