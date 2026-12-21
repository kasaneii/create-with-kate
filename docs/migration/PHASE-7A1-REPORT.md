# Phase 7A.1 — Shared CTA, Resume navigation and global header

Status: implemented on 2026-12-18. Approved by the owner on 2026-12-21 under **D080**. The visual baseline was reconciled, and the checkpoint was committed as `feat: unify portfolio CTA and persistent navigation` and pushed to `migration/framer-to-nextjs` only. Phase 7B has not started.

Base: `f566aac` on `migration/framer-to-nextjs`. No earlier Phase 7A work existed in the working tree (it was clean at the start), so none had to be preserved.

## Executive summary

| Item | Result |
| --- | --- |
| 1. Shared CTA | All 16 project routes now render the approved homepage Get in Touch CTA unchanged: the asset-033 gradient, heading, labels, Book a call (hover, sticky End, LET'S TALK!), the thumbnail strip and its loop, scroll entrance, booking destination and keyboard access. Measured geometry is identical to the homepage at all nine reference widths. |
| 2. Resume navigation | Rebuilt to the source structure: four links, the toggle, four links, in one fixed pill. The toggle no longer overlaps any link, and nothing is clipped. Geometry matches the source within 0.1px at 1440, 1024 and 390. |
| 3. Contact gradient | The band below Contact Now is the same owner-cleared asset-025 wave as the homepage (same Framer image ID). It is now rendered upside down, at the source rise (100/200/400px), size and layering. The pixels match the source. |
| 4. Global header | Fixed and reachable at the top, middle and end of all 20 routes. The `position:absolute` override on /work, /work/* and /contact is removed. One header instance, one Lenis instance, no layout shift. |

Two small defects found during verification were also fixed:

- the Resume Contact heading showed "Let?s" instead of the source's "Let’s";
- "Based in PH" in the header wrapped onto two lines in Firefox and WebKit on every route.

## Root causes

1. **CTA.** Listings and details used `HomeContact` without the gradient. D079 had deferred reuse of the gradient to the asset batch.
   - The gradient geometry was scoped to `.home-page`.
   - Work details passed `showTicker={false}`.
   - Listing and detail CSS overrode the CTA padding, gutter, booking gap, ticker height and labels per page, to reproduce each source page.
   - The project title entrance used different breakpoints on case studies.
2. **Resume navigation.** It used a `<details>` element. On tablet and desktop the link row was absolutely centred under the toggle, with no horizontal padding. A `margin-right: 35px` after the fourth link stood in for the toggle's place.
   - The row was wider than its backdrop, so Intro and Contact were cut off.
   - The toggle was not part of the row, so it sat over the gap between Experience and Education.
3. **Contact.** `.contact-page-graphic` was a provisional solid `#171717` block (`data-media-state="provisional"`). Asset-025 had not been placed there.
4. **Header.** `SiteHeader` set `data-scroll-with-page` on /contact, /work and /work/*. `components.css` then switched the header to `position:absolute`, so it scrolled away. This had been added to mirror the source, which does the same on those routes.

## Original-site findings (live Framer, Chromium)

### CTA (1440px)

| Route group | Source CTA | Gradient image (asset-033, `7SOjn3Y2…`) | Strip |
| --- | --- | --- | --- |
| Homepage | 1342px, sticky | 1440 × 2080 at −638 | Yes |
| /work | 1342px, sticky | 1440 × 1811 at −370 | Yes |
| /case-study and case-study details | 1434px, sticky | 1440 × 1683 at −148 | Yes |
| Work details (e.g. alex-carter, pink-parlour) | 1242px, sticky | 1440 × 1335 at −93 | No |

Every project route in the source uses the same gradient artwork. The intentional page-specific differences are only:

- the section height;
- the gradient crop;
- case-study spacing (32px gutter, 90px booking gap, 400px content end, 460px strip, LET'S BEGIN visible on phones);
- the absence of the strip on Work details.

As instructed, these are replaced by the homepage CTA. They are recorded under Deviations below.

### Resume navigation

The source has no global header on /resume. It has a fixed pill at the top centre (container `top: 16px`, `z-index: 10`).

**Tablet and desktop (≥810px).**
- Two link groups with the 32px toggle between them.
- Container padding 2px, inner row padding 0 16px, 16px gaps when open.
- Toggle: closed `rgba(23,23,23,.1)` with `backdrop-filter: blur(10px)`; open `#f4f4f7`; radius 6.
- Icon: a 16px ×, rotated −45° (shown as +) when closed, upright when open, colour `#7c7c7c`.
- Open pill: `#171717`, radius 8.
- Links: Inter Display 600, 14/16.8 from 1200px and 11/13.2 between 810 and 1199px, letter-spacing −.04em, `#f4f4f7`. No hover change.
- Measured at 1440: open pill x 457.3, width 525.5; toggle x 698.5. At 1024: width 454.9.
- The pill grows sideways from 449.5px and fades in. Captures show it settled by about 220ms.
- Selecting a link keeps the navigation open.

**Phone.**
- Closed: a 36px square containing the toggle.
- Open: a 220 × 344 panel, padding 16px 2px. Toggle on top, then the two groups stacked and centred.
- Gaps: 20px between parts, 12px between links.
- Links: Plus Jakarta Sans 600 14/21, −.03em.
- Icon rotated +45° when closed.
- Selecting a link closes the panel.

Anchors: `#intro`, `#about`, `#work`, `#experience`, `#education`, `#skills`, `#stack`, `#contact`, in that order.

### Contact gradient

The FAQ layer is image `PABwGQNQH3Ocfpk9TRhFanxsk`, which is **asset-025**: the same file as the homepage wave, cleared under D078.

| Property | Source value |
| --- | --- |
| Transform | `rotate(180deg)` |
| Opacity, blend, filter | Full opacity, normal blend, no filter |
| Position | Absolute, full width, intrinsic ratio 3952 / 1802 |
| Top offset | −100px below 810, −200px from 810 to 1727, −400px from 1728, so it rises into the light hero |
| Stacking | `z-index: 1`, under the transparent `z-index: 3` hero, with the Ticker painting over its lower edge |
| Scroll | Static (no scroll-linked motion) |

Band heights (350/400/650px) were already correct. No new asset was needed.

### Header

| Routes | Source header |
| --- | --- |
| /, /case-study, case-study details, /playground | Fixed, `z-index: 9`, `mix-blend-mode: difference` |
| /work, Work details, /contact | Scrolls away with the page |
| /resume | No global header |

## Implementation

### 1. Shared CTA

**Component.** `HomeContact` (src/components/home/home-contact.tsx) no longer takes the `gradient` and `showTicker` options. It always renders the approved composition: the asset-033 image, heading, labels, `BookingLink variant="contact"` and `ContactArtworkTicker`. The homepage, `ProjectListing` and `ProjectDetail` all use `<HomeContact />`. Nothing is duplicated.

**Styles.**
- home-contact.css: the gradient geometry (`inset`, 120% / 155% / intrinsic height, `object-fit: cover`) is no longer limited to `.home-page`.
- The CTA clips its own horizontal overflow (`overflow-x: clip`; the art still rises above the section). Without this, the Book a call pair briefly slid 96px past the right edge during a breakpoint change on project details, whose wrapper, unlike the homepage and listing wrappers, does not clip.
- The per-page CTA overrides are removed from project-listing.css and project-detail.css.

**Motion.**
- project-tracks.ts uses the homepage title-entrance widths (phone and ≥1728) on every project route.
- The strip loop runs wherever the strip exists, including Work details now.
- footer-surface.tsx applies the homepage footer release on case studies too, so the footer meets the CTA the same way on every route.

**Assets and coverage.**
- The ticker frames (asset-035 to 043) stay provisional placeholders, because their rights are pending. No new files were added.
- Routes covered:
  - /work and /case-study;
  - Work details: alex-carter, jaruda-aesthetics, lumenvoice, maxsupport, pink-parlour, pruvia-marketing, riceville-autobody-trailer-llc, sevendollarsites, techsourcify, the-builder-brand, twlvone;
  - case-study details: molly, oh-japan, upcountry-manpower-agency.
- Resume, Contact and Playground are unchanged; they have no `HomeContact`.

### 2. Resume navigation (src/components/inner-pages/resume-controls.tsx, src/app/resume/resume.css)

**Markup.**
- A `button` toggle with `aria-expanded` and `aria-controls`, then `<nav aria-label="Resume sections">` holding two lists of four links.
- The toggle comes first in the DOM, so the keyboard order is toggle, Intro … Contact.
- On tablet and desktop a three-column grid with a `subgrid` nav places the lists on either side of the toggle, exactly as in the source.

**Behaviour.**
- The open layout is always applied. Only the backdrop (`clip-path` from the closed 449.5px or 36px shape, plus opacity), the toggle (colour, a −14px phone offset, icon rotation) and link opacity and visibility change.
- As a result, links never move under the pointer, which keeps the 6G guarantee.
- Closed links have `visibility: hidden`, so they are out of the tab order and the accessibility tree.
- On open, links become visible at once; on close they leave the tab order only after the fade. Earlier, a `visibility` transition kept them hidden for the first frame, so an immediate keypress could not focus a link (caught by the 6F anchor test).
- Without JavaScript (`scripting: none`), the links are shown open, so the eight anchors stay reachable. The old `<details>` element gave this for free.
- The closed pill ignores pointer events, except on the toggle.
- Escape closes the panel and returns focus to the toggle. Phones close on selection; tablet and desktop stay open, as in the source.

**Motion.** 0.3s `cubic-bezier(.2,.75,.25,1)`. With reduced motion there are no transitions.

**Other.**
- Hover keeps the link colour, as in the source. The visible focus underline is retained as an accessibility improvement.
- "Let?s Build Something Meaningful Together" now uses the source's U+2019 apostrophe.

### 3. Contact gradient (src/app/contact/page.tsx, src/app/contact/contact.css)

- `.contact-page-graphic` now contains `.contact-page-art`: `next/image` of `/images/home/testimonials-transition.png` (3952 × 1802, the D078 file, SHA-256 `afb4f6ff…8786c3`).
- The layer is turned 180°, `top: -100 / -200 / -400px`, full width, intrinsic ratio, `z-index: 1`, with no pointer events.
- The hero becomes `position: relative; z-index: 3`, as in the source.
- The heading, actions, ticker, footer and bottom blur are unchanged.
- public/images/home/provenance.json and the asset inventory record the new placement.

### 4. Global header (src/components/navigation/site-header.tsx, src/styles/components.css)

- Removed the `scrollsWithPage` logic and the `.site-header[data-scroll-with-page]{position:absolute}` rule.
- The shared header now behaves like the homepage everywhere: fixed, `z-index: 9`, `mix-blend-mode: difference`.
- `.header-location` gets `white-space: nowrap`. In Firefox and WebKit, the span's measured width was a fraction of a pixel narrower than its text (negative letter-spacing), so "Based in PH" wrapped. This was pre-existing on every route, including the homepage.

**Verified:**
- the Philippine clock, GET IN TOUCH and the hamburger menu;
- the menu overlay (z10) opening above inner-page content from a scrolled Work detail, then restoring focus and scroll;
- Resume (the pill sits above the header layer; header items stay clear of it at ≥810px);
- Playground gestures (6F suite);
- anchors and history (6A, 6E, 6F suites);
- keyboard use and reduced motion.

There is still one header instance and one Lenis instance (provider-contract suite).

## Before and after

The gallery is at [evidence/phase-7a1/index.html](evidence/phase-7a1/index.html). It is local and Git-ignored, like the other evidence folders. Each row shows the live original, "before" (an isolated production build of `f566aac`) and "after", in Chromium, for:

- the CTA on /work (1440, 390), alex-carter, molly (1440) and /case-study (768);
- the Resume navigation open (1440, 1024, 390);
- the Contact gradient (1440, 390);
- the header after scrolling (alex-carter 1440, /contact 390, /work 1024).

Measured comparisons:

- **CTA:** section 1342px, gradient 1440 × 2079 at −638. Identical on /, /work, /case-study, alex-carter and molly. The source homepage is 1440 × 2080 at −638.
- **Resume, 1440:** before, the links were cut off and the × was over the row. After, pill 457.3 / 525.5 and toggle 698.5, the same as the source.
- **Contact:** layer boxes at 320, 390, 810, 1024, 1200, 1440 and 1920 match the source to the pixel (1200: 1px lower due to the hero height). Sampled pixel columns at 1440 are identical to the source.

## Files modified

**Source.**
- src/components/home/home-contact.tsx
- src/app/home-contact.css
- src/app/page.tsx
- src/components/projects/project-detail.tsx
- src/components/projects/project-detail.css
- src/components/listing/project-listing.css
- src/components/listing/project-tracks.ts
- src/components/layout/footer-surface.tsx
- src/components/inner-pages/resume-controls.tsx
- src/app/resume/resume.css
- src/app/resume/page.tsx
- src/app/contact/page.tsx
- src/app/contact/contact.css
- src/components/navigation/site-header.tsx
- src/styles/components.css

**Provenance.** public/images/home/provenance.json, which adds a `placements` field for 025 and 033.

**Tests.**
- New: tests/e2e/phase-7a1.spec.ts and tests/helpers/shared-cta.ts (the D080 visual expectation).
- Updated for the intended changes, without loosening their checks: phase-5d-contact-resume, phase-6a-motion, phase-6d-home, phase-6e2-details, phase-6f, phase-6g, and the visual specs phase-5a-listings and phase-5b-details.
- Test synchronization fixes: phase-5c-project-details (back navigation) and phase-6a-motion (wraparound click).

**Documentation.** This report, docs/DECISION-LOG.md (D080), docs/migration/04-ASSET-INVENTORY.md, docs/PROGRESS.md, docs/migration/CLAUDE-CODE-HANDOVER.md and CLAUDE.md (orientation line).

**Not committed.** The before/after gallery in docs/migration/evidence/phase-7a1/ and all original Framer references stay local and Git-ignored.

## D080 visual baseline reconciliation

Before reconciliation, the visual suite had 136 failures. All of them were the `contact` box, `contact height` and `footer` measurements on the 16 project routes, because those specs compared each route with its own page-specific source CTA.

The change:
- tests/helpers/shared-cta.ts derives the approved expectation from the unchanged original audits:
  - the CTA keeps its route's source top edge, since everything above it is unchanged;
  - it takes the homepage source CTA's left edge, width and height at the same viewport width;
  - the footer is placed at the homepage source offset from the CTA top, with the homepage footer size.
- phase-5a-listings and phase-5b-details use that expectation only for the `contact` and `footer` blocks. Every other block is still compared with its own route's source.
- Tolerances are unchanged (±1px for position and size). No assertion was removed, no snapshot was regenerated, and no reference file was touched. The suite still verifies every reference's integrity before comparing.

Result: the 144 affected listing and detail tests pass, and the full visual suite has 225 passed, 27 pre-existing skips and 0 failures.

## Intermittent failure investigation

| Failure | Reproduction | Root cause | Classification | Fix |
| --- | --- | --- | --- | --- |
| Firefox `phase-6a` "both project wraparounds arrive at their hero" | 0/10 in dev and 0/12 in production in isolation. 13 of 24 under load (`--repeat-each=24 --workers=8`, production). Also 2 of 8 on an isolated build of committed `f566aac`, so it predates this batch. | The project links sit in `.detail-related`, which rises from beneath the stationary work stage (scrub 1.2 under Lenis). Playwright's minimal scroll-into-view stops with the link at the viewport's bottom edge, still under the stage (its centre hit-tests to `.detail-media-layer`). The click's actionability retries then race the scrub, and under CPU load the pointer lands on the stage. A visitor who scrolls on reaches a clickable link at about mid-viewport in both Chromium and Firefox. | Test synchronization. Not an app defect. | `clickSettled` clicks only once the link is stationary, inside the viewport, not Lenis-scrolling and topmost at its centre. While it is covered, it scrolls on by mouse wheel as a visitor would. The same load now passes 24 of 24, and 12 of 12 across the three engines in isolation. |
| Chromium `phase-5c` pruvia "Execution context was destroyed" | 1 in a full dev run; passed 5 of 5 on repeat. | A probe showed `page.goBack()` resolving (about 39ms) on a same-document history event from the departing page, before the cross-document traversal committed (about 82ms, load about 136ms). The next `evaluate` then ran in a context being destroyed. No project code changes history during traversal. | Test synchronization (Playwright navigation semantics). | Wait for the expected URL and the `load` event before evaluating. Passes 16 of 16 under load (`--repeat-each=16 --workers=8`). |
| WebKit 6H "LET'S TALK! … at 1920px" | One production run, before the 7A.1 fixes. | Headless WebKit delivered the first sampled frame late, the known 6H timing behaviour. | Browser timing. | No change. It did not recur in the final runs (see Validation). |

No retries were enabled, no assertion was weakened, and no timeout was raised beyond the new helper's own polling window.

## Validation

All runs below are on the final code.

**Static checks.**
- TypeScript (`npm.cmd run typecheck`): pass.
- ESLint (`npm.cmd run lint`, zero warnings): pass.

**Production build.** Built in the isolated copy (scratchpad `6h/qa-build`), not at the root: pass, 23 static pages, BUILD_ID `CRVkAqStqC46s-4ul1KYh`. The retained Phase 5 root `.next` is untouched.

**Final production Playwright** (`PW_SERVER_MODE=production`, port 3102), after D080 and the synchronization fixes. Specs: 7A.1, 5c, 5d, 5f route matrix, 6a, 6d, 6e1, 6e2, 6f, 6g, 6h and the provider contract, in Chromium, Firefox and WebKit.

| Result | Count |
| --- | --- |
| Passed | 310 |
| Failed | 0 |
| Skipped (development-only fixtures) | 20 |

**Final development Playwright** (the preview on 3000). Specs: 7A.1, 5c, 5d, 6a, 6d, 6e2, 6f, 6g and the provider contract, in all three engines. This includes the GSAP fixture and menu-timeline cleanup and the Lenis provider lifecycle probes.

| Result | Count |
| --- | --- |
| Passed | 208 |
| Failed | 0 |
| Skipped | 2 |

**Earlier runs (pre-approval, 2026-12-18).**
- Production: Chromium 88/0/5, Firefox 87/0/6, WebKit 87/0/6.
- Development: full Chromium suite 150/1/1. The failure was the 5c pruvia race, since fixed (see the investigation above).

**New spec** `tests/e2e/phase-7a1.spec.ts`, 14 tests, passing in all three engines:

- the CTA composition and geometry equal the homepage on all 16 routes;
- the CTA geometry and absence of overflow at all nine widths (1920, 1440, 1280, 1024, 768, 430, 390, 375, 320) on a listing, a case study and a Work detail;
- the Work-detail strip loop, booking hover and keyboard focus;
- the phone CTA title entrance;
- the Resume source geometry (1440, 1024, 390);
- no overlap between Resume links, the toggle and the header at all nine widths;
- Resume selection behaviour and the 8 anchors;
- reduced motion;
- immediate link focus on open;
- no-JavaScript access;
- the Contact gradient geometry at nine widths, its layering and pointer events;
- the header at the top, middle and end of all 20 routes (1440 and 390);
- menu layering from a scrolled inner page.

**Visual suite** (`npm.cmd run test:visual`, Chromium, immutable references):
- before D080: 89 passed, 27 skipped, 136 failed, all on the contact and footer measurements of the 16 project routes;
- after the D080 reconciliation: 225 passed, 27 skipped, 0 failed (run against the running preview, because Next 16 allows only one development server per project folder).
- The 27 skips are pre-existing: reference comparison is disabled, and the component page is development-only.

**Resolved during validation:**
- the 96px transient booking overflow on project details;
- a first-frame `visibility` race on Resume links, which made 6F fail intermittently in Chromium;
- the Firefox and WebKit "Based in PH" wrap.

## Deviations from the original (owner-instructed unless noted)

1. **Homepage CTA on all project routes.** The source sizes the CTA and crops the gradient per page group, and has no strip on Work details. All 16 routes now use the homepage geometry, the strip and the homepage title entrance.
2. **Footer release on case studies.** The footer now slides off the strip, as on the homepage, where the source keeps it static.
3. **Header.** The source scrolls the header away on /work, Work details and /contact, and has none on /resume. Here it is fixed on all 20 routes.
   - On /resume (header present since Phase 5) the centre identity stays hidden, so the pill and the header never overlap at ≥810px.
   - On phones the open panel is centred and drawn above the header. At 390px it clears the left identity "Kate Pearzel"; at 375px and 320px it covers the identity's end while open.
4. **Resume link focus.** Focus keeps a visible underline; the source has no focus style. This is an accessibility improvement approved in principle.
5. **Resume timing.** The open and close motion is a sampled 0.3s curve, not Framer's spring.

## Known limitations and test environment notes

- **Firefox wraparound flake.** Resolved as a test synchronization issue (see the investigation). The underlying reveal, where project links are covered by the stage until scrolled toward mid-viewport, is the approved Phase 6 behaviour and is unchanged.
- **WebKit Book a call sampling.** One pre-fix production WebKit run failed the 6H "LET'S TALK! … at 1920px" frame-sampling check (headless timing, documented in 6H). It did not recur in the final production or development runs. If it recurs, it should be handled in Phase 9 browser-timing work, not by retries.
- **Firefox sub-pixel scroll.** Firefox ends a scroll a fraction of a pixel short of a fractional maximum. Where the footer release ends at that clamped maximum (the case studies), up to 0.06px remains. `phase-6d-home` now accepts ≤0.1px instead of exactly 0. The same rounding was accepted in 6H for the blur.
- **Self-inflicted trace errors.** Two WebKit trace-file errors in the first run were caused by a parallel run clearing `test-results`. Both passed on rerun.

## Outstanding asset dependencies (unchanged)

- Ticker thumbnails asset-035 to 043: rights pending, placeholders.
- The Contact preview composite asset-209: reserved.
- Book a call portrait and other cleared assets: already integrated.
- All 15 original videos, client media and General Sans: per the existing gates.
- No new asset was introduced. Asset-025 and asset-033 are reused files cleared under D078.

## Approval gates

- Phase 7A.1 is approved (D080) and checkpointed.
- The rest of Phase 7A (intermediate widths, landscape, zoom, overflow and sticky boundaries, per the Phase 6 closure) has not started.
- Phase 7B (real iOS and Android) and 7C need separate instructions.
- The external backup of the local references is planned but not created; its destination needs owner approval.
- Video recovery, unapproved assets, hosting, deployment and DNS remain gated.
