# Phase 4A implementation report

2026-12-11 (Asia/Manila). Structurally approved by the owner under D047. The Hero remains visually incomplete. Verified the authorized portfolio root, branch migration/framer-to-nextjs, clean starting tree and Phase 3 checkpoint c1f7e4984882174f77ff33bfb3d031dd3a8b9183 before implementation.

## Homepage sequence

From the [Phase 1 website audit](01-WEBSITE-AUDIT.md). The footer is integrated now as the approved shared shell. Its placement after the remaining content regions will follow naturally when those regions are added.

| # | Source section | Batch | Reusable pieces | Assets and responsive layout | Motion / blocker |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero | 4A | Shared header, responsive local images | Approved gradient and five wide-only thumbnails. Full viewport at reference sizes; 810px and 1728px variants. | Canvas color effect and entrance in Phase 6. Separate grain asset-051 remains uncleared. |
| 2 | Introduction | 4A | Section, SectionHeading, Tag discipline variant | Fourteen text pills; reuses the Hero gradient through the section transition. Stacked below 1728px, with tablet and phone spacing. | Sticky and scale timing in Phase 6. No source video in the section. |
| 3 | Showreel | 4B | MediaFrame, SectionHeading | Sticky rounded frame and heading. Verify crop and sizing at desktop/mobile. | Source showreel MP4 is preserved as audit evidence, with original/production approval pending. Expansion and scrub in Phase 6. |
| 4 | Work history | 4B | Section and text links where applicable | Five entries; confirm logos, imagery, and responsive alignment from audit. | Sticky/reveal treatment later. Unapproved imagery remains gated. |
| 5 | Recent works | 4C | ProjectCard, MediaFrame | Sevendollarsites, Alex Carter, The Builder Brand, LumenVoice. Match card stacking and responsive media. | Original poster/preview rights and mandatory video delivery. Motion later. |
| 6 | Services | 4C | Section, Tag, MediaFrame | Brand Strategy, Digital Design, Development. Match stacked and split layouts. | Clear service artwork. Entrance/scroll choreography later. |
| 7 | Technology stack | 4D | Layout, SectionHeading | Tool icons and letter composition. Verify icon grid and responsive typography. | Tool icon rights pending. Reference-only foreignObject is not production markup. Letter effects in Phase 6. |
| 8 | Testimonials | 4D | Section and text layouts | Six quotes; portrait/logo rights pending. Match card layouts and sticky heading. | Sticky/reveal calibration in Phase 6. |
| 9 | Contact CTA | 4E | BookingLink, Tag, SectionHeading | Approved booking portrait, verified local typography and CTA layout. Shared responsive booking composition. | Sticky and word/portrait transitions in Phase 6. |
| 10 | Footer | 4A shell / 4E integration | SiteFooter | Approved six-tile layout, compact below 1200px. | Third-party icons pending. Final connection to preceding section in 4E. |

Recommended Phase 4B scope is Showreel and Work history. Confirm showreel original/usage and hosting, or leave that frame explicitly provisional while working on verified structure and content.

## Implementation

The App Router home page composes the approved SiteHeader and SiteFooter around a semantic main with exactly two sections. Hero preserves the original brand and statement, editorial italics, responsive gradient box and the decorative 140px thumbnail row at 1728px and above. Introduction preserves the experience count, biography and 14 discipline pills. The approved Lenis provider and GSAP ticker are unchanged, and both sections render without JavaScript. The development gallery remains available.

Integrated assets are asset-003 and assets 006, 054, 057, 055 and 056 in the observed thumbnail order. Public images match the original SHA-256 hashes in the [home asset manifest](../../public/images/home/provenance.json). The app uses local optimized images. No videos or third-party runtime are needed for these two sections. All 15 original videos remain required for release. General Sans, uncleared icons, asset-051 grain and other unapproved assets remain excluded.

## Visual and responsive results

Chromium section crops use the Phase 1 manifest at DPR 1, 1000px height for the four desktop widths and 900px for the five compact widths. The Hero is compared with the settled fold capture and Introduction with a section crop of the revealed full-page reference. The source and preview crops and per-width JSON geometry are under .git/phase4a/visual. Comparisons span exactly the two implemented sections.

| Width | Hero height | Introduction height | Maximum deterministic box delta |
| --- | --- | --- | --- |
| 1920 | 1000px | 782.45px | 0.344px |
| 1440 | 1000px | 667.23px | 0.500px |
| 1280 | 1000px | 667.23px | 0.500px |
| 1024 | 1000px | 748.03px | 0.500px |
| 768 | 900px | 676.77px | 0.141px |
| 430 | 900px | 1031.94px | 0.078px |
| 390 | 900px | 1166.33px | 0.064px |
| 375 | 900px | 1195.13px | 0.063px |
| 320 | 900px | 1379.11px | 0.083px excluding the documented pill wrap |

The headline, statement, gradient box, experience block, biography and pill group are measured against the preserved source. The pill test compares individual rectangles and the wide hero test compares all five thumbnails. No page overflow was found at the nine widths. At 320px the original long No-Code Builder pill begins at x=-29.22px. The preview wraps its label inside the available width. It adds 20.80px to the section and moves the following two pills down by one line.

The source's settled blue wash involves a separate canvas layer. The static preview uses only the approved original image and measured placement. The resulting Hero background differs visibly from the settled image with canvas, grain and entrance/scroll effects enabled. The title and statement are immediately visible. Exact motion, artwork compositing and cross-browser parity remain pending.

Desktop hero/intro comparison screenshots are .git/phase4a/visual/1920/hero-comparison.png and intro-comparison.png. Mobile equivalents are under .git/phase4a/visual/390. Raw source crops and previews are alongside them.

## Validation and preview

- TypeScript and ESLint passed.
- Nine Chromium section comparison cases passed. Five targeted Chromium functional cases passed, covering home visibility without scripts, header menu, footer links, focus, gallery responsive behavior and scroll locking. The production-only gallery case was intentionally skipped on the dev server.
- Existing tests remain intact. The old Phase 2 root smoke assertions describe the removed temporary landing page. They were outside this targeted run and should be updated for the assembled homepage before the comprehensive Phase 4E run.
- All 1,250 baseline reference hashes match. Main and dependency manifests are unchanged.

[Homepage](http://127.0.0.1:3000/) and [component gallery](http://127.0.0.1:3000/dev/components) remain on port 3000. Run npm.cmd run dev from the portfolio repository to restart if needed.

Changed files include src/app/page.tsx, src/app/home.css, src/components/home, the shared UI variant definitions, public/images/home, the two Phase 4A Playwright files, and the scope and progress documentation. This Phase 4A work remains uncommitted and was carried forward into authorized Phase 4B.

## Owner review

The owner accepted the reported 0.5 CSS px structural accuracy and approved the 320px No-Code Builder wrap. Preserve all six locally hosted, hash-verified images. The settled blue canvas and grain effects remain unresolved and explicitly assigned to Phase 6, including appearance, layering and motion. See the [animation audit addendum](03-ANIMATION-AUDIT.md#phase-4b-hero-effects-evidence).
