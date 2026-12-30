# Application Architecture

Current through [Phase 7A.2](migration/PHASE-7A2-REPORT.md) (D082) and the Phase 7A responsive audit.

## Runtime and boundaries

Next.js App Router keeps route content server-rendered. Client components own the dialog, scroll provider, interactive controls and scoped animation lifecycles.

Shared surfaces:
- **Header:** the global header stays fixed on all 20 routes (D080).
- **Contact CTA:** one component, `HomeContact`. The homepage uses its default framing; all 16 project routes use the `listing` variant, the source /work framing (D081, D082).
- **Bottom-edge blur:** `ViewportBlur` renders on 19 routes, every route except /resume.
- **Endings:** Resume and Playground keep their standalone endings, with no shared footer.

The development gallery returns 404 in production.

### Shared motion lifecycle

The root SmoothScrollProvider owns one active Lenis instance when smoothing is enabled. Its lerp is 0.0775 with autoRaf and syncTouch disabled. The GSAP ticker passes elapsed seconds converted to milliseconds to Lenis. Scroll events update ScrollTrigger. Route changes, pageshow and history synchronize measurements without an artificial page exit. The provider releases locks and subscriptions on cleanup. Reduced motion and failed initialization leave native scrolling available.

Scoped GSAP contexts and matchMedia own triggers, timelines and cleanup. The Hero uses Canvas 2D, cached grain and the shared clock with visibility and reduced-motion guards. Playground handles field gestures locally. Detail motion protects already pressed links during hydration. See [animation guidelines](ANIMATION-GUIDELINES.md) for route-specific behavior and [6G evidence](migration/PHASE-6G-REPORT.md) for observed limits.

## Actual directories

- src/app: root layout, 20 public route entries, development gallery and route styles.
- src/components:
  - providers: the global scrolling lifecycle;
  - navigation: header, menu and clock;
  - layout: footer and its release surface, plus primitives;
  - home: homepage sections and their motion;
  - listing: the /work and /case-study listings;
  - projects: the shared project-page template, data and motion;
  - inner-pages: the Resume controls and the bottom-edge blur;
  - ui: shared elements and the booking link.
- src/lib/animation: safe GSAP/ScrollTrigger/useGSAP registration, sampled motion curves from the Phase 6 captures (`motion-curves.ts`) and the measured marquee loop (`visible-track.ts`).
- src/styles: tokens, font faces and shared component styles. src/dev: the development-only component gallery.
- src/hooks: the typed scrolling hook; provider context is separate so component edits preserve Fast Refresh.
- src/data: verified route plans and unresolved video requirements.
- src/types: production asset approval contracts.
- tests/e2e, tests/helpers, tests/visual, tests/fixtures: browser behavior tests, immutable-reference comparison, shared helpers (reference integrity, CTA expectations) and the development scroll harness.
- public directories are created only when a reviewed production asset is ready; there are no empty placeholder trees.

## Routes and templates

Six top-level routes cover Home, Work, Case Studies, Playground, Resume and Contact. Eleven Work and three case-study detail routes have explicit static page files under src/app. Each passes typed local data to ProjectDetail, which selects the Work or editorial layout. Unknown paths keep the framework 404. LumenVoice Previous links to Techsourcify and Techsourcify Next links to LumenVoice with the #hero fragment. No CMS is required.

## Asset foundation

Cleared local imagery lives under public/media as pre-built responsive derivatives (scripts/media/build-media.mjs, provenance in public/media/provenance.json); WOFF2 files live under public/fonts with source and rights records. src/types/assets.ts requires dimensions, provenance and rights clearance. Original files remain untouched locally. Video renditions (Phase 7D.4B, D094) are copied unchanged from the archive into public/media/video and listed in src/components/media/video-manifest.json. src/components/media/video-sources.ts resolves their URLs, prefixing the optional build-time MEDIA_ORIGIN (a bare https origin, unset by default) so they can move to another static host without component changes.

Use next/image for suitable raster images with explicit dimensions or a reserved aspect-ratio container and measured sizes. Preserve source crop/object-position, responsive variants, quality and original gradient artwork. SVGs require individual review; do not execute untrusted markup or ship the HTML-bearing foreignObject snapshot.

Phase 3 uses local CSS font-face declarations for cleared, hash-matched WOFF2 files. Verified weights: Inter Display 400/500/600/700; Instrument Serif 400 normal and italic; Plus Jakarta Sans 400/600/700/800; Inter 400/500; Cal Sans 400. Preserve metrics and do not synthesize missing faces. General Sans requires its own closed-source license workflow; General Sans stays out of the bundle until its official kit is cleared.

The original 15 videos remain mandatory. Twenty-eight Mux references are technical evidence, not production dependencies or proof of 28 masters. The local audit showreel is excluded from the application. Delivery, preview mapping, original bytes and hosting remain unresolved; initialization/non-video work is explicitly allowed. No compression, placeholder replacement or paid hosting is configured.

## Reference isolation

No app import points into docs/migration. Tailwind scans src explicitly, not audit markup. Next output tracing excludes docs/tests/reference artifacts; Playwright remains a development dependency. Audit references and repository-local browser binaries stay ignored. Only individually approved copies may enter public. The external backup is pending and not created.

## Historical Phase 2 foundation review
Phase 2 is approved after final verification. The server/client boundaries, single provider and asset isolation are confirmed for the minimal app. No production routes or assets were added during closure. See [closure](migration/PHASE-2-CLOSURE.md) for dependency purposes/compatibility and the verified-versus-deferred behavior table. The owner subsequently authorized Phase 3.

The gallery at /dev/components loads its fixture only in development. It composes the shared header and footer around isolated specimens and diagnostics. Native dialog is the browser interaction boundary, while the existing provider owns scroll locking. Public fonts and portrait carry explicit provenance manifests.
