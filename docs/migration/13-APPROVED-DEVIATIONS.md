# Approved Source-Defect and Accessibility Deviations

> Final approval - 2026-12-10: These fixes are approved for later implementation. Endpoint destinations remain unverified and deferred until before affected navigation/inner-page implementation; they do not block Phase 2.

Owner approval dated 2026-12-10 is **in principle for later implementation**, not a Phase 1 implementation authorization. These deviations correct unintended defects while preserving design. No source or production component was changed.

## Upcountry mobile overflow

Affected route: /case-study/upcountry-manpower-agency. The nested hero Core Info → Content element (.framer-1ehgxp6) has a mobile width:200% rule, flex shrink 0 and visible overflow. At 390px, its 366px parent creates a 732px child starting at x=12, yielding 744px document width. [Computed styles and matched CSS](evidence/upcountry-root-cause.json) verify the root cause; selector names are evidence, not proposed component names.

| Viewport | Document width | Original screenshot |
| --- | --- | --- |
| 768 | 1500 | [Source](screenshots/case-study--upcountry-manpower-agency/768x900/revealed-full-page.png) |
| 430 | 824 | [Source](screenshots/case-study--upcountry-manpower-agency/430x900/revealed-full-page.png) |
| 390 | 744 | [Source](screenshots/case-study--upcountry-manpower-agency/390x900/revealed-full-page.png) |
| 375 | 714 | [Source](screenshots/case-study--upcountry-manpower-agency/375x900/revealed-full-page.png) |
| 320 | 604 | [Source](screenshots/case-study--upcountry-manpower-agency/320x900/revealed-full-page.png) |

Proposed fix: constrain facts content to available width, use min-width:0 and appropriate wrapping/flex sizing, preserve gutters and intended typography. Do not globally clip overflow or remove content. Expected visual impact: elimination of unintended wide document/panning; legitimate wraps fit the original mobile composition. Implement with case-study templates in Phase 5, supported by Phase 3 layout primitives, and verify all five affected widths plus 809/810 boundaries in Phase 7.

## Maxsupport heading at 320px

The owner approved the two-line Maxsupport title at 320px under D062. The source clips the last letters of the original one-line title. The rebuild preserves the full text at its original font size and the extra line moves subsequent content down 48 CSS px in normal flow. Visual checks inspect the exact added line and retain the 1 CSS px tolerance on the remaining layout. [Phase 5C.2 evidence](PHASE-5C2-REPORT.md#nine-width-visual-comparison)

## LumenVoice and Techsourcify heading reflow

Under D063 the owner approved the complete 48px-font headings at 320px for LumenVoice and at 390px, 375px and 320px for Techsourcify. Each wraps into a second 48px line and shifts subsequent content through normal flow. Upcountry and Maxsupport retain their approved corrections. [Phase 5C.3 visual evidence](PHASE-5C3-REPORT.md#nine-width-comparison)

## Broken project navigation

| Containing page | Element | Current destination | Failure | Intended/proposed destination |
| --- | --- | --- | --- | --- |
| /work/lumenvoice | Previous | https://katepearzel.framer.website/work/:yIyi0lGqy#hero | HTTP 404 | Unverified; owner confirmation required |
| /work/techsourcify | Next | https://katepearzel.framer.website/work/:yIyi0lGqy#hero | HTTP 404 | Unverified; owner confirmation required |

The verified chain starts at LumenVoice and ends at Techsourcify. Other interior previous/next links agree with that ordering. This does not prove wrap-around was intended. Do not silently send LumenVoice Previous to Techsourcify or Techsourcify Next to LumenVoice. Owner must choose an endpoint policy/destination; until then the route data stays unresolved. D063 subsequently approved both proposed wraparound destinations. Phase 5D activates LumenVoice Previous to `/work/techsourcify#hero` and Techsourcify Next to `/work/lumenvoice#hero`. These are owner-approved functional corrections. [Phase 5D verification](PHASE-5D-REPORT.md)

## Accessibility scope

Approved without separate visual redesign: semantic headings/landmarks, named buttons/links, keyboard activation, focus containment/return, Escape behavior, visible focus, meaningful alternatives, decorative-clone hiding, reduced motion and native touch. Preserve appearance wherever possible. Menu and resume hit-area fixes are implementation tasks, not completed work.

Separately present material visual changes: confirmed contrast palette corrections, permanent visible media controls/alternate gallery controls, large focus styling changes, changed typography/layout or removal of platform branding. General accessibility approval is not blanket redesign approval. Phase 3 establishes accessible primitives; Phases 4–7 integrate/test; Phases 8–9 verify final behavior.
