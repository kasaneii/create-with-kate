# Application Architecture

Phase 2 foundation, authorized 2026-12-10. No homepage/project recreation or Phase 3 work.

## Runtime and boundaries

Next.js App Router renders src/app/layout.tsx and page.tsx as Server Components. A narrow SmoothScrollProvider owns browser scrolling; passing server-rendered children through it does not turn the whole page into a client bundle. Future interactive menus, galleries and motion sections become scoped Client Components only when needed.

The current page is a neutral foundation with system UI text, not a production font substitute or design proposal. No portfolio fonts/media are bundled. Default robots are noindex/nofollow until release metadata is approved.

## Actual directories

- src/app: root layout, minimal page and global stylesheet.
- src/components/providers: global scrolling lifecycle.
- src/lib/animation: safe GSAP/ScrollTrigger/useGSAP registration.
- src/hooks: the typed scrolling hook; provider context is separate so component edits preserve Fast Refresh.
- src/data: verified route plans and unresolved video requirements.
- src/types: production asset approval contracts.
- tests/e2e, tests/helpers, tests/visual: browser smoke tests and immutable-reference comparison.
- public directories are created only when a reviewed production asset is ready; there are no empty placeholder trees.

## Planned routes and templates

Six static routes: /, /work, /case-study, /playground, /resume, /contact. Eleven work details use /work/[slug]; three case details use /case-study/[slug]. src/data/routes.ts preserves all 20 slugs. Only / is implemented now; unknown routes use Next's default not-found response.

Future dynamic details use typed local project data, generateStaticParams, dynamicParams=false and notFound for invalid records. Shared layouts retain global providers/header/footer; eight page families preserve unique home, listings, detail, resume, contact and playground behavior. One reusable work template and one case template avoid 14 duplicated implementations. Future metadata comes from typed project titles/descriptions/approved social assets through generateMetadata. No CMS/database is required.

LumenVoice Previous and Techsourcify Next stay null until owner confirmation. No fabricated destination or project page exists.

## Asset foundation

Approved production copies will use public/images/<project>/<descriptive-name>.<ext>, public/icons/<name>.svg, public/fonts/<family>/<face>.woff2 and public/videos/<project>/<role>.mp4. src/types/assets.ts requires dimensions, provenance and rights clearance. Original files remain untouched locally.

Use next/image for suitable raster images with explicit dimensions or a reserved aspect-ratio container and measured sizes. Preserve source crop/object-position, responsive variants, quality and original gradient artwork. SVGs require individual review; do not execute untrusted markup or ship the HTML-bearing foreignObject snapshot.

Use next/font/local only after exact files and redistribution rights are cleared. Verified weights: Inter Display 400/500/600/700; Instrument Serif 400; Plus Jakarta Sans 400/600/700/800; Inter 400/500; Cal Sans 400; General Sans 400. Preserve metrics and do not synthesize missing faces. General Sans requires its own closed-source license workflow; none of these local reference fonts has been silently bundled.

The original 15 videos remain mandatory. Twenty-eight Mux references are technical evidence, not production dependencies or proof of 28 masters. One showreel remains local. Delivery, preview mapping, original bytes and hosting remain unresolved; initialization/non-video work is explicitly allowed. No compression, placeholder replacement or paid hosting is configured.

## Reference isolation

No app import points into docs/migration. Tailwind scans src explicitly, not audit markup. Next output tracing excludes docs/tests/reference artifacts; Playwright remains a development dependency. Audit references and repository-local browser binaries stay ignored. Only individually approved copies may enter public. The external backup is pending and not created.

## Final foundation review
Phase 2 is approved after final verification. The server/client boundaries, single provider and asset isolation are confirmed for the minimal app. No production routes or assets were added during closure. See [closure](migration/PHASE-2-CLOSURE.md) for dependency purposes/compatibility and the verified-versus-deferred behavior table. Phase 3 is ready only after an explicit start instruction.
