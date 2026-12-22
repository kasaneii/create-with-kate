# Phase 7A.2 — Work and Case Studies visual refinements

Status: two rounds implemented and validated (2026-12-21 and 2026-12-22). Approved by the owner under D082 on 2026-12-22 and committed as "fix: refine project CTA gradients and footer spacing" on `migration/framer-to-nextjs`. The original Phase 7A responsive audit is still pending. Phase 7B has not started.

Base: `341ba79` (Phase 7A.1, D080) on `migration/framer-to-nextjs`.

## Executive summary

| Item | Result |
| --- | --- |
| Project-route CTA (D081) | All 16 project routes use one scoped `listing` variant of the shared CTA: /work, /case-study, the 11 Work pages and the 3 Case Study pages. It reproduces the source /work CTA: <ul><li>the gradient contained in the section, with a clean full-width edge under the light page;</li><li>the /work gradient crop;</li><li>50px more space below Book a call on phones.</li></ul> It matches the source within 1px at 14 widths (320–1920). The homepage CTA is unchanged. |
| Bottom-edge blur | The source has the same fixed eight-layer blur on both listings and all 14 project pages (Resume has none). The approved `ViewportBlur` component is now rendered once on those 16 routes, throughout the page. |
| Contact footer | The 170px of blank space below the footer is removed. The page height, footer, tile grid and "Create with Kate" position now match the source within 1px at 11 widths, at the end of the page and through the scroll. |
| Firefox font error | `.project-detail` now inherits the weight its text uses (600) instead of an unused 400 face. Typography and layout are unchanged on all 14 pages. The Firefox test passes 191 of 192 runs, against about 1 failure in 8 before. |
| Case Studies CTA | The live original /case-study page has its own CTA. The owner chose the /work-style CTA there too, with no separate variant (D082). |

## Round 1 (2026-12-21): listings and blur

### Discrepancies and root causes

1. **The gradient bled over the last project cards.**
   - The shared CTA's art layer started 638px above the section at 1440 (the homepage framing), and the section only clipped horizontally.
   - The source /work CTA clips at its own edges (`overflow: clip`), which gives the light band and the clean edge.
2. **Wrong crop.**
   - The source /work layer is 135% of the CTA height (130% on phones), ending 100px below the CTA. The homepage layer is 155% (120% on phones).
   - At 1440 that is 1811px at −370 against 2079px at −638.
3. **Phone height.** The source /work CTA keeps 250px below Book a call on phones, 50px more than the homepage. The heading, labels, Book a call and top padding are identical.
4. **Missing blur** on the listings and project pages.

### Bottom-edge blur

Source layers on every audited route (1440 and 390), identical to the approved homepage component:

- fixed, 150px high;
- eight layers, with masks stepping by 12.5%;
- `blur(0.078125px)` to `blur(10px)`;
- `pointer-events: none`.

The component is rendered once, after the footer, so its keyboard rules (`:focus-visible ~`, `:has(:focus-visible) ~`) still apply. It is unchanged:

- z-index 9, under the menu (10);
- hidden while a focus ring shows;
- removed for reduced motion, forced colors and reduced transparency.

| Route | Source blur | Local |
| --- | --- | --- |
| /work, /case-study | yes | added |
| 11 Work pages, 3 Case Study pages | yes | added |
| /, /contact, /playground | yes | already present |
| /resume | no | none |

## Round 2 (2026-12-22): project pages, Contact footer, Firefox

### CTA on all 16 project routes (D081)

- **Root cause.** After round 1, the 14 project pages still used the default (homepage) framing, as D080 and round 1 had kept it. Their gradient therefore rose 638px (1440) above the CTA, over the related project cards (supplied Oh Japan screenshot).
- **Change.** `src/components/projects/project-detail.tsx` renders `<HomeContact variant="listing" />`.
  - There is no page-specific CSS; the existing `.home-contact-listing` rules handle every route.
  - D081 records the requirement and supersedes the conflicting part of D080.
- **Coverage.**
  - All 16 project routes carry `data-contact-variant="listing"`, with identical CTA geometry (verified on every route).
  - The clean edge is verified on all 16 at 1440, and on four representative routes at 390.
  - The homepage keeps `default`, `overflow-y: visible` and its 2079px rise.

Source /work CTA against the local implementation, relative to the CTA top. Each cell: section height, gradient top, gradient height, title top, label top, Book a call top. The local values are identical on every project route.

| Width | Source /work | Local (all 16 routes) |
| --- | --- | --- |
| 1920 | 1536, −607.4, 2243.4, 200, 592.6, 697 | 1536.4, −607, 2243.4, 200, 593, 697.4 |
| 1728 | 1495.4, −423.7, 2019.1, 200, 552, 656.4 | 1495.8, −423.3, 2019.1, 200, 552.3, 656.8 |
| 1600 | 1375.8, −381.5, 1857.3, 200, 532.3, 636.8 | 1375.4, −381.4, 1856.8, 200, 532, 636.4 |
| 1440 | 1341.8, −369.6, 1811.5, 200, 498.4, 602.8 | 1341.5, −369.5, 1811.1, 200, 498.1, 602.5 |
| 1280 | 1307.9, −357.8, 1765.7, 200, 464.5, 568.9 | 1307.7, −357.7, 1765.3, 200, 464.3, 568.7 |
| 1200 | 1291, −351.8, 1742.8, 200, 447.6, 552 | 1290.7, −351.7, 1742.5, 200, 447.3, 551.7 |
| 1024 | 1253.7, −338.8, 1692.4, 200, 410.3, 514.7 | 1253.5, −338.7, 1692.2, 200, 410, 514.5 |
| 810 | 1208.3, −322.9, 1631.2, 200, 364.9, 469.3 | 1208.1, −322.8, 1631, 200, 364.7, 469.1 |
| 768 | 922.4, −176.7, 1199.1, 100, 259.6, 318.4 | 922.4, −176.7, 1199.1, 100, 259.6, 318.4 |
| 600 | 886.7, −166, 1152.8, 100, 223.9, 282.7 | 886.7, −166, 1152.7, 100, 223.9, 282.7 |
| 430 | 850.7, −155.2, 1105.8, 100, 187.9, 246.7 | 850.6, −155.2, 1105.8, 100, 187.8, 246.6 |
| 390 | 842.2, −152.6, 1094.8, 100, 179.4, 238.2 | 842.2, −152.6, 1094.8, 100, 179.4, 238.2 |
| 375 | 839, −151.7, 1090.7, 100, 176.2, 235 | 839, −151.7, 1090.7, 100, 176.2, 235 |
| 320 | 827.3, −148.2, 1075.5, 100, 164.5, 223.3 | 827.3, −148.2, 1075.5, 100, 164.5, 223.3 |

The following are unchanged; the variant only adds a class:

- Book a call hover, the sticky End state and LET'S TALK!;
- the strip loop and the title entrance;
- the footer release and the blur.

### Contact footer

**Root cause.**
- Phase 5 built Contact from an audit captured at the top of the page. There, the Framer footer is still shifted up 170px by its release, while the page keeps its final height of 2671px (1440).
- Phase 5 reproduced that statically: a footer overlap of −170px plus `padding-bottom: 170px` on `.contact-page` to keep the height.
- Phase 6 replaced the static overlap with the scroll-driven release, which returns the footer to its natural position at the end, but the compensating padding stayed. The page became 170px taller than the source, all of it blank after the footer: 186px below the cards instead of 16px.
- Contact is the only page with that padding.

**Not the cause.** Each of these was checked and matches the source:
- the footer component, its grid and the release (trigger, start and end; no pin);
- stacking;
- the blur.

"Create with Kate" sits behind the tile grid in the source too, on Contact and the homepage, 239px below the first tile at 1440. It does not animate separately; only the footer's 170px release moves, as in the source.

**Change.** `src/app/contact/contact.css`: the `padding-bottom: 170px` is removed.
- With motion, the footer releases to its natural position and the page height equals the source.
- Without motion (reduced motion, no JavaScript) the footer keeps its static 170px overlap, like the homepage, listings and project pages, and leaves no blank space.
- The shared footer component is unchanged and no variant was needed.

**Measurements**, source against local at the end of the page. Each cell: page height, footer top, grid top, grid width, brand x, brand top.

| Width | Source | Local |
| --- | --- | --- |
| 1920 | 2786, 2121.7, 2137.7, 1888, 505.2, 2376.9 | 2786, 2121.6, 2137.6, 1888, 505.2, 2376.8 |
| 1440 | 2671, 2007, 2023, 1408, 265.2, 2262.2 | 2671, 2006.9, 2022.9, 1408, 265.2, 2262.1 |
| 1280 | 2645, 1980.7, 1996.7, 1248, 185.2, 2235.9 | 2645, 1980.6, 1996.6, 1248, 185.2, 2235.8 |
| 1024 | 2603, 1938.6, 1946.6, 1008, 284.6, 2232.2 | 2603, 1938.5, 1946.5, 1008, 284.6, 2232.1 |
| 810 | 2567, 1903.4, 1911.4, 794, 177.6, 2197 | 2567, 1903.3, 1911.3, 794, 177.6, 2196.9 |
| 768 | 2480, 1815.5, 1823.5, 752, 270.3, 2128.3 | 2479, 1815.4, 1823.4, 752, 270.3, 2128.2 |
| 600 | 2452, 1787.9, 1795.9, 584, 186.3, 2100.7 | 2452, 1787.8, 1795.8, 584, 186.3, 2100.6 |
| 430 | 2424, 1759.9, 1767.9, 414, 101.3, 2072.7 | 2424, 1759.9, 1767.9, 414, 101.3, 2072.7 |
| 390 | 2417, 1753.3, 1761.3, 374, 81.3, 2066.1 | 2417, 1753.3, 1761.3, 374, 81.3, 2066.1 |
| 375 | 2415, 1750.8, 1758.8, 359, 73.8, 2063.6 | 2415, 1750.8, 1758.8, 359, 73.8, 2063.6 |
| 320 | 2406, 1741.8, 1749.8, 304, 46.3, 2054.6 | 2406, 1741.8, 1749.8, 304, 46.3, 2054.6 |

**Scroll sequence** at 1440, after settling at each position: the first tile's top in the viewport.

| scrollY | 671 | 871 | 1071 | 1221 | 1371 | 1501 | 1591 | 1671 (end) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Source | 1182 | 982 | 782 | 667 | 588 | 520 | 432 | 352 |
| Local before | 1012 (at 841) | … | … | … | … | … | … | 182 at 1841 (end) |
| Local after | 1182 | 982 | 782 | 667 | 588 | 519 | 432 | 352 |

**Audit of the other footer pages** at 1440 and 390, source against local, blank space below the cards:
- the homepage, /work and Work pages match the source;
- /case-study and the Case Study pages: the source has about 180px of blank space there because its footer is static. Locally they end cleanly, through the D080-approved sliding footer. No change.
- /playground has no shared footer.

### Firefox font correction

- **Cause.**
  - `.project-detail` set Plus Jakarta Sans as its inherited family at the default weight 400. No text uses that face: Jakarta text on the 14 pages is all 600, 700 or 800.
  - In Firefox development runs, a transient restyle requested the unused 400 face and cancelled it about 12ms later. The cancellation was logged as `downloadable font: download failed` and failed the console-error check.
  - It was dev-server only: it never occurred in production runs.
- **Change.** `.project-detail { font-weight: 600 }`, the weight its text uses.
- **Typography check.** Every text-bearing element on all 14 pages, at 1440 and 390, was compared before and after: family, weight, size and box (x, y, width, height), plus page height. There were 0 differences.
- **Results**, `phase-5c` "… preserves listing, editorial and related destinations", Firefox, development, 2 workers, 24 runs per round:

| Rounds | Before the fix | After the fix |
| --- | --- | --- |
| Combined | about 17 failures in 135 runs | 1 failure in 192 runs |

  - The single failure after the fix happened in a round whose error output was not kept, so its cause is undetermined. Five later rounds of 24, with full output kept, passed.
  - No console error was suppressed, no retry was added and no assertion changed.

## Visual baseline updates

`tests/helpers/shared-cta.ts` derives a project route's CTA and footer expectation from a reference audit, applied at the route's own source CTA top. All 16 project routes now use the source /work audit:

- `tests/visual/phase-5a-listings.spec.ts`: listings use the /work reference (round 1).
- `tests/visual/phase-5b-details.spec.ts`: the 14 project pages use the /work reference (D081). Previously they used the homepage reference.
- `tests/visual/phase-5d-contact-resume.spec.ts`: in reduced motion, Contact's page height is the source height minus the static 170px overlap. With motion it equals the source exactly; `phase-7a2` checks that at 11 widths.

Tolerances are unchanged and no assertion was removed. The original Framer references and audits were not modified.

## Test results

**Static checks and build.**
- TypeScript: pass.
- ESLint: pass, zero warnings.
- Production build in the isolated copy: pass, 23 static pages, BUILD_ID `ib407lOVDiSO9TiwHr5x_`.

**New spec** `tests/e2e/phase-7a2.spec.ts`, 9 tests:
- CTA framing against the source table at 14 widths on two listings and two project pages, ±1px, with no horizontal overflow;
- a clean edge on all 16 project routes;
- the listing variant on all 16 routes, with the homepage keeping its framing;
- blur layers, positions and absence on /resume;
- interaction under the blur;
- the menu, focus and reduced motion;
- the Contact footer ending against the source at 11 widths, after the release completes;
- the Contact footer without motion: static 170px overlap, ≤16px below the cards.

**Updated.**
- `phase-7a1`: all 16 project routes equal the homepage content geometry and one another's full geometry.
- `phase-6e1`: back-navigation wait (round 1).

**Development e2e**, all three engines: 7A.1, 7A.2, 5c, 5d, 5f, 6a, 6d, 6e1, 6e2, 6f, 6g, 6h and the provider contract. Result: 340 passed, 2 skipped, 0 failed.

**Visual suite** (Chromium, immutable references): 225 passed, 27 skipped (pre-existing), 0 failed.

**Production e2e** (build `ib407lOVDiSO9TiwHr5x_`, same specs, all three engines): 322 passed, 20 skipped (development-only probes), 0 failed.

**Architecture.**
- The Lenis provider (lerp 0.0775), the single GSAP ticker, the ScrollTrigger setup and the footer release code are untouched in this phase.
- `phase-6a`, `phase-6e2` and the provider-contract spec pass, including the development-only GSAP cleanup probes.

## Before-and-after screenshots

The local gallery is `docs/migration/evidence/phase-7a2/index.html` (Git-ignored).

- **Round 1:** /work and /case-study at 1440, 1272, 810 and 390. Each shows the CTA edge and a mid-page blur view, as original, before (`341ba79`) and after.
- **Round 2** (`#round2`):
  - /work/alex-carter and /case-study/oh-japan at 1440 and 390 (CTA edge and blur);
  - /contact at 1440 and 390 (footer 400px before the end, and at the end), as original, before (round-1 build) and after;
  - the four supplied owner screenshots.

## Remaining differences and risks

1. **Case Studies CTA (accepted under D082).**
   - The live original /case-study page has its own CTA:
     - a dark band at the top from about 1272px down;
     - a 32px gutter;
     - 1434px tall at 1440.
   - The original project pages also have page-specific CTAs.
   - The owner kept the /work-style CTA on all 16 routes, with no separate variant.
2. **Project-page heights (accepted under D082).** Because of the standardized CTA, Work pages are 100px taller than the source at 1440, and 150px taller on phones.
3. **Reduced motion on Contact.** The footer keeps the release's starting overlap, consistent with every other footer page. It no longer leaves blank space.
4. **Firefox (open Phase 9 risk, D082).** One undiagnosed failure in 192 repeated development runs after the font correction. No failure occurred in production runs.
5. **Unchanged gates.**
   - Provisional media: ticker thumbnails, card media and footer icons.
   - All asset, rights and video gates.
   - The external reference backup (planned, destination not approved).
   - The original Phase 7A responsive audit: intermediate widths, landscape, zoom, overflow and sticky boundaries.

## Files in the checkpoint

- **Source:**
  - src/components/home/home-contact.tsx
  - src/app/home-contact.css
  - src/components/listing/project-listing.tsx
  - src/components/projects/project-detail.tsx
  - src/components/projects/project-detail.css
  - src/app/contact/contact.css
  - src/components/inner-pages/viewport-blur.tsx (comment only)
- **Provenance:** public/images/home/provenance.json (asset-033 placement).
- **Tests:**
  - new: tests/e2e/phase-7a2.spec.ts;
  - updated: tests/helpers/shared-cta.ts, tests/visual/phase-5a-listings.spec.ts, tests/visual/phase-5b-details.spec.ts, tests/visual/phase-5d-contact-resume.spec.ts, tests/e2e/phase-7a1.spec.ts, tests/e2e/phase-6e1-listings.spec.ts.
- **Docs:**
  - this report;
  - docs/DECISION-LOG.md (D081, D082);
  - docs/PROGRESS.md, docs/ROADMAP.md, docs/migration/04-ASSET-INVENTORY.md and CLAUDE.md.
- **Excluded:** the comparison gallery, protected Framer references, evidence, backups and scratch files. They are Git-ignored or outside the repository.

## Approval and checkpoint

Under D082 the owner approved Phase 7A.2 and authorized one commit, "fix: refine project CTA gradients and footer spacing", and a normal push of `migration/framer-to-nextjs` as kasaneii.

- The validation results above were reused: no implementation file changed after the final runs.
- Not authorized: the remaining Phase 7A responsive audit, Phase 7B, asset recovery or deployment.
