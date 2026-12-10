# Functionality, SEO, Accessibility and Performance Audit

> Owner final approval - 2026-12-10: Phase 1 audit approved and closed; documentation checkpoint/push authorized. Video delivery is explicitly resequenced for initialization and non-video work. Mandatory originals, rights, endpoint confirmation and exact motion remain later dependent gates. Phase 2 awaits a separate start instruction. See [closure decisions](PHASE-1-CLOSURE.md).

Evidence: [route manifest](route-manifest.json), [interaction samples](evidence/interactions.json), [settled checks](evidence/supplemental.json), [focused checks](evidence/focused-interactions.json), [final observations](evidence/final-observations.json).

## Navigation and dynamic functionality

| Behavior | Observed result | Independent implementation proposal |
| --- | --- | --- |
| Direct routes | 20 content URLs HTTP 200; malformed project placeholder HTTP 404 | Static routes/data, intentional unknown-route 404 |
| Main menu | Home, Work, Playground, Case Studies, My Resume, Contact; open/close states captured; Work link navigates | Semantic trigger/overlay with focus handling |
| Project cards | Work to LumenVoice#hero navigates | Next links preserving slug/hash |
| Browser history | Back/forward returns routes; sampled y=0 | Explicit restoration policy; source prior-position restoration not established |
| Resume anchors | Eight targets exist; Experience keyboard activation reaches hash/y=1593; pointer intercepted by Nav layer in one test | Fix stacking/hit area after approval; single anchor scroll owner |
| CV | Public PDF download available and preserved | Local approved PDF with accessible download label |
| Playground | Wheel/drag changes image field, document scroll remains zero | Dedicated gesture owner isolated from Lenis |
| Clock | PH time label changes; sampled value matches emulated Manila timezone | Explicit Asia/Manila formatting, avoid hydration mismatch |
| Tickers/cards | Repeated roles and media hover states | Accessible nonduplicated copy, scoped loops |
| Contact | Booking, Contra, LinkedIn, phone and email links; no forms observed | Preserve approved hrefs; no backend inferred |
| Showreel/media | Direct MP4 plus Mux player/stream resources | Independent media after originals/rights approval |

External links were inspected as hrefs; no messages, calls or bookings were initiated. Source email destinations differ between the header and contact page; booking destinations also differ between main CTA and resume. Preserve recorded values until the owner approves consolidation. Some “Visit Live Site” labels lead to Figma prototypes. The route manifest preserves exact destinations. Third-party account behavior remains unverified.

## Metadata and SEO

Each route's title, description, canonical, Open Graph/Twitter values, social image and heading inventory is recorded. Work-detail pages use a generic designer/developer title in settled snapshots, while listings/resume/contact/case studies have tailored metadata. Canonical/OG URLs and sitemap reference special-purpose-162660.framer.app. Propose the production katepearzel.com host and unique work-detail metadata for approval.

Robots/sitemap responses are retained in discovery evidence. Favicon/social assets were preserved. No JSON-LD entries were observed in the settled page snapshots; structured data is not a source-parity requirement. Homepage has multiple H1 elements and repeated letter/animation content; resume/contact snapshots have no semantic headings despite visual titles. Preserve appearance while proposing semantic corrections.

## Accessibility observations and proposed fixes

- Menu triggers are source div-based controls with no button semantics in the tested DOM. No aria-modal/dialog was found, and Escape did not close the overlay. Propose keyboard-operable trigger, accessible name, expanded state, focus containment, background inertness and focus return.
- The resume anchor pointer was intercepted by its navigation layer. Propose a verified hit-area/z-index correction without changing visual layout.
- Heading hierarchy and duplicated animated text need semantic cleanup. Keep decorative clones hidden from assistive technology while retaining one meaningful text alternative.
- Image alternatives and icon/link names need content-specific review. Contact's sampled heuristic found zero unnamed links, but this is not a whole-site accessible-name audit.
- Computed contrast samples include #E33C12 text against the light surface at about 3.89:1 for a 16px bold CTA layer. It is a candidate issue; visibility, blending, opacity and actual hover compositing must be checked before declaring failure. Large gradient/blended regions were not fully contrast-certified.
- Reduced-motion mode still smoothed source wheel input. The new implementation must respect the already approved reduced-motion requirement and keep content accessible.
- Touch emulation exercised scrolling and menu states. Real device, assistive technology, browser zoom, target sizes and every drag alternative remain future QA.

No automated WCAG certification or full screen-reader audit is claimed. These findings are separate from source visual specifications; proposed corrections await approval where they exceed already approved requirements.

## Performance baseline

Fresh Chromium context, 1440×1000, DPR 1, no CPU/network throttling, 10-second no-input observation. Other capture work may contend. This is a local lab sample, not real-user Core Web Vitals or a Lighthouse score.

| Metric | Observed sample |
| --- | --- |
| TTFB / responseStart | ~130ms |
| DOMContentLoaded end | ~332ms |
| Load event end | ~2051ms |
| Latest observed LCP candidate | 280ms |
| CLS during observation window | 0.01514 |
| Long tasks | 4; durations 120, 71, 58, 50ms |
| Resource Timing entries | 95 (plus navigation) |
| Reported resource transfer sizes | 2,893,953 bytes plus 52,042 navigation bytes |

The baseline Resource Timing observer covers the top document; iframe player requests are not comprehensively counted. Cross-origin/cache entries may report zero transfer size, so that sum is a lower-bound observation, not total network payload. LCP is the latest candidate visible to this observer within its window, not a field percentile. An earlier scroll/capture run reported CLS ~0.7095; its differing workload/state makes it unsuitable as a direct load-only comparison. Both raw results are preserved.

A direct source video is 50.13 MB; some original PNGs are several MB. Framer runtime, Mux playback and fonts contribute requests. Lighthouse was not installed/run, field data was not obtained, and INP was not measured. Future comparisons must use equivalent conditions and separate loading from scrolling. Proposed release targets should be established against the implemented app; do not infer performance success from this single sample.

## Third-party dependency disposition

| Dependency | Classification | Proposed treatment |
| --- | --- | --- |
| Framer renderer/runtime | Unnecessary in replacement | Reimplement verified behavior; do not copy runtime |
| Framer-hosted required images/fonts/PDF/video | Replaceable | Independent approved local assets |
| Mux playback/player | Requires owner approval | Obtain originals; choose independent delivery; do not assume account access |
| Cal.com booking destinations | Required source functionality, owner verification | Preserve approved outbound booking links |
| Contra/LinkedIn/GitHub/social/Figma links | Required source destinations, owner verification | Preserve actual hrefs pending correction decisions |
| Framer analytics / Mux telemetry requests | Optional / owner approval | No automatic analytics migration |
| External font providers | Replaceable, rights-dependent | Licensed self-hosting |
| Framer platform badge | Owner approval | Propose removal with runtime migration; do not silently change reference |
| Lenis | Confirmed target dependency | Global integration per owner decision |
| GSAP + ScrollTrigger | Confirmed target dependencies | Scoped animation mapping |

## Approved principles and remaining owner decisions

Approved principles: project-navigation repair and non-disruptive menu semantics/Escape/focus, anchor hit-area and heading/clone/alt improvements. Still requiring decisions: exact endpoint destinations; material contrast/visual changes; canonical host/work-detail metadata; email/calendar consistency; platform badge/telemetry disposition. No source changes were made. Apparent blank responsive pages are **not** included as a confirmed defect because settled rechecks displayed content.

## Confirmed responsive overflow - repair approved

The complete matrix identifies an Upcountry case-study defect outside the three-template boundary sample. At viewport widths 768/430/390/375/320, the document/full-page image widths are respectively 1500/824/744/714/604px. Computed core-facts Content nodes exceed available width. Above-fold captures retain the requested viewport; full-page captures preserve the overflow, so their bitmap widths legitimately differ.

See [overflow evidence](evidence/responsive-overflow.json). Propose constraining the facts layout with correct flex/grid minimum widths and wrapping while retaining content and design. Do not hide overflow globally. The repair principle is approved for a later development phase; no source or implementation was changed.
