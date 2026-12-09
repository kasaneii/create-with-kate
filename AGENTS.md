# Create with Kate — Agent Instructions

## Purpose and source of truth
Recreate Pearzel Kate's existing portfolio with pixel-perfect, 1:1 visual and functional parity. The original Framer website, https://katepearzel.framer.website/, is the source of truth. Production domain: katepearzel.com. Never redesign, simplify, replace, invent, or remove website elements without explicit approval. Preserve verified content, typography, layouts, assets, responsive behavior, animations, and interactions. Do not treat legacy repository code as an audited specification.

## Workspace and authorization
The only authorized project root is C:\Users\Pearzel\Documents\GitHub\create-with-kate. Verify both the working directory and Git root before mutations. Origin must remain https://github.com/kasaneii/create-with-kate.git. Do not modify AX Creative or similarly named directories. Check deletion targets resolve within this root; do not follow junctions or symbolic links outside it.
Phase 0 cleanup was explicitly approved, including discarding seven modified and fourteen untracked legacy files without backup. That approval does not authorize future destructive operations, commits, pushes, merges, deployment, or later phases.
Phase 0 is completed and approved by the owner on 2026-12-09. The owner separately authorized the checkpoint commit with message "chore: prepare repository for Framer portfolio migration" and a non-force push of migration/framer-to-nextjs only. This does not authorize a merge, main push, deployment, or later-phase work. Phase 1 is next pending; wait for the next explicit instruction before beginning.

## Confirmed direction and provisional details
Use Next.js with App Router, TypeScript, Tailwind CSS with custom CSS, GSAP as the primary animation library, Playwright for verification, and Vercel as the hosting target.
Package versions and detailed architecture remain provisional until the Phase 1 audit. Assess GSAP ScrollTrigger and @gsap/react against verified behavior; use SplitText only when justified. Add Lenis only if the audit demonstrates a need and the owner approves it. Avoid unnecessary dependencies.
No application exists after Phase 0. Do not initialize Next.js or install dependencies until Phase 2 is authorized. Use npm.cmd and npx.cmd on Windows; do not change the system-wide execution policy.

## Code and component standards
Use strict TypeScript, explicit domain types, meaningful names, and focused modules. Prefer reusable components based on actual repeated patterns. Keep route composition, content, reusable components, and interaction code distinct without premature abstraction.
Prefer server components and static generation where appropriate. Introduce client components only for verified interactivity or browser APIs; keep client boundaries small. Validate data and avoid unsanitized HTML.
Retain source semantics and content. Report assumptions rather than presenting guessed specifications as facts. Keep implementation details out of visitor-facing content unless they help visitors.

## Assets, motion, responsiveness, and accessibility
Inventory assets, provenance, usage rights, formats, fonts, variants, and source mappings during the audit. Host required assets independently of Framer; do not depend on Framer runtime or hosting at completion.
Use scoped GSAP animations with lifecycle cleanup. Prefer @gsap/react or equivalent scoped context where appropriate; clean up timelines, observers, handlers, and ScrollTriggers on unmount. Avoid duplicate animation owners and hydration side effects. Preserve behavior across navigation and resizing.
Honor prefers-reduced-motion with useful, accessible alternatives. Use semantic HTML, keyboard operation, visible focus, accessible names, alternative text, and appropriate contrast. Escalate conflicts between parity and accessibility for approval.
Consider responsive behavior during every implementation phase. Measure source breakpoints and layout changes rather than inventing them. Verify desktop, tablet, mobile, intermediate sizes, touch, and keyboard behavior.

## Validation and documentation
Use Playwright for visual and functional verification after application initialization. Capture source references under controlled viewports, content, font loading, motion, and browser conditions. Verify routes, links, interactions, forms where present, reduced motion, console errors, responsive layouts, and accessibility.
Run checks appropriate to each change. Do not claim untested behavior works. Build, type, lint, and test commands must be documented only once actually available and verified.
Maintain README.md, docs/BLUEPRINT.md, docs/ROADMAP.md, docs/DECISION-LOG.md, docs/PROGRESS.md, and phase reports under docs/migration/. Distinguish confirmed decisions, recommendations, blockers, completed work, and approval gates. Record deviations and validation limits.

## Git and authentication
Preserve .git and all existing history. Legacy committed baseline: 0bada3cccb1cb7594e09e17bc4bfd3dc2250909b, retained on main. Migration branch: migration/framer-to-nextjs. Do not rewrite history, delete existing branches, force-push, or automatically pull/reset/rebase/merge. Additional feature branches need a concrete reason.
Repository-local author: Kate Pearzel Cayabyab <101380124+kasaneii@users.noreply.github.com>.
ax-support must remain the default GitHub CLI account for work. This repository's local HTTPS credential helper resets inherited helpers and explicitly retrieves kasaneii credentials from the GitHub CLI credential store. Never print helper output or tokens. Never put tokens in remotes, commands, files, reports, or logs.
Git author identity is separate from authentication. Verify authenticated identity and permissions when needed. Ordinary gh commands still use the active ax-support account: do not use them to manage this repository. For approved GitHub CLI/API operations, select kasaneii credentials only for that process, keep them in memory, and restore any previous environment value afterward. Do not switch or remove the work account, change global Git configuration, or run global auth setup.
The local helper is machine-specific and is not committed; re-establish it explicitly on a new clone or machine. See docs/migration/PHASE-0-REPORT.md.

## Phase gates and deployment
For each authorized phase: review changes, run applicable validation, update documentation, generate a report, and wait for approval. Commit only explicitly approved changes with a descriptive message. Push only when explicitly authorized. Phase approval is not blanket permission for a push or deployment.
Preserve main until final QA passes and the owner approves the merge. Do not configure Vercel, change DNS, modify the Framer source, or cancel Framer without explicit authorization. Evaluate hosting plan eligibility before promising cost-free hosting.
Report blockers, synchronization changes, sensitive files, assumptions, and deviations promptly. Never mark a phase approved or functionality complete without evidence.
