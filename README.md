# Create with Kate — Personal Portfolio

A custom-coded migration of Pearzel Kate's portfolio, targeting pixel-perfect visual and functional parity with the existing Framer website.

- Source of truth: https://katepearzel.framer.website/
- Production domain: katepearzel.com
- Repository: https://github.com/kasaneii/create-with-kate
- Authorized local directory: C:\Users\Pearzel\Documents\GitHub\create-with-kate
- Migration branch: migration/framer-to-nextjs

## Current status
Phase 0 preparation and authorized cleanup are completed and approved by the owner on 2026-12-09. The legacy application was removed from the working tree. Its committed baseline remains in Git history on main at 0bada3cccb1cb7594e09e17bc4bfd3dc2250909b. Uncommitted legacy changes were deliberately discarded without backup under revised authorization.

This repository contains project documentation, audit tooling and local Phase 1 evidence. Phase 2 now establishes a minimal App Router application and local development/testing commands; it is not the recreated portfolio. The owner authorized the Phase 0 Git checkpoint on migration/framer-to-nextjs only, using the commit message "chore: prepare repository for Framer portfolio migration". The approved Phase 0 commit is e3dd687dd565de572a905ddcf2f33683b358eeca, previously pushed to origin/migration/framer-to-nextjs. Phase 1 audit deliverables are finally approved and closed as of 2026-12-10. The owner authorized the reviewed documentation/tooling/ignore-rule checkpoint and a normal push of migration/framer-to-nextjs only. Phase 2 foundation implementation and validation are complete; final review passed and owner approval is confirmed. The Phase 2 checkpoint is authorized; Phase 3 is approved and closed. Phase 4 awaits an explicit start instruction. See [Phase 2 closure](docs/migration/PHASE-2-CLOSURE.md).

## Migration objectives
Preserve existing content, layout, typography, assets, animations, interactions, and responsive behavior. Eliminate Framer runtime and hosting dependencies while building a maintainable, accessible implementation. The migration is not a redesign; deviations require approval.

## Technology direction
Confirmed: Next.js App Router, TypeScript, Tailwind CSS with custom CSS, GSAP, GSAP ScrollTrigger, Lenis global smooth scrolling, Playwright, Git/GitHub, and Vercel. The audit proposes eight route-template families, typed static content and measured responsive boundaries. Exact dependency versions remain a Phase 2 decision. Lenis and ScrollTrigger are explicitly approved; Lenis is an enhancement independent of the source scrolling behavior. @gsap/react is planned for lifecycle management; SplitText remains conditional. Lenis is planned in Phase 1, installed/configured in Phase 2, integrated with motion in Phase 6, and validated in Phases 7 and 9.

## Documentation
- [Agent instructions](AGENTS.md)
- [Technical blueprint](docs/BLUEPRINT.md)
- [Phase 0–11 roadmap](docs/ROADMAP.md)
- [Decision log](docs/DECISION-LOG.md)
- [Progress tracker](docs/PROGRESS.md)
- [Phase 1 closure decisions](docs/migration/PHASE-1-CLOSURE.md)
- [Phase 1 final readiness report](docs/migration/PHASE-1-READINESS-REPORT.md)
- [Original Phase 1 audit and final-review addendum](docs/migration/PHASE-1-REPORT.md)
- [Source route inventory](docs/migration/route-inventory.md)
- [Phase 0 closure report and authentication workflow](docs/migration/PHASE-0-REPORT.md)

## Git workflow and deployment target
Work on migration/framer-to-nextjs. Review and approve each phase before proceeding. Commits, pushes, merge into main, and deployment require their respective authorization.
Git operations in this repository use a local credential helper pinned to kasaneii; ax-support remains the default GitHub CLI account for work. The helper is local configuration, not part of a clone.

Vercel and katepearzel.com are planned for Phase 10 after final QA and explicit approval. Hosting eligibility and cost, project settings, domain cutover, DNS, and rollback procedures remain to be verified. No Vercel connection or deployment has been initiated.

## Audit readiness
20 valid source pages plus one discovered 404 were captured at nine widths in 567 matrix screenshots, with 53 interaction screenshots. 296 initial downloaded assets, 13 additional poster downloads and 47 inline markup references are preserved. Final iframe inspection corrected the initial 15-stream inventory to 28 Mux references: 14 detail videos and 14 preview clips, plus the downloaded showreel. Original master-file identity/size is unknown; owner export mapping/delivery remain pending; sequencing for initialization and non-video development is explicitly approved. See closure-inventory.json for current byte totals; storage-review.json preserves the approved baseline. Overflow/navigation repairs and non-disruptive accessibility are approved for later phases; exact motion calibration may occur in Phase 6. Rights can be isolated from initialization but must clear before production use.

Lenis uses one provider and one GSAP ticker/animation-frame loop with ScrollTrigger synchronization and cleanup. Preserve native touch, reduced motion, anchors/history/restoration, nested/horizontal gestures and sticky/pinned geometry. Phase 1 plans only; no installation or implementation.

The owner explicitly resequenced original-video delivery: Phase 2 initialization and non-video-dependent development may proceed after the separate start instruction. All original 15 videos remain mandatory. The 28 Mux references comprise 14 details and 14 previews plus one downloaded showreel; they do not establish 29 distinct masters. Export mapping, original delivery, total original size and production hosting remain unresolved. Do not substitute unrelated footage or permanent screenshot replacements, depend permanently on Mux without approval, mark video-dependent sections complete before integration/validation, or approve deployment with mandatory videos unresolved.

A/B/C storage separation is approved. Reviewed documentation/manifests/reusable tooling are checkpoint candidates; narrowly scoped .gitignore rules exclude local screenshots, recordings, raw evidence, asset candidates and historical generators. Preserve every local reference. A second-location backup is planned but not created; its external destination needs approval. Rights remain unresolved until individually cleared before production use.

## Local development

Use Node.js 24.x and npm (validated with Node 24.16.0 / npm 11.13.0). Install the pinned lockfile with npm.cmd ci on a fresh checkout. Use npm.cmd run dev and open http://127.0.0.1:3000. This is a minimal foundation, not the recreated portfolio.

| Command | Purpose |
| --- | --- |
| npm.cmd run dev | Local development with Fast Refresh |
| npm.cmd run build | Optimized production build |
| npm.cmd run start | Local production server after build |
| npm.cmd run typecheck | Next route type generation and strict TypeScript |
| npm.cmd run lint | ESLint with zero warnings |
| npm.cmd test | Chromium/Firefox/WebKit development checks |
| npm.cmd run test:visual | Read-only reference comparison infrastructure; intentionally skipped in Phase 2 |
| node scripts/validate-foundation.mjs | Phase 2 reference/Git/dependency/output integrity |

For production browser tests, build first, set PW_SERVER_MODE=production and run npm.cmd test. Browser installation and exact paths are documented in [testing guidelines](docs/TESTING-GUIDELINES.md). Test servers use ports 3100/3101; the user preview uses 3000.

See [architecture](docs/ARCHITECTURE.md), [animation guidelines](docs/ANIMATION-GUIDELINES.md) and the [Phase 2 report](docs/migration/PHASE-2-REPORT.md) for versions, provisional configuration, actual results and deferred requirements. No production assets/fonts are bundled. The two approved transitive development prereleases and ESLint support limitation are recorded in the decision log.

## Phase 3 local preview

Run `npm.cmd run dev` from the repository root. Open the [foundation](http://127.0.0.1:3000/) or the [component gallery](http://127.0.0.1:3000/dev/components). The gallery is development only. See [design tokens](docs/DESIGN-SYSTEM.md), [component inventory](docs/COMPONENT-INVENTORY.md), and [Phase 3 closure](docs/migration/PHASE-3-CLOSURE.md).
