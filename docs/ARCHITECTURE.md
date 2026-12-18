# Application Architecture

Current through [Phase 6 closure](migration/PHASE-6-CLOSURE.md).

## Runtime and boundaries

Next.js App Router keeps route content server-rendered. Client components own the dialog, scroll provider, interactive controls and scoped animation lifecycles. Shared header behavior varies by route. Resume and Playground keep their standalone endings. The development gallery returns 404 in production.

### Shared motion lifecycle

The root SmoothScrollProvider owns one active Lenis instance when smoothing is enabled. Its lerp is 0.0775 with autoRaf and syncTouch disabled. The GSAP ticker passes elapsed seconds converted to milliseconds to Lenis. Scroll events update ScrollTrigger. Route changes, pageshow and history synchronize measurements without an artificial page exit. The provider releases locks and subscriptions on cleanup. Reduced motion and failed initialization leave native scrolling available.

Scoped GSAP contexts and matchMedia own triggers, timelines and cleanup. The Hero uses Canvas 2D, cached grain and the shared clock with visibility and reduced-motion guards. Playground handles field gestures locally. Detail motion protects already pressed links during hydration. See [animation guidelines](ANIMATION-GUIDELINES.md) for route-specific behavior and [6G evidence](migration/PHASE-6G-REPORT.md) for observed limits.

## Actual directories

- src/app: root layout, 20 public route entries, development gallery and shared styles.
- src/components/providers: global scrolling lifecycle.
- src/lib/animation: safe GSAP/ScrollTrigger/useGSAP registration.
- src/hooks: the typed scrolling hook; provider context is separate so component edits preserve Fast Refresh.
- src/data: verified route plans and unresolved video requirements.
- src/types: production asset approval contracts.
- tests/e2e, tests/helpers, tests/visual: browser smoke tests and immutable-reference comparison.
- public directories are created only when a reviewed production asset is ready; there are no empty placeholder trees.

## Routes and templates

Six top-level routes cover Home, Work, Case Studies, Playground, Resume and Contact. Eleven Work and three case-study detail routes have explicit static page files under src/app. Each passes typed local data to ProjectDetail, which selects the Work or editorial layout. Unknown paths keep the framework 404. LumenVoice Previous links to Techsourcify and Techsourcify Next links to LumenVoice with the #hero fragment. No CMS is required.

## Asset foundation

Cleared local imagery and WOFF2 files live under public/images and public/fonts with source and rights records. src/types/assets.ts requires dimensions, provenance and rights clearance. Original files remain untouched locally.

Use next/image for suitable raster images with explicit dimensions or a reserved aspect-ratio container and measured sizes. Preserve source crop/object-position, responsive variants, quality and original gradient artwork. SVGs require individual review; do not execute untrusted markup or ship the HTML-bearing foreignObject snapshot.

Phase 3 uses local CSS font-face declarations for cleared, hash-matched WOFF2 files. Verified weights: Inter Display 400/500/600/700; Instrument Serif 400 normal and italic; Plus Jakarta Sans 400/600/700/800; Inter 400/500; Cal Sans 400. Preserve metrics and do not synthesize missing faces. General Sans requires its own closed-source license workflow; General Sans stays out of the bundle until its official kit is cleared.

The original 15 videos remain mandatory. Twenty-eight Mux references are technical evidence, not production dependencies or proof of 28 masters. The local audit showreel is excluded from the application. Delivery, preview mapping, original bytes and hosting remain unresolved; initialization/non-video work is explicitly allowed. No compression, placeholder replacement or paid hosting is configured.

## Reference isolation

No app import points into docs/migration. Tailwind scans src explicitly, not audit markup. Next output tracing excludes docs/tests/reference artifacts; Playwright remains a development dependency. Audit references and repository-local browser binaries stay ignored. Only individually approved copies may enter public. The external backup is pending and not created.

## Historical Phase 2 foundation review
Phase 2 is approved after final verification. The server/client boundaries, single provider and asset isolation are confirmed for the minimal app. No production routes or assets were added during closure. See [closure](migration/PHASE-2-CLOSURE.md) for dependency purposes/compatibility and the verified-versus-deferred behavior table. The owner subsequently authorized Phase 3.

The gallery at /dev/components loads its fixture only in development. It composes the shared header and footer around isolated specimens and diagnostics. Native dialog is the browser interaction boundary, while the existing provider owns scroll locking. Public fonts and portrait carry explicit provenance manifests.
