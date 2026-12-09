# Technical Blueprint

Status: technology direction confirmed; detailed architecture provisional pending Phase 1.
Planning date: 2026-12-09 (Asia/Manila).

## Objectives and migration strategy
Reproduce https://katepearzel.framer.website/ with 1:1 visual and functional parity, independently hosted assets, and no Framer runtime dependency. Preserve content, responsive behavior, typography, media, motion, and interactions. Do not invent missing details.
Audit first, establish measurable reference evidence, initialize the approved stack, implement progressively, compare against the source, and deploy only after approved QA. The legacy repository has been cleared under explicit authorization; its code is not the source of truth.

## Proposed application architecture
Next.js App Router with strict TypeScript. Prefer static generation for stable portfolio content and server components for noninteractive rendering. Use narrow client boundaries for GSAP and verified interactive controls. Decide dynamic rendering, server endpoints, and caching only if source behavior requires them.
Provisional structure after Phase 2: app/ for routes and layouts; components/ for shared UI and sections; lib/ for focused utilities; content/ for typed content if justified; public/ for independent assets; tests/ for Playwright; docs/ for specifications and evidence. Exact names and placement require audit validation and do not imply these directories exist yet.

## Proposed component and content architecture
Create layout primitives and global components from measured recurring source patterns. Compose page-specific sections without forcing unrelated designs into one abstraction.
Prefer typed local content for a portfolio unless the audit reveals a meaningful editing or CMS requirement. Do not select a CMS or invent a content schema before discovering actual pages and content relationships. Preserve text, links, ordering, and media associations.

## Proposed asset management
Audit and map every used image, video, icon, font, variant, and source URL. Record provenance and usage rights, local filenames, dimensions, responsive variants, and where each asset appears.
Store required production assets independently of Framer. Use font and media optimizations only when they preserve verified appearance and behavior. Preserve reference screenshots in documentation; do not ignore them by default. Missing or unlicensed assets are blockers, not invitations to substitute artwork.

## Proposed animation architecture
GSAP is the confirmed primary motion library. Scope motion to owning components and use reliable lifecycle cleanup, preferably @gsap/react where applicable. Separate static rendering from browser animation setup.
Evaluate ScrollTrigger for measured scroll behavior and SplitText for verified text effects. Lenis is conditional on audit evidence and approval. Preserve trigger thresholds, direction, easing, timing, stagger, repeat, scroll relationships, hover/touch behavior, and responsive variants. Provide reduced-motion alternatives and test navigation/resizing cleanup.
Do not assume which effects exist or assign unmeasured values.

## Proposed routing and SEO
Derive route inventory and navigation relationships from the audit; the exact page count is unknown. Keep source paths where feasible. Record justified URL changes and redirects for later approval.
Preserve and validate titles, descriptions, canonical URLs, social previews, robots behavior, sitemap needs, structured data where warranted, favicon, and semantic headings. Production canonical domain is katepearzel.com; preview environments should not compete with production indexing. Final SEO values and redirect mappings remain unverified.

## Responsive development and accessibility
Record source layouts at desktop, tablet, mobile, and intermediate widths, including transitions between layouts. Breakpoints are measured decisions, not assumed device defaults.
Use semantic elements, keyboard access, visible focus, accessible labels, suitable text alternatives, and reduced-motion support. Test focus order, touch targets, zoom, and media controls where present. Request a decision when exact parity conflicts with accessibility rather than silently changing the design.

## Testing strategy
Phase 0 checks repository identity, history, authentication, cleanup scope, documentation, and ignore rules; there is no application to build or test.
Later phases add strict type checking, linting, production builds, and behavior-focused tests when justified. Use Playwright to verify navigation, interactions, responsive layouts, browser errors, media, and forms if present.
Capture reference and implementation screenshots with controlled browser version, viewport, device scale, fonts, content, and animation state. Audit establishes comparison tolerances and review criteria; none are claimed yet. Include keyboard, touch, reduced-motion, and relevant browser coverage. Log unresolved differences rather than declaring unverified parity.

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

## Open audit decisions
Page/component/effect counts, breakpoints, exact asset inventory, versions, form/backend needs, CMS necessity, plugin selection, performance budgets, visual tolerances, and hosting eligibility are unresolved. The 14–21 working-day target is provisional.
