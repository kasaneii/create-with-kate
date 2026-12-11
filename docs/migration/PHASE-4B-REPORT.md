# Phase 4B implementation report

2026-12-11 (Asia/Manila). Ready for owner review. Continued from unrevised Phase 4A work on migration/framer-to-nextjs at c1f7e4984882174f77ff33bfb3d031dd3a8b9183.

| Implemented section | Implementation | Provisional items |
| --- | --- | --- |
| 3. Showreel | SectionHeading and MediaFrame. Viewport-sized sticky stage in a 2,000px track at the wide reference size, 500px tablet and 270px phone media heights. | No playback. video-direct-01 is the audited 1920x1080 Framer-published T4zY9LY1lnspcsqYoEkX4awwjPg.mp4. Confirm the authoring original, picture/soundtrack rights and local production hosting. The preserved 31.58s copy is reference only. Expansion, scrub and heading effects are Phase 6. |
| 4. Work history | Shared oversized title layout, exact five roles, employers, dates and descriptions. Desktop quote text opens on hover and keyboard focus. Compact layouts retain the source two-column rows. | Wide quote backgrounds 058, 059, 060 and 061 (last reused) and avatars 029, 032, 031, 028 and 026 need rights clearance. Card motion is deferred. |
| 5. Recent works | Shared oversized title and MediaFrame, exact four project captions, details and destinations, linked media boxes, and See all works. Two columns at 1728px and above; stacked below. | Four poster images and four project marks await Recent works clearance. Original preview videos remain required. |

No new production assets were integrated during Phase 4B. All six approved Hero images are unchanged. The preview uses development labels in unresolved media slots. Original recent titles and project routes are represented as links. Their detail pages and the Work listing remain assigned to later implementation.

| Project | Required poster / mark | Required preview original (audit ID) |
| --- | --- | --- |
| Sevendollarsites | asset-004 / asset-005 | video-original-03 |
| Alex Carter | asset-006 / asset-007 | video-original-04 |
| The Builder Brand | asset-008 / asset-009 | video-original-02 |
| LumenVoice | asset-010 / asset-011 | video-original-01 |

The four original IDs map to observed playback IDs in [video-inventory.json](video-inventory.json). Asset-006's existing approval is retained for the Hero placement. All 15 original videos remain mandatory for release. Source grain asset-051 and the Hero canvas remain unresolved. The [animation audit](03-ANIMATION-AUDIT.md#phase-4b-hero-effects-evidence) preserves their Phase 6 evidence and requirements. No animation provider, dependencies or RAF loops were added or changed.

## Validation

Chromium section comparisons covered 1920, 1440, 1280, 1024, 768, 430, 390, 375 and 320px at the preserved heights and DPR 1. Showreel sampled frame and section heights matched. Work history section and row rectangles differed by at most 0.18 CSS px; Recent works section height and project frame rectangles differed by at most 0.22 CSS px. The approved 320px wrap shifts following content by 20.80px. Tests account for this when checking section boundaries. No horizontal overflow was detected. The geometric pass does not establish media or pixel parity. Reference heading reveal masks, source Showreel playback, missing assets and exact scroll motion are visibly different from the static preview.

TypeScript and ESLint passed. All 18 targeted Chromium visual cases passed (9 Phase 4B and 9 Phase 4A regressions). Seven targeted Chromium functional cases passed, with the production-only gallery case skipped on this development run. Tests covered navigation, shared footer and menu, wide work-note hover/focus, section order, relative project links and script-free Hero/Introduction. All 1,250 original reference hashes and the six approved Hero images were verified unchanged.

Desktop comparison pairs are under .git/phase4b/visual/1920, and mobile pairs under .git/phase4b/visual/390. Each directory has showreel-comparison.png, work-history-comparison.png, recent-works-comparison.png and geometry.json. The original reference files were read without modification.

[Homepage](http://127.0.0.1:3000/) and [component gallery](http://127.0.0.1:3000/dev/components) are live on port 3000.

Phase 4B changes include src/app/page.tsx, src/app/home-work.css, the three new sections and their shared heading/data under src/components/home, the scoped Chromium tests, the continued Phase 4A regression test, and the approval and evidence documentation. The working tree is uncommitted. Recommended Phase 4C scope is Services and Technology stack, after owner review of this batch and clearance of affected artwork.

## Owner review

D049 approves the reported structural implementation and geometry. Media remains provisional. Phase 4C was authorized separately under D050, including Services, Technology stack and Testimonials.
