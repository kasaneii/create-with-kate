# Create with Kate — Personal Portfolio

A custom-coded migration of Pearzel Kate's portfolio, targeting pixel-perfect visual and functional parity with the existing Framer website.

- Source of truth: https://katepearzel.framer.website/
- Production domain: katepearzel.com
- Repository: https://github.com/kasaneii/create-with-kate
- Authorized local directory: C:\Users\Pearzel\Documents\GitHub\create-with-kate
- Migration branch: migration/framer-to-nextjs

## Current status
Phase 0 preparation and authorized cleanup are completed and approved by the owner on 2026-12-09. The legacy application was removed from the working tree. Its committed baseline remains in Git history on main at 0bada3cccb1cb7594e09e17bc4bfd3dc2250909b. Uncommitted legacy changes were deliberately discarded without backup under revised authorization.

This repository currently contains project documentation and an initial .gitignore. No application has been initialized, no dependencies are installed, and no build or development commands are available. The owner authorized the Phase 0 Git checkpoint on migration/framer-to-nextjs only, using the commit message "chore: prepare repository for Framer portfolio migration". Consult Git history and the final execution summary for its exact hash and synchronization result. Phase 1 is the next pending phase and has not begun; wait for the next instruction.

## Migration objectives
Preserve existing content, layout, typography, assets, animations, interactions, and responsive behavior. Eliminate Framer runtime and hosting dependencies while building a maintainable, accessible implementation. The migration is not a redesign; deviations require approval.

## Technology direction
Confirmed: Next.js App Router, TypeScript, Tailwind CSS with custom CSS, GSAP, Playwright, Git/GitHub, and Vercel. Specific versions, component boundaries, routing details, animation plugins, and content structure must be validated during Phase 1. @gsap/react and ScrollTrigger are planned where appropriate; SplitText and Lenis remain conditional.

## Documentation
- [Agent instructions](AGENTS.md)
- [Technical blueprint](docs/BLUEPRINT.md)
- [Phase 0–11 roadmap](docs/ROADMAP.md)
- [Decision log](docs/DECISION-LOG.md)
- [Progress tracker](docs/PROGRESS.md)
- [Phase 0 closure report and authentication workflow](docs/migration/PHASE-0-REPORT.md)

## Git workflow and deployment target
Work on migration/framer-to-nextjs. Review and approve each phase before proceeding. Commits, pushes, merge into main, and deployment require their respective authorization.
Git operations in this repository use a local credential helper pinned to kasaneii; ax-support remains the default GitHub CLI account for work. The helper is local configuration, not part of a clone.

Vercel and katepearzel.com are planned for Phase 10 after final QA and explicit approval. Hosting eligibility and cost, project settings, domain cutover, DNS, and rollback procedures remain to be verified. No Vercel connection or deployment has been initiated.
