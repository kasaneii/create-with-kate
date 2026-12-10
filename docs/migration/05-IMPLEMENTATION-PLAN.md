# Implementation Plan and Acceptance Proposal

> Owner final approval - 2026-12-10: Phase 1 audit approved and closed; documentation checkpoint/push authorized. Video delivery is explicitly resequenced for initialization and non-video work. Mandatory originals, rights, endpoint confirmation and exact motion remain later dependent gates. Phase 2 awaits a separate start instruction. See [closure decisions](PHASE-1-CLOSURE.md).

Status: proposed architecture and tolerances for owner review. Confirmed stack: Next.js App Router, strict TypeScript, Tailwind CSS/custom CSS, GSAP, ScrollTrigger, Lenis, Playwright and Vercel. No application or dependency was initialized during Phase 1.

## Routes, content and rendering

Preserve the 20 valid paths. Use static route pages for home, playground, resume, contact and both listings. Use typed data and static parameters for /work/[slug] (11 entries) and /case-study/[slug] (3 entries). Unknown slugs should return an intentional 404. Repair malformed previous/next links under the approved principle after the owner confirms the unverified endpoint destinations.

Prefer server-rendered/static content with narrow client boundaries for menu, clock, cursor, gallery and animation. Typed local content is sufficient for the observed public behavior; no CMS/backend/form endpoint requirement was established. Future editing requirements may justify a CMS separately.

Proposed data types: Project (slug, title, year, roles, niche, externalLink, overview, tool/problem/solution/impact, media, relatedSlugs, ordering), CaseStudy (core facts, overview/challenges/finalThoughts blocks, media, relatedSlugs), AssetRef (source ID, production path, dimensions, alt/caption, poster, video original), ResumeSection, Service, Testimonial and SiteNavigation. Preserve source copy, including any awkward wording, until changes are approved.

## Proposed directory/component hierarchy

| Area | Purpose |
| --- | --- |
| app/layout.tsx | Root document, fonts, metadata defaults, minimal provider boundary |
| app/page.tsx | Homepage composition of ten audited content regions |
| app/work and app/case-study | Listings and statically generated detail routes |
| app/playground, app/resume, app/contact | Distinct page compositions |
| components/layout | Header, menu, footer, containers |
| components/content | Cards, facts, media galleries, CTA, tags, social/booking controls |
| components/home | Unique hero, intro, showreel, history, services, stack, testimonials |
| components/providers | One scrolling/motion coordinator |
| content | Typed page/project/case-study/site data |
| lib | Focused asset, route and motion utilities |
| public | Approved independent media/font assets |
| tests | Playwright route, behavior, accessibility and screenshot scenarios |

These paths are a plan only. Reuse the 18 verified patterns where behavior matches; retain the resume/playground differences. Avoid client-rendering all page content just to animate it.

## Assets, fonts and design

Self-host approved media and licensed fonts. Match face/weight/style and metrics; do not synthesize weights without evidence. Use image dimensions to reserve space and preserve crop/object-position. Original assets remain untouched references; production optimization requires visual comparison. Resolve original/export mapping for all 28 Mux references before dependent media implementation; the original 15 requirement remains, with 13 additional references identified. The technology foreignObject snapshot is reference-only and should become semantic typography.

Use measured source breakpoints 810/1728 and nested 1200, with component-specific spacing/type values. Preserve image gradients. Derive fluid typography formulas from multiple samples instead of hardcoding one wide screenshot's computed size.

## Motion and scrolling

See [animation audit](03-ANIMATION-AUDIT.md) for one-provider/one-ticker Lenis architecture, cleanup, reduced motion, native mobile touch, anchors, history/restoration, overlays, nested/horizontal gestures, sticky and resize behavior. GSAP and ScrollTrigger are confirmed. Recommend @gsap/react or equivalent scoped lifecycle integration; its installation/version remains a Phase 2 decision. SplitText is unapproved unless later calibration proves it useful. No additional smooth-scrolling library.

Build static geometry first, then isolated motion families. Calibrate uncertain loader/hero/technology sequences against source recordings and sampled states before declaring parity. Do not translate every sticky element into a GSAP pin.

## SEO and accessibility proposals

Generate route-specific metadata, sitemap and robots from typed content. Preserve existing source titles/descriptions initially; propose unique work-detail titles and production canonicals on katepearzel.com. Keep preview indexability controlled when deployment is authorized. Preserve social image associations, favicon and public download paths. No structured data was observed; do not invent claims or credentials in JSON-LD.

The owner approved bug-repair principles and non-disruptive accessibility in the functionality audit; later implementation covers: Upcountry facts-layout overflow correction, valid project sequence links, menu semantics/focus/Escape, resume overlap correction, appropriate heading hierarchy, label/alt-text improvements, reduced motion, and contrast fixes where confirmed. Lenis accessibility requirements are already explicitly approved; their inclusion does not authorize unrelated redesign.

## Testing architecture

Use the same browser build, DPR, locale, timezone, fonts and viewports as references for Chromium comparisons. Add WebKit and Firefox behavior coverage in Phase 7/9; real iOS/Android and device chrome remain necessary for final touch confidence. Test all 20 routes plus unknown-slug 404, direct visits, menu and card links, back/forward, fragments, downloads, external hrefs without sending communications, overlay focus, rapid/reverse scrolling and reduced motion.

Separate static visual comparison from motion tests. Freeze/mock the clock, seek/pause videos to matching frames/posters, position tickers and playground deterministically, and remove cursor variability in test-only controls. Masks must be documented and narrow; never mask an entire section to conceal a regression. Do not permanently alter the source.

## Proposed visual and behavioral acceptance criteria

These are review thresholds, not measured parity results.

| Dimension | Proposed acceptance |
| --- | --- |
| Content/assets | Every route, section, word, ordering and approved asset association accounted for; no placeholders or omitted content |
| Layout geometry | Key container edges and gaps within 2 CSS px; large fluid/transformed regions within 0.5% with local visual review |
| Typography | Exact approved font files, weight/style and line wrapping; computed size/line-height/tracking within 0.5 CSS px where stable |
| Color/style | Exact solid color, border/radius and measured CSS values; gradients/crops match source artwork |
| Spacing/media | Reference padding/gap/crop/object-position preserved; intrinsic aspect ratios and reserved geometry correct |
| Breakpoints | Correct behavior at nine widths and 809/810, 1199/1200, 1727/1728; no unintended document overflow or missing content |
| Pixel comparison | Initial diagnostic: at most 0.5% differing pixels at per-pixel threshold 0.1 in controlled static regions; inspect heatmaps and every concentrated mismatch |
| Motion timing | For reliably measured effects, duration within 10% or 50ms, whichever is larger; event sequence and states must match; unknown source timing cannot be declared passed |
| Scroll behavior | No duplicate RAF/Lenis instance, input delay regression, stuck overlay lock, anchor/history conflict or sticky jump; preserve native touch and keyboard behavior |
| Accessibility | Approved fixes verified with keyboard/screen-reader checks; no hidden essential content under reduced motion; contrast assessed on final composited states |
| Interactions | Every route/anchor/menu/project/gallery/control scenario passes; touch alternatives available for hover-only meaning |

Pixel percentage is only one diagnostic. Font antialiasing and rasterization differences require local review rather than a blanket waiver. Compare component bounds, text wrapping, asset identity and states as well as pixels. Every intentional deviation needs a recorded owner decision.

## Roadmap and estimate revision

Preserve phases 0–11. The source has eight page-template families, 20 routes, 18 shared patterns and 16 motion families with remaining timing uncertainty. The initial 14–21-day estimate is superseded by a proposed **20–31 working-day total**, excluding approval waits, original-video delivery, rights clearance and deployment access. See [ROADMAP](../ROADMAP.md) for phase allowances. This is a planning estimate, not an elapsed-time claim or permission to start Phase 2.

Audit and storage decisions are approved. Video delivery is explicitly resequenced; asset rights and endpoint decisions are gates for their dependent use. Phase 2 can only start on a separate explicit owner instruction.

## Owner-approved refinements
Upcountry overflow and broken navigation repair are approved in principle; endpoint destinations are unverified. Non-disruptive accessibility is approved. Implement only in later authorized phases. Exact calibration may occur in Phase 6. See [approved deviations](13-APPROVED-DEVIATIONS.md). Rights can be isolated from initialization; original-video delivery has been explicitly resequenced to dependent completion and deployment. No substitutions are allowed.
