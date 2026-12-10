# Website Structure Audit

> Owner final approval - 2026-12-10: Phase 1 audit approved and closed; documentation checkpoint/push authorized. Video delivery is explicitly resequenced for initialization and non-video work. Mandatory originals, rights, endpoint confirmation and exact motion remain later dependent gates. Phase 2 awaits a separate start instruction. See [closure decisions](PHASE-1-CLOSURE.md).

Audit date: 2026-12-09 (Asia/Manila). Source: https://katepearzel.framer.website/. Evidence collected; owner final approval recorded 2026-12-10. **Verified** means observed in the browser; **Inferred** means an interpretation; **Unverified** means not established; **Inaccessible** means unavailable for retrieval; **Not applicable** means absent from inspected behavior.

## Scope and evidence precedence

The sitemap and both public search indexes identify 20 content routes. One additional malformed project link returns HTTP 404: 21 discovered URLs. A deliberately nonexistent route also returned 404 but is not counted as a discovered page. No private/editor routes were accessed. The repeated work and case-study detail structures suggest CMS templates; the underlying editor schema is inferred.

[Detailed route inventory](route-inventory.md) lists every route and ordered logical sections. [route-manifest.json](route-manifest.json) records page purpose, titles, descriptions, canonicals, headings, shared and unique patterns, internal/external links, assets, interaction targets and raw evidence. Full text and computed rendered nodes are preserved under evidence/pages-wide/.

Early evidence/pages/ snapshots sometimes preceded client rendering. Settled evidence/pages-wide/, evidence/pages-settled/ and viewport records take precedence. Longer waits resolved apparent empty pages at 1440px; a persistent blank breakpoint defect was **not** established. The owner instructed that genuine responsive defects should receive proposed fixes for approval, not be reproduced automatically.

## Inventory and counting

- 1 home, 1 playground, 1 resume, 1 contact.
- 1 work listing and 11 work detail pages.
- 1 case-study listing and 3 case-study detail pages.
- 1 discovered malformed URL: /work/:yIyi0lGqy (404).
- 129 logical content-region instances across the 20 valid pages, including each repeated footer/CTA and excluding global header/menu and individual cards. This is a defined audit grouping, not a count of semantic section tags.
- 18 reusable visual/behavioral patterns, documented in [component-inventory.md](component-inventory.md). Component boundaries are proposals, not a required React-file count.

## Homepage section order

1. Hero: large brand typography, statement and gradient artwork.
2. Introduction: experience figure, biography and service pills.
3. Showreel: video and scroll-dependent composition.
4. Work history: five experience entries.
5. Recent works: Sevendollarsites, Alex Carter, The Builder Brand, LumenVoice.
6. Services: Brand Strategy, Digital Design, Development.
7. Technology stack: icon collection and letter composition.
8. Testimonials: six client quotes and sticky heading.
9. Contact CTA: heading, tags, booking avatars.
10. Footer: brand, navigation/social destinations and back-to-top.

The global header, clock, menu overlay and cursor are separate. Repeated ticker labels and animation clones do not create additional content sections.

## Inner-page structures

Work details share project title/year/roles/niche/link, overview and tool/problem/solution/impact facts, image/video gallery, previous/next controls, two related projects, CTA and footer. Preserve each project's content and crops rather than treating screenshots as interchangeable.

Case studies share hero/core facts, overview, challenges, media, final thoughts, related studies and shared CTA/footer. The listing links UMA, Molly and Oh! Japan.

Resume has a distinct profile/navigation layout and eight anchors: intro, about, work, experience, education, skills, stack, contact. It has a public CV PDF link. Playground is a viewport-height pannable image field with repeated image instances, not an empty page. Contact has action links and decorative content; a node named FAQ contains no verified FAQ interaction. No form submission is present in the audited page snapshots.

## URLs and defects

Sitemap, canonical and Open Graph URLs use https://special-purpose-162660.framer.app rather than the inspected framer.website host. The alias root responds successfully. Proposed production metadata should use katepearzel.com after approval.

The literal /work/:yIyi0lGqy returns 404. Affected project links are preserved per route in the manifest. Use explicit ordered previous/next data after owner confirmation of unresolved endpoints; do not guess a destination from the placeholder. External hrefs were inventoried but external service availability and account configuration were not comprehensively verified. No calls, emails, bookings or submissions were triggered.

Public search-index inspection found no additional routes beyond the 20 sitemap entries. Hidden/private pages cannot be certified absent. Evidence: [discovery](evidence/discovery.json), [settled rechecks](evidence/supplemental.json), [search indexes](evidence/final-observations.json).

## Confirmed responsive overflow - repair approved

The complete matrix identifies an Upcountry case-study defect outside the three-template boundary sample. At viewport widths 768/430/390/375/320, the document/full-page image widths are respectively 1500/824/744/714/604px. Computed core-facts Content nodes exceed available width. Above-fold captures retain the requested viewport; full-page captures preserve the overflow, so their bitmap widths legitimately differ.

See [overflow evidence](evidence/responsive-overflow.json). Propose constraining the facts layout with correct flex/grid minimum widths and wrapping while retaining content and design. Do not hide overflow globally. The repair principle is approved for a later development phase; no source or implementation was changed.
