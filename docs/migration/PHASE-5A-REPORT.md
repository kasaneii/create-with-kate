# Phase 5A - Work and Case Studies listings

2026-12-12 (Asia/Manila). Ready for owner review. Implementation started from the clean, approved Phase 4 checkpoint `ee490dc6cec6ae2b2b6fe971b5fabe971287137a` on `migration/framer-to-nextjs`.

## Phase 5 route coverage

| Batch | Audited routes |
| --- | --- |
| 5A | `/work`, `/case-study` |
| 5B | `/work/alex-carter`, `/case-study/upcountry-manpower-agency` |
| 5C | `/work/lumenvoice`, `/work/pruvia-marketing`, `/work/riceville-autobody-trailer-llc`, `/work/jaruda-aesthetics`, `/work/sevendollarsites`, `/work/the-builder-brand`, `/work/twlvone`, `/work/pink-parlour`, `/work/maxsupport`, `/work/techsourcify`, `/case-study/molly`, `/case-study/oh-japan` |
| 5D | `/contact`, `/resume` |
| 5E | `/playground` |
| 5F | QA and closure for the same 19 inner routes. The recorded malformed `/work/:yIyi0lGqy` is a 404 case. |

The 19 routes cover every valid inner page in the [audit inventory](route-inventory.md) once before the QA batch. For 5B, Alex Carter exercises the work-detail variant and its media and metadata, and Upcountry exercises the case-study variant and the approved core-facts sizing correction. The LumenVoice Previous and Techsourcify Next endpoints still require confirmation when those details are implemented. Listing links preserve each exact destination and `#hero` fragment. Detail navigation is verified at the link level.

## Implementation and source behavior

- Shared `ProjectListing` renders the page title, card shell, SiteHeader, Contact CTA and SiteFooter. Two typed card variants share identity and link structure and reuse MediaFrame. The listing stylesheet scopes CTA spacing and Footer overlap by route. The homepage and GSAP/Lenis provider are unchanged.
- Work renders all 11 cards in the audited order, with a single column below 1728px and a two-column grid at 1728px and above. The phone variant omits the year where the source hides it. The title, year, industry, roles, and original poster, mark and video IDs are carried in typed project data.
- Case Studies renders UMA, Molly and Oh! Japan in that order. The cards stack at all widths and switch to the measured multi-layer media composition at 1728px. Typed data contains each description, technology, project type, exact slug, and media IDs. The case highlight uses the measured rotated elliptical CSS gradient.
- Live Chromium reproduced both listings at 1440px and showed content at all nine reference widths. The Phase 1 apparent blank state occurred before client rendering and did not persist after settling. Source Work started with four cards at 1920px and 1440px, then loaded eight and eleven as scrolling advanced. The rebuild renders all 11 in HTML so the full listing works without JavaScript or scrolling to trigger loads. The settled list, ordering and scrollable card layout are preserved. Case Studies rendered its three cards throughout. No manual filters, sorting or page controls were observed.
- Source heading fades, Work role marquees, project hover/video transitions, Case Studies preview effects and page transitions remain for Phase 6. The static headings are readable and the Work roles remain in the markup. The single-line role strip keeps the source clipping treatment while motion is deferred.

## Geometry and verification

Chromium used the original capture heights and DPR 1. Maxima are the largest absolute CSS px differences in measured hero, title and listing bounds, cards, media frames, CTA and Footer. The scroll extent is about 170px shorter because the local page ends at the Footer, as on the approved homepage.

| Width | Work | Case Studies |
| ---: | ---: | ---: |
| 1920 | 0.563 | 0.391 |
| 1440 | 0.313 | 0.297 |
| 1280 | 0.313 | 0.266 |
| 1024 | 0.287 | 0.203 |
| 768 | 0.172 | 0.453 |
| 430 | 0.176 | 0.234 |
| 390 | 0.182 | 0.250 |
| 375 | 0.191 | 0.250 |
| 320 | 0.172 | 0.266 |

TypeScript and ESLint passed. Chromium passed 18 listing geometry cases, nine homepage geometry regressions, five targeted listing tests and five homepage functional regressions. Checks covered both navigation destinations from the homepage, the exact 14 card links, keyboard focus, booking destination, return-to-top behavior, missing external media requests, script-free content and no horizontal page overflow across all nine widths. Source breakpoint boundaries at 809/810, 1199/1200 and 1727/1728 were inspected in live Chromium. Full cross-browser testing stays in 5F. All 1,250 original reference hashes and six Hero image hashes matched.

## Media and evidence

No new production assets were added. The existing approved fonts and booking portrait are reused. Work posters and marks, Case Studies marks and imagery, and both listings' preview videos remain provisional. The card measurements include reserved media frames. The [consolidated inventory](04-ASSET-INVENTORY.md#phase-5a-listing-placements) maps each project and role to the audited IDs. The 15 original videos remain mandatory for release, and retained audit files are not evidence of production clearance.

| Route | Desktop comparison | Mobile comparison |
| --- | --- | --- |
| Work | `.git/phase5a/visual/work/1920/comparison.png` | `.git/phase5a/visual/work/390/comparison.png` |
| Case Studies | `.git/phase5a/visual/case-study/1920/comparison.png` | `.git/phase5a/visual/case-study/390/comparison.png` |

The left column is the original reference. The right is the local preview. Raw local captures sit beside the comparisons. Per-width `geometry.json` records absolute placements. Supplemental source rendering and scroll observations are in `.git/phase5a/`.

Changes are limited to `src/app/work/page.tsx`, `src/app/case-study/page.tsx`, `src/components/listing/`, targeted Phase 5A Playwright specs and the Phase 5A decision, progress, roadmap, asset inventory and report. The owner approved Phase 5A under D057 and authorized Phase 5B under D058. See [Phase 5B report](PHASE-5B-REPORT.md).

[Homepage](http://127.0.0.1:3000/) | [Work](http://127.0.0.1:3000/work) | [Case Studies](http://127.0.0.1:3000/case-study) | [Component gallery](http://127.0.0.1:3000/dev/components)
