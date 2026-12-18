# Technical Blueprint

Status (reconciled 2026-12-18): Phases 0–6 are approved and committed (Phase 6 at `5c755d2`). All 20 routes and the motion system are implemented. Phase 7 has not been authorized. Media, rights, hosting and deployment gates remain open. See ARCHITECTURE.md for the actual implementation boundaries and docs/migration/CLAUDE-CODE-HANDOVER.md for the current audit.
Planning date: 2026-12-09 (Asia/Manila).

## Objectives and migration strategy
Reproduce https://katepearzel.framer.website/ with 1:1 visual and functional parity, independently hosted assets, and no Framer runtime dependency. Preserve content, responsive behavior, typography, media, motion, and interactions. Do not invent missing details.
Audit first, establish measurable reference evidence, initialize the approved stack, implement progressively, compare against the source, and deploy only after approved QA. The legacy repository has been cleared under explicit authorization; its code is not the source of truth.

## Proposed application architecture
Next.js App Router with strict TypeScript. Prefer static generation for stable portfolio content and server components for noninteractive rendering. Use narrow client boundaries for GSAP and verified interactive controls. Decide dynamic rendering, server endpoints, and caching only if source behavior requires them.
Provisional structure after Phase 2: app/ for routes and layouts; components/ for shared UI and sections; lib/ for focused utilities; content/ for typed content if justified; public/ for independent assets; tests/ for Playwright; docs/ for specifications and evidence. Exact names and placement require audit validation and do not imply these directories exist yet.

## Proposed component and content architecture
Create layout primitives and global components from measured recurring source patterns. Compose page-specific sections without forcing unrelated designs into one abstraction.
Prefer typed local content for a portfolio unless the audit reveals a meaningful editing or CMS requirement. The audit found 20 valid pages across eight template families and no form/backend requirement; typed local content is the current proposal. Preserve text, links, ordering, and media associations.

## Proposed asset management
Audit and map every used image, video, icon, font, variant, and source URL. Record provenance and usage rights, local filenames, dimensions, responsive variants, and where each asset appears.
Store required production assets independently of Framer. Use font and media optimizations only when they preserve verified appearance and behavior. Preserve reference screenshots in documentation; do not ignore them by default. Missing/uncleared assets block dependent production use, not necessarily isolated application initialization. Do not substitute artwork.

## Proposed animation architecture
GSAP is the confirmed primary motion library. Scope motion to owning components and use reliable lifecycle cleanup, preferably @gsap/react where applicable. Separate static rendering from browser animation setup.
GSAP ScrollTrigger and Lenis are confirmed. Use ScrollTrigger for verified scroll-based motion; evaluate SplitText only for verified text effects. Lenis global smooth scrolling is an explicitly approved enhancement even if the source is native-scrolling. Preserve trigger thresholds, direction, easing, timing, stagger, repeat, scroll relationships, hover/touch behavior, and responsive variants. Provide reduced-motion alternatives and test navigation/resizing cleanup.
Do not assume which effects exist or assign unmeasured values.

## Proposed routing and SEO
Preserve the 20 routes in migration/route-manifest.json: eight top-level/template families, 11 work details and three case-study details. Repair the malformed project links after the owner confirms their destinations; the repair principle is approved. Keep source paths where feasible. Record justified URL changes and redirects for later approval.
Preserve and validate titles, descriptions, canonical URLs, social previews, robots behavior, sitemap needs, structured data where warranted, favicon, and semantic headings. Production canonical domain is katepearzel.com; preview environments should not compete with production indexing. Final SEO values and redirect mappings remain unverified.

## Responsive development and accessibility
Record source layouts at desktop, tablet, mobile, and intermediate widths, including transitions between layouts. Breakpoints are measured decisions, not assumed device defaults.
Use semantic elements, keyboard access, visible focus, accessible labels, suitable text alternatives, and reduced-motion support. Test focus order, touch targets, zoom, and media controls where present. Request a decision when exact parity conflicts with accessibility rather than silently changing the design.

## Testing strategy
Phase 0 checks repository identity, history, authentication, cleanup scope, documentation, and ignore rules; there is no application to build or test.
Later phases add strict type checking, linting, production builds, and behavior-focused tests when justified. Use Playwright to verify navigation, interactions, responsive layouts, browser errors, media, and forms if present.
Capture reference and implementation screenshots with controlled browser version, viewport, device scale, fonts, content, and animation state. Proposed comparison tolerances and dynamic controls are in migration/05-IMPLEMENTATION-PLAN.md; no implementation parity is claimed. Include keyboard, touch, reduced-motion, and relevant browser coverage. Log unresolved differences rather than declaring unverified parity.

## Deployment strategy
Vercel is the target, subject to plan eligibility and verified configuration. Confirm production build settings and any environment requirements after initialization.
After approved QA, establish preview/production handling, review redirects and indexability, and obtain deployment and DNS authorization. Document existing DNS, cutover steps, rollback, certificate validation, and monitoring before changing the domain. Keep Framer available until approved post-launch verification is complete. No hosting or DNS changes are authorized in Phase 0.

## Completion criteria
- Every audited route, content element, asset, layout, and interaction is represented and verified.
- Approved visual and functional comparison criteria pass across the agreed viewport/browser matrix.
- Required assets are hosted independently; no Framer runtime or required Framer asset-host dependency remains.
- Accessibility, reduced motion, SEO, and performance checks meet the agreed criteria, with any exceptions explicitly approved.
- Production build and meaningful functional checks pass; no unresolved release blockers remain.
- Deployment, domain, HTTPS, redirects, indexing behavior, and rollback are verified after authorization.
- Documentation and handover are current; the owner approves final QA, launch, and closure.

## Remaining implementation decisions
The approved audit identifies 20 valid pages, 18 reusable patterns, 16 motion families and source boundaries at 810/1728 with nested 1200. Static routes/content and shared templates are supported by the audit. Detailed acceptance tolerances, package versions, exact motion calibration, required video delivery/mapping, rights, endpoint/SEO decisions and hosting eligibility remain for dependent work. Storage separation and video sequencing are approved. The revised estimate remains 20-31 working days total, with 17.5-27.5 remaining; it is not a delivery guarantee.

## Owner-approved smooth scrolling requirement
Lenis is the sole global smooth scrolling library; GSAP ScrollTrigger is confirmed. This intentionally enhances the source regardless of its original scrolling engine. No Lenis installation or implementation is allowed in Phase 1.
Plan one reusable App Router provider, one GSAP ticker-driven animation-frame loop, explicit initialization/destruction, and no duplicate instance on navigation or hot reload. Preserve native mobile touch and keyboard scrolling, reduced motion, anchors, back/forward navigation and restoration, nested containers, horizontal gestures, overlays, sticky/pinned behavior, and layout stability. Avoid excessive inertia and input delay.
Phase 2 installs/configures the dependency; Phase 6 completes integration; Phase 7 validates responsive/touch behavior; Phase 9 validates final motion, accessibility, browser coverage, and performance. No ScrollSmoother or Locomotive Scroll.

## Audit-backed implementation proposal
See [implementation plan](migration/05-IMPLEMENTATION-PLAN.md) and [source specifications](migration/PHASE-1-REPORT.md). Use static work/case-study slug generation, a separate resume and playground composition, server-rendered content and narrow client islands. One provider owns Lenis and the GSAP ticker; individual components own scoped timelines/ScrollTriggers. Retain native touch, reduced motion, keyboard, anchors/history/restoration, overlay locks, nested/horizontal gestures and sticky geometry.
Map 296 retained downloads to licensed production assets after approval. Resolve export identity/delivery for the original 15 plus 13 newly discovered iframe references; delivery is explicitly resequenced to dependent completion and deployment. Preserve original typography/gradient artwork; approved non-disruptive semantic fixes must retain appearance. The Phase 2 source/provider/typed-data structure was established first. Phases 3–6 have since implemented the shared components, the ten-section homepage, all 20 routes and the motion system. Only approved assets are bundled; uncleared media remains provisional.

## Final review — 2026-12-10
The complete media map has 28 Mux references (14 details, 14 previews) plus the downloaded showreel. These are not a verified master-file count. Use [video register](migration/video-inventory.json), [rights review](migration/11-RIGHTS-REVIEW.md) and [storage plan](migration/10-STORAGE-PLAN.md). General Sans requires closed-source license handling; other identified families have upstream OFL evidence with exact-file provenance still to verify.
Phase 5 repaired Upcountry overflow and implemented the owner-approved LumenVoice and Techsourcify wraparound links. Non-disruptive accessibility is approved; materially visual changes remain separate. Exact motion calibration may occur in Phase 6, with five families requiring targeted investigation before acceptance. D036 explicitly authorizes Phase 2 foundation; further phases remain gated.

## Final approval and dependency sequencing
The owner explicitly resequenced original-video delivery: Phase 2 initialization and non-video-dependent development may proceed after the separate start instruction. All original 15 videos remain mandatory. The 28 Mux references comprise 14 details and 14 previews plus one downloaded showreel; they do not establish 29 distinct masters. Export mapping, original delivery, total original size and production hosting remain unresolved. Do not substitute unrelated footage or permanent screenshot replacements, depend permanently on Mux without approval, mark video-dependent sections complete before integration/validation, or approve deployment with mandatory videos unresolved.
A/B/C storage separation is approved. Reviewed documentation/manifests/reusable tooling are checkpoint candidates; narrowly scoped .gitignore rules exclude local screenshots, recordings, raw evidence, asset candidates and historical generators. Preserve every local reference. A second-location backup is planned but not created; its external destination needs approval. Rights remain unresolved until individually cleared before production use.

## Phase 2 implemented foundation

See [actual architecture](ARCHITECTURE.md), [animation conventions](ANIMATION-GUIDELINES.md) and [testing setup](TESTING-GUIDELINES.md). Next 16.5.1 / React 19.3.1 / strict TypeScript 6.0.3 / Tailwind 4.3.5 are pinned. Root content remains server-rendered with a narrow Lenis provider. At the Phase 2 checkpoint only the root and framework 404 existed. Tested production output excludes the audit material and browser/testing dependencies. No unreviewed font or media was copied.

Phase 2 final approval, dependency maintenance, exact intentional skips and the nine-file reference reconciliation are recorded in [closure](migration/PHASE-2-CLOSURE.md). Original media, outstanding rights, external destinations, backup and integration visibility remain unresolved.

Phase 3 establishes local OFL typography, source breakpoints and global primitives. The interactive gallery is the review surface for shared components. Phases 4 and 5 assembled the homepage and all inner routes. [Design system](DESIGN-SYSTEM.md)

## Approved Phase 6 architecture

All 20 routes use the shared [architecture](ARCHITECTURE.md) with scoped motion and a single GSAP-driven Lenis owner. [Phase 6 closure](migration/PHASE-6-CLOSURE.md) records the 16 family statuses, provisional effects and release gates. Preserve all mandatory videos and defer new responsive work until Phase 7 authorization.
