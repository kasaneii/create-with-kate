# Create with Kate — Personal Portfolio

A custom-coded migration of Pearzel Kate's portfolio, targeting pixel-perfect visual and functional parity with the existing Framer website.

- Source of truth: https://katepearzel.framer.website/
- Production domain: katepearzel.com
- Repository: https://github.com/kasaneii/create-with-kate
- Authorized local directory: C:\Users\Pearzel\Documents\GitHub\create-with-kate
- Migration branch: migration/framer-to-nextjs

## Current status
Phases 0–6 are approved and committed on the migration branch (Phase 6 at 5c755d2). Phase 7 awaits approval. Phase 0 preparation and authorized cleanup were approved on 2026-12-09. The legacy application was removed from the working tree. Its committed baseline remains in Git history on main at 0bada3cccb1cb7594e09e17bc4bfd3dc2250909b. Uncommitted legacy changes were deliberately discarded without backup under revised authorization.

[Phase 5](docs/migration/PHASE-5-CLOSURE.md) established all 20 public routes. The owner approved [Phase 6 motion and QA](docs/migration/PHASE-6-CLOSURE.md) under D077. The single Lenis/GSAP provider and media-independent interactions are implemented. Physical-device tests, motion approximations, wide-screen profiling, required media, licensed typography and external destinations remain open. Phase 7 awaits approval.

## Migration objectives
Preserve existing content, layout, typography, assets, animations, interactions, and responsive behavior. Eliminate Framer runtime and hosting dependencies while building a maintainable, accessible implementation. The migration is not a redesign; deviations require approval.

## Technology direction
Confirmed: Next.js App Router, TypeScript, Tailwind CSS with custom CSS, GSAP, GSAP ScrollTrigger, Lenis global smooth scrolling, Playwright, Git/GitHub, and Vercel. The audit proposes eight route-template families, typed static content and measured responsive boundaries. Dependency versions were pinned in Phase 2 (see package.json). Lenis and ScrollTrigger are explicitly approved; Lenis is an enhancement independent of the source scrolling behavior. @gsap/react is planned for lifecycle management; SplitText remains conditional. Lenis was installed in Phase 2 and integrated with motion in Phase 6; responsive and touch validation continues in Phase 7, with final validation in Phase 9.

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
- [Phase 2](docs/migration/PHASE-2-CLOSURE.md), [3](docs/migration/PHASE-3-CLOSURE.md), [4](docs/migration/PHASE-4-CLOSURE.md), [5](docs/migration/PHASE-5-CLOSURE.md) and [6](docs/migration/PHASE-6-CLOSURE.md) closure records
- [Claude Code handover audit](docs/migration/CLAUDE-CODE-HANDOVER.md) and [CLAUDE.md](CLAUDE.md)
- [Asset](docs/migration/04-ASSET-INVENTORY.md), [video](docs/migration/09-VIDEO-INVENTORY.md) and [rights](docs/migration/11-RIGHTS-REVIEW.md) registers

## Git workflow and deployment target
Work on migration/framer-to-nextjs. Review and approve each phase before proceeding. Commits, pushes, merge into main, and deployment require their respective authorization.
Git operations in this repository use a local credential helper pinned to kasaneii; ax-support remains the default GitHub CLI account for work. The helper is local configuration, not part of a clone.

Vercel and katepearzel.com are planned for Phase 10 after final QA and explicit approval. Hosting eligibility and cost, project settings, domain cutover, DNS, and rollback procedures remain to be verified. No Vercel connection or deployment has been initiated.

## Audit readiness
20 valid source pages plus one discovered 404 were captured at nine widths in 567 matrix screenshots, with 53 interaction screenshots. 296 initial downloaded assets, 13 additional poster downloads and 47 inline markup references are preserved. Final iframe inspection corrected the initial 15-stream inventory to 28 Mux references: 14 detail videos and 14 preview clips, plus the downloaded showreel. Original master-file identity/size is unknown; owner export mapping/delivery remain pending; sequencing for initialization and non-video development is explicitly approved. See closure-inventory.json for current byte totals; storage-review.json preserves the approved baseline. Overflow/navigation repairs and non-disruptive accessibility are approved for later phases; exact motion calibration may occur in Phase 6. Rights can be isolated from initialization but must clear before production use.

Lenis uses one provider and one GSAP ticker/animation-frame loop with ScrollTrigger synchronization and cleanup. Preserve native touch, reduced motion, anchors/history/restoration, nested/horizontal gestures and sticky/pinned geometry. Implemented in Phases 2 and 6.

The owner explicitly resequenced original-video delivery: Phase 2 initialization and non-video-dependent development may proceed after the separate start instruction. All original 15 videos remain mandatory. The 28 Mux references comprise 14 details and 14 previews plus one downloaded showreel; they do not establish 29 distinct masters. Export mapping, original delivery, total original size and production hosting remain unresolved. Do not substitute unrelated footage or permanent screenshot replacements, depend permanently on Mux without approval, mark video-dependent sections complete before integration/validation, or approve deployment with mandatory videos unresolved.

A/B/C storage separation is approved. Reviewed documentation/manifests/reusable tooling are checkpoint candidates; narrowly scoped .gitignore rules exclude local screenshots, recordings, raw evidence, asset candidates and historical generators. Preserve every local reference. A second-location backup is planned but not created; its external destination needs approval. Rights remain unresolved until individually cleared before production use.

## Local development

Use Node.js 24.x and npm. The project declares npm 11.13.0 (`packageManager`) and was validated with it. Handover audit environment on 2026-12-18: Node 24.16.0 and npm 12.0.2; type check, lint and dev server worked, the full test suites were not rerun under npm 12. Install the pinned lockfile with npm.cmd ci on a fresh checkout. Use npm.cmd run dev and open http://127.0.0.1:3000. The [Phase 5F report](docs/migration/PHASE-5F-REPORT.md) lists local previews for all 20 routes.

| Command | Purpose |
| --- | --- |
| npm.cmd run dev | Local development with Fast Refresh |
| npm.cmd run build | Optimized production build |
| npm.cmd run start | Local production server after build |
| npm.cmd run typecheck | Next route type generation and strict TypeScript |
| npm.cmd run lint | ESLint with zero warnings |
| npm.cmd test | Chromium/Firefox/WebKit development checks |
| npm.cmd run test:visual | Chromium visual geometry and reference comparisons |
| node scripts/validate-foundation.mjs | Phase 2 reference/Git/dependency/output integrity |

For production browser tests, build first, set PW_SERVER_MODE=production and run npm.cmd test. Browser installation and exact paths are documented in [testing guidelines](docs/TESTING-GUIDELINES.md). Test servers use ports 3100/3101; the user preview uses 3000.

See [architecture](docs/ARCHITECTURE.md), [animation guidelines](docs/ANIMATION-GUIDELINES.md) and the [Phase 2 report](docs/migration/PHASE-2-REPORT.md) for versions, provisional configuration, actual results and deferred requirements. Approved local fonts, branding, portrait and Hero images are bundled. Uncleared assets remain provisional. The two approved transitive development prereleases and ESLint support limitation are recorded in the decision log.

## Local previews

Open the [development homepage](http://127.0.0.1:3000/) or the [component gallery](http://127.0.0.1:3000/dev/components). The gallery is development only. The isolated Phase 6 production server (3102) and Phase 5 baseline (3101) from the Phase 6 checkpoint were not running during the handover; they are optional comparison servers, not required. The root `.next` still holds the retained Phase 5 production build; a new root production build replaces it. See [design tokens](docs/DESIGN-SYSTEM.md), [component inventory](docs/COMPONENT-INVENTORY.md), and [Phase 3 closure](docs/migration/PHASE-3-CLOSURE.md).
