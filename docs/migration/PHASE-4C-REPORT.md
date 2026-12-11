# Phase 4C implementation report

2026-12-11 (Asia/Manila). Ready for owner review on `migration/framer-to-nextjs`. The homepage renders its first eight audited sections in order with the shared header and footer.

| Audited section | Implementation and reused components | Provisional elements |
| --- | --- | --- |
| 6. Services | Three numbered services with the original descriptions and tags. Reuses the shared homepage section heading, MediaFrame and Tag. The wide four-column layout stacks on narrower screens. | Three service illustrations retain their original frame geometry pending rights clearance. The source's texture mapping is unverified. |
| 7. Technology stack | Original two-line Cal Sans title and all ten linked tools in the audited order. Icon slots retain their measured sizes and display the corresponding tool names. | Ten tool icons await rights clearance. The title and section transforms are assigned to Phase 6. |
| 8. Testimonials | All six original quotes, author names and roles. Desktop retains the staggered card layout and compact widths use one column. The heading remains readable in the static view. | Portraits, badge, wordmark, and transition artwork await clearance. The ticker and scroll choreography are assigned to Phase 6. |

Phase 4C integrated zero new production assets. The six approved Hero images are unchanged. The [consolidated homepage asset inventory](04-ASSET-INVENTORY.md#outstanding-homepage-assets-through-phase-4c) records source, intended placement, rights and availability, resolution and impact for each outstanding asset group. Hero canvas and grain are assigned to Phase 6. Showreel playback, Work history imagery, and Recent works posters, marks and preview videos remain provisional. All 15 original videos are required for release.

## Geometry and responsive comparisons

Figures are the maximum absolute difference in CSS pixels across measured relative section geometry and sampled inner rectangles, at the original viewport heights and DPR 1. Screenshot frames use each section's baseline layout.

| Width | Services | Technology stack | Testimonials |
| ---: | ---: | ---: | ---: |
| 1920 | 0.55 | 0.00 | 0.00 |
| 1440 | 0.42 | 0.02 | 0.00 |
| 1280 | 0.36 | 0.00 | 0.00 |
| 1024 | 0.28 | 0.02 | 0.00 |
| 768 | 0.05 | 0.02 | 0.52 |
| 430 | 0.05 | 0.00 | 0.56 |
| 390 | 0.09 | 0.00 | 0.58 |
| 375 | 0.05 | 0.00 | 3.00 |
| 320 | 0.05 | 0.00 | 58.00 |

At 375px, one testimonial card is 3px narrower to prevent clipping. At 320px, the source has cards extending past the viewport. The constrained cards reflow, creating a 34.95px section-height difference and a maximum measured card rectangle difference of 58px. The Services eyebrow at 320px uses 8.576px typography (source 9px) so its labels stay fully visible on one line. The approved 320px Introduction pill wrap is preserved and shifts following content by 20.80px. No horizontal page overflow was observed at the nine widths.

The 1920px source places a 1,421.20px artwork and transition span between Recent works and Services. The local Services starts roughly 1,421px earlier because that preceding treatment is outside the approved Phase 4B structure. The source also applies a sampled -570px vertical transform to Technology stack, confirmed live at 1920, 1440 and 390px. The Technology stack and Testimonials use contiguous baseline flow here. The GSAP and Lenis providers and animation loop are unchanged. The missing artwork and deferred motion remain visible differences in the comparisons.

## Validation and evidence

- TypeScript and ESLint passed. Targeted Chromium functional checks returned nine passes and one skip for the production-only gallery case on the development server. Coverage includes section order, links, shared header and footer, Work history hover and focus, script-free content and unclipped testimonial cards at 320px.
- All nine Phase 4C Chromium visual cases passed. All 18 Phase 4A and 4B visual regressions passed. All 1,250 original reference hashes and six approved Hero image hashes matched.
- Desktop comparison pairs at 1920px and mobile pairs at 390px are under `.git/phase4c/visual/1920/` and `.git/phase4c/visual/390/`. Each directory contains `services-comparison.png`, `technology-comparison.png`, and `testimonials-comparison.png`. The all-width measurements are in the corresponding directories under `.git/phase4c/visual/`.
- Port 3000 returned HTTP 200 for both the [homepage](http://127.0.0.1:3000/) and [component gallery](http://127.0.0.1:3000/dev/components).

## Changed files and handoff

Phase 4C changed `src/app/page.tsx` and added `src/app/home-content.css`, `src/components/home/home-content-data.ts`, `home-services.tsx`, `home-technology-stack.tsx` and `home-testimonials.tsx` under `src/components/home/`. It added the two `home-phase-4c.spec.ts` suites and scoped the two Phase 4B specs to continue verifying the first five sections. Documentation changes cover `AGENTS.md`, `docs/PROGRESS.md`, `docs/DECISION-LOG.md`, the Phase 4B approval, the asset inventory and this report.

The migration branch remains uncommitted at `c1f7e4984882174f77ff33bfb3d031dd3a8b9183`. Local main remains at `0bada3cccb1cb7594e09e17bc4bfd3dc2250909b`. Phase 4D should cover the audited Contact CTA and its transition into the shared footer after owner approval. Full homepage and cross-browser validation remain scheduled for Phase 4E.

## Owner review

D051 approves Phase 4C structure. Services and Technology stack geometry within 0.55 CSS px and Testimonials geometry within 0.58 CSS px from 390px upward are accepted. The owner approved the constraints at 375px and 320px and retained the 320px No-Code Builder wrap. The inherited desktop transition gap goes to Phase 4E investigation. All outstanding asset and motion requirements carry forward.
