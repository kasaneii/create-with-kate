# Phase 5B shared project detail template

2026-12-12 (Asia/Manila). Implemented on `migration/framer-to-nextjs` above the uncommitted approved Phase 5A work. The owner conditionally approved the structure. The later [Phase 5B.1 refinement](PHASE-5B-REFINEMENT.md) supersedes the wrapping and positioning measurements below.

## Implemented routes

- **[`/work/alex-carter`](http://127.0.0.1:3000/work/alex-carter)** renders the audited dark Work layout in order. It includes the project title and facts, cover, Project Overview and Tool/Problem/Solution/Impact, full-width gallery with a paired square row, final media frame, Previous/Next, More projects, Contact CTA without a ticker, and Footer. The live project link opens the audited Alex Carter Framer site.
- **[`/case-study/upcountry-manpower-agency`](http://127.0.0.1:3000/case-study/upcountry-manpower-agency)** renders the light title/facts region, Overview, Collection 1, Challenges with See live project, Collection 2 with video, Final thoughts, More case studies, Contact CTA with ticker geometry, and Footer. Both live links retain the audited Upcountry site destination.

The server-rendered `ProjectDetail` uses a typed Work/Case variant over the listing identities. The shared facts, media frames, galleries, related cards, SiteHeader, HomeContact and SiteFooter preserve the original structure. Work supplies typed outcomes and Previous/Next links. Case supplies editorial content and two media collections. Media records retain original asset IDs. Shared contact and listing defaults remain intact. Section boundaries and media targets are available for Phase 6. Content and links render with JavaScript disabled.

Alex Carter Previous points to `/work/lumenvoice#hero` and Next to `/work/pruvia-marketing#hero`. Its related cards use the same two destinations and order. Upcountry has two audited related cards in order, `/case-study/molly#hero` and `/case-study/oh-japan#hero`. Its source has no dedicated Previous/Next controls. All four neighbor routes are pending Phase 5C. LumenVoice Previous and Techsourcify Next both reference the original broken `/work/:yIyi0lGqy#hero`. Their intended destinations require evidence or owner approval.

## Upcountry width correction

The first Core Info child (Year) used `width: 200%` with shrinking disabled in the source phone layout. At 390px the wrapper measured 366px and the child 732px. The shared constrained facts grid now sizes to one column below the audited wide 1728px breakpoint and switches to four columns at and above it. Each child can shrink within its column. The correction leaves the desktop measurements and media frame dimensions in place and applies no root overflow mask.

| Viewport (CSS px) | Original document width | Local document width |
| ---: | ---: | ---: |
| 320 | 604 | 320 |
| 375 | 714 | 375 |
| 390 | 744 | 390 |
| 430 | 824 | 430 |
| 500 | 964 | 500 |
| 600 | 1164 | 600 |
| 768 | 1500 | 768 |
| 809 | 1582 | 809 |
| 810 | 810 | 810 |
| 811 | 811 | 811 |

## Visual and functional validation

Chromium comparisons used the original capture heights, DPR 1, en-US and Asia/Manila. Below are the largest absolute differences among measured section, title, facts, media, related card, CTA and Footer rectangles. Related section and card positions are compared in normal flow after removing their sampled source scroll transforms. The pages end at the Footer, about 170px earlier than the source's trailing document area before copy reflow differences. Desktop and mobile use the shared Header and Footer.

| Width | Alex max delta (CSS px) | Alex source/local page height | Upcountry max delta (CSS px) | Upcountry source/local page height |
| ---: | ---: | ---: | ---: | ---: |
| 1920 | 0.39 | 10774 / 10604 | 0.39 | 11144 / 10974 |
| 1440 | 0.30 | 9649 / 9479 | 0.30 | 10378 / 10208 |
| 1280 | 0.27 | 9060 / 8890 | 0.27 | 9963 / 9794 |
| 1024 | 0.24 | 7792 / 7622 | 33.88 | 8847 / 8711 |
| 768 | 0.55 | 6183 / 6013 | 26.25 | 6710 / 6566 |
| 430 | 0.32 | 5166 / 4995 | 25.91 | 6240 / 6096 |
| 390 | 0.30 | 5096 / 4926 | 25.91 | 6210 / 6066 |
| 375 | 21.12 | 5083 / 4891 | 25.88 | 6226 / 6082 |
| 320 | 0.27 | 5049 / 4879 | 0.47 | 6430 / 6260 |

- Title, Core Info and measured representative media bounds met the approximately 1 CSS px deterministic target. Media height differences were at most 0.25 CSS px for Alex and 0.03 CSS px for the two Upcountry collections. Measured left edges and widths aligned across both routes. Related cards kept their measured heights.
- **Remaining text wrapping**: Alex's Solution takes one fewer line at 375px and shifts the gallery and later sections by about 21px. Upcountry's Overview lead takes one additional line at 1024px and 375px. Final thoughts takes one additional line at 768px, 430px and 390px. These shifts are included in the table.
- **Approved behavior and deferred motion**: Upcountry's overflow is corrected. Hero and CTA effects, Upcountry's editorial backdrop grain, related-project overlap transforms, gallery parallax, reveal and hover motion, page transitions, and exact GSAP/Lenis calibration remain for Phase 6. Static gallery and card geometry use the source layout before animated transforms. No additional Lenis instance, scroll handler or animation loop was added.
- TypeScript, ESLint, 14 targeted functional checks and 45 visual comparisons passed. The 14 include four representative-page checks, five listing checks and five focused homepage regressions. The 45 cover 18 detail comparisons, 18 listing comparisons and nine homepage comparisons. The detail checks exercised both exact routes and `#hero`, keyboard activation, local and external link destinations, script-free content, the absence of remote player embeds, facts sizing and responsive overflow. Upcountry also passed the intermediate widths at 500, 600, 809, 810, 811, 1199, 1200, 1727 and 1728px. The existing browser fixture tracks browser errors. Cross-browser and production-only checks remain assigned to 5F.
- All 1,250 original reference files and all six approved Hero images matched their SHA-256 baselines. Main remains at `0bada3c`. The Phase 4 checkpoint remains `ee490dc6cec6ae2b2b6fe971b5fabe971287137a`.

## Assets and comparisons

Both pages reuse the approved shared fonts, wordmark and booking portrait. Original project artwork, the Framer tool artwork, detail videos and related card posters/marks/previews use reserved frames pending clearance and delivery. The CTA gradient, Upcountry ticker art and uncleared global icons remain provisional. The consolidated inventory records each original placement, dimension, provenance and resolution. All 15 original videos remain mandatory for release. Additional detail videos 21 and 22 are required for playback parity on these two routes. Production asset inventory, external runtime dependencies and the animation provider were left unchanged. [Asset inventory](04-ASSET-INVENTORY.md#phase-5b-project-detail-placements)

All evidence is local under `.git/phase5b/`. In each comparison the source is on the left and the implementation is on the right. Each route and width has a `geometry.json`. Desktop and mobile files include full-page previews and comparisons. Original references remain in their Phase 1 directories.

| Route | Desktop comparison | Mobile comparison |
| --- | --- | --- |
| Alex Carter | `visual/work--alex-carter/1920/comparison.png` | `visual/work--alex-carter/390/comparison.png` |
| Upcountry Manpower Agency | `visual/case-study--upcountry-manpower-agency/1920/comparison.png` | `visual/case-study--upcountry-manpower-agency/390/comparison.png` |

Upcountry's full-width overflow detail is in `visual/case-study--upcountry-manpower-agency/<width>/overflow-before-after.png` at 320, 375, 390, 430 and 768px. Live breakpoint comparisons are `overflow-<width>-before-after.png` at 500, 600, 809, 810 and 811px.

## Changes and preview

- Added the two route entry points under `src/app/work/alex-carter/` and `src/app/case-study/upcountry-manpower-agency/`, the shared data, template and CSS under `src/components/projects/`, and the two `phase-5b-details.spec.ts` files.
- Reused the existing listing preview card by extracting it in `src/components/listing/project-listing.tsx` and scoping its detail variant in `project-listing.css`. Added the audited ticker option in `src/components/home/home-contact.tsx`.
- Updated the progress, roadmap, decisions, Phase 5A report and consolidated inventory. Both phases remain uncommitted.

[Homepage](http://127.0.0.1:3000/) | [Work](http://127.0.0.1:3000/work) | [Case Studies](http://127.0.0.1:3000/case-study) | [Alex Carter](http://127.0.0.1:3000/work/alex-carter) | [Upcountry](http://127.0.0.1:3000/case-study/upcountry-manpower-agency) | [Component gallery](http://127.0.0.1:3000/dev/components)

## Proposed Phase 5C sequence

1. **Work interior pages**. Pruvia Marketing, Riceville Autobody & Trailer LLC, Jaruda Aesthetics, Sevendollarsites, The Builder Brand, TWLVONE, Pink Parlour and Maxsupport all use the observed Work section order, with one cover, paired square gallery cells, terminal video and separate neighbor links. Populate actual outcomes, artwork, roles, live destinations and related cards per page. Related cards can differ from the navigation neighbors. Preserve Figma prototype links on Sevendollarsites, The Builder Brand and TWLVONE.
2. **Work boundary pages**. LumenVoice and Techsourcify follow the same Work template. Represent the unresolved Previous/Next state explicitly and confirm both intended destinations before finalizing these two pages.
3. **Case studies**. Molly and Oh! Japan both use the Upcountry editorial sequence and related-only navigation. Reuse the template and verify project facts, Figma prototype targets, wide/compact crops and two related cards per page. Inventory original images and videos before using them.

The remaining routes show the same two structural variants in the settled captures. No additional layout template is currently evidenced. Phase 5C will need a representation for the two unresolved boundary endpoints and should verify per-project external destinations, role wrapping and media placement from the audit during data entry. See the [exact route map](PHASE-5A-REPORT.md#phase-5-route-coverage). Phase 5C awaits explicit owner authorization.
