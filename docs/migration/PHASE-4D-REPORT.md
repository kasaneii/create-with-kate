# Phase 4D implementation report

2026-12-11 (Asia/Manila). The assembled homepage is ready for owner review on `migration/framer-to-nextjs`.

| Order | Audited section | Status |
| ---: | --- | --- |
| 1 | Hero | Approved structure. Canvas and grain remain open for Phase 6. |
| 2 | Introduction and service pills | Approved structure and 320px No-Code Builder wrap. |
| 3 | Showreel | Approved structure and provisional playback. |
| 4 | Work history | Approved structure and provisional imagery. |
| 5 | Recent works | Approved structure and provisional posters, marks and preview videos. |
| 6 | Services | Approved structure and provisional illustrations. |
| 7 | Technology stack | Approved structure and provisional tool icons. |
| 8 | Testimonials | Approved structure and 375px/320px card constraints. Portraits, badge, mark and transition artwork remain provisional. |
| 9 | Contact CTA | Added the audited heading, responsive workflow labels, booking link and nine-slot project-image ticker. The link retains its source destination and shows the approved portrait and "+ YOU" state on hover or keyboard focus. |
| 10 | Footer | Reused the approved shared footer once, outside the main landmark. Preserved its six destinations and 1200px breakpoint. The homepage Back to top control now targets the start of main. |

Contact CTA reuses `SectionHeading`, `BookingLink`, the approved Inter Display fonts and the already bundled booking portrait (asset-034). The shared header and footer remain the Phase 3 components. No new assets, dependencies or animation loops were added. CTA sticky positioning, title motion, portrait transition and ticker movement are assigned to Phase 6. Static content and booking remain usable without JavaScript.

## Geometry and validation

Chromium used the original viewport heights and DPR 1. The maximum measured CSS-pixel difference covers section geometry, the CTA title and content boxes, booking control, ticker and nine relative frame rectangles, the footer boundary and all six footer tiles.

| Width (px) | Max difference (CSS px) |
| ---: | ---: |
| 1920 | 0.391 |
| 1440 | 0.297 |
| 1280 | 0.266 |
| 1024 | 0.203 |
| 768 | 0.016 |
| 430 | 0.026 |
| 390 | 0.007 |
| 375 | 0.021 |
| 320 | 0.024 |

All six Footer tile rectangles matched at every width. The 170px Footer overlap is measured against the CTA's noninteractive ticker area. Main section edges are contiguous, and the assembled page had no horizontal overflow at the nine widths. The original CTA switches between 809px and 810px and between 1727px and 1728px, verified in live Chromium. The first eight section implementations and both owner-approved narrow-screen adjustments were carried forward.

TypeScript and ESLint passed. Chromium passed 9 new section and assembly comparisons, 27 Phase 4A-4C visual regressions, 3 Phase 4D functional tests and 9 earlier functional checks. The tests verified section order, one header and footer, the in-page return link, the booking destination, keyboard focus and script-free rendering. Internal links retain their audited destinations. Inner pages remain pending. All 1,250 preserved reference hashes and six approved Hero image hashes matched. Local main remains at `0bada3cccb1cb7594e09e17bc4bfd3dc2250909b`.

## Outstanding requirements

The [consolidated homepage inventory](04-ASSET-INVENTORY.md#outstanding-homepage-assets-through-phase-4c) records the source, clearance status and impact of outstanding assets. CTA gradient asset-033 and ticker assets 035-043 require rights clearance. Their absence leaves the audited dark base and verified frame geometry visible. The shared Footer still has two unresolved navigation pictograms and three unresolved social icons. The existing Back to top glyph remains in use. All 15 original videos remain mandatory for release.

Phase 4E should investigate the inherited 1,421.20px desktop artwork and transition gap after Recent works, document the source Technology stack transform (-570px in sampled states), review assembled backgrounds and section boundaries, and verify the inherited Footer brand and blur treatment. It should run comprehensive homepage visuals, cross-browser, accessibility and production-only checks, and update the Phase 2 root smoke assertions for the assembled homepage. Motion calibration remains in Phase 6.

## Preview and evidence

Both port 3000 routes returned HTTP 200. [Homepage](http://127.0.0.1:3000/) | [Component gallery](http://127.0.0.1:3000/dev/components)

| Viewport | Evidence under `.git/phase4d/visual/` |
| --- | --- |
| 1920px desktop | `1920/contact-comparison.png`, `1920/contact-ticker-comparison.png`, `1920/footer-comparison.png`, `1920/homepage.png` |
| 390px mobile | `390/contact-comparison.png`, `390/footer-comparison.png`, `390/homepage.png` |
| All nine widths | `<width>/geometry.json` |

Comparisons show Framer on the left and the local preview on the right. The preserved 1920px screenshot is blank in this region, so desktop pairs use supplemental live captures. Desktop CTA evidence shows the heading and button separately from the visible ticker tail. Both Footer pairs use live captures with all tiles visible. The 390px CTA uses the preserved audit screenshot. Full-page screenshots show the local assembly for owner review. Original references were preserved.

Changed files for Phase 4D are `src/app/page.tsx`, `src/app/home-contact.css`, `src/components/home/home-contact.tsx`, shared `site-footer.tsx` and `elements.tsx`, the new Phase 4D e2e and visual specs, the two scoped Phase 4C regression specs, and the relevant approval, inventory and progress documents. The working tree remains uncommitted. The owner approved Phase 4D structural implementation and accepted the measured 0.391 CSS px geometry under D053. Phase 4E was separately authorized under D054.
