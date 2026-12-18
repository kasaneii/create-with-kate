# Create with Kate — Agent Instructions

## Purpose and source of truth
Recreate Pearzel Kate's existing portfolio with pixel-perfect, 1:1 visual and functional parity. The original Framer website, https://katepearzel.framer.website/, is the source of truth. Production domain: katepearzel.com. Never redesign, simplify, replace, invent, or remove website elements without explicit approval. Preserve verified content, typography, layouts, assets, responsive behavior, animations, and interactions. Do not treat legacy repository code as an audited specification.

## Workspace and authorization
The only authorized project root is C:\Users\Pearzel\Documents\GitHub\create-with-kate. Verify both the working directory and Git root before mutations. Origin must remain https://github.com/kasaneii/create-with-kate.git. Do not modify AX Creative or similarly named directories. Check deletion targets resolve within this root; do not follow junctions or symbolic links outside it.
Phase 0 cleanup was explicitly approved, including discarding seven modified and fourteen untracked legacy files without backup. That approval does not authorize future destructive operations, commits, pushes, merges, deployment, or later phases.
Phase 0 is completed and approved by the owner on 2026-12-09. The owner separately authorized the checkpoint commit with message "chore: prepare repository for Framer portfolio migration" and a non-force push of migration/framer-to-nextjs only. This does not authorize a merge, main push, deployment, or later-phase work. Phase 1 source inspection, reference capture, asset preservation, documentation and planning remain authorized. Phase 1 audit deliverables are finally approved and closed as of 2026-12-10. The owner authorized the reviewed documentation/tooling/ignore-rule checkpoint and a normal push of migration/framer-to-nextjs only. Phase 2 initialization/foundation is explicitly authorized on 2026-12-10. Phase 2 final verification passed and approval is confirmed under D039. The owner authorizes its reviewed checkpoint commit and normal push of migration/framer-to-nextjs only. Phase 3 was subsequently authorized and approved separately.

## Confirmed direction and provisional details
Use Next.js with App Router, TypeScript, Tailwind CSS with custom CSS, GSAP as the primary animation library, GSAP ScrollTrigger for scroll-based animations, Lenis for global smooth scrolling, Playwright for verification, and Vercel as the hosting target.
Phase 1 findings and proposed architecture are recorded in docs/migration/PHASE-1-REPORT.md; audit approval is final; package versions remain a Phase 2 decision. GSAP ScrollTrigger and Lenis are confirmed owner decisions. Assess @gsap/react against lifecycle needs; use SplitText only when justified. Lenis is an approved enhancement even if the source uses native scrolling. Do not introduce ScrollSmoother, Locomotive Scroll, or another smooth scrolling library. Avoid unnecessary dependencies.
The App Router foundation is implemented and validated under explicit Phase 2 authorization; owner approval is confirmed after final verification. Do not recreate production homepage/project sections or final motion in this phase. Use npm.cmd and npx.cmd on Windows; do not change the system-wide execution policy.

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

## Owner-approved smooth scrolling requirement
Lenis is the sole global smooth scrolling library; GSAP ScrollTrigger is confirmed. This intentionally enhances the source regardless of its original scrolling engine. No Lenis installation or implementation is allowed in Phase 1.
Plan one reusable App Router provider, one GSAP ticker-driven animation-frame loop, explicit initialization/destruction, and no duplicate instance on navigation or hot reload. Preserve native mobile touch and keyboard scrolling, reduced motion, anchors, back/forward navigation and restoration, nested containers, horizontal gestures, overlays, sticky/pinned behavior, and layout stability. Avoid excessive inertia and input delay.
Phase 2 installs/configures the dependency; Phase 6 completes integration; Phase 7 validates responsive/touch behavior; Phase 9 validates final motion, accessibility, browser coverage, and performance. No ScrollSmoother or Locomotive Scroll.

## Phase 1 evidence and owner decisions
The audit package is finally approved with documented production limitations; the Phase 1 closure prohibited implementation at that time; D036 now authorizes Phase 2 foundation only. Use settled page/viewport evidence over early discovery snapshots; transient blank rendering was resolved and is not a confirmed breakpoint defect. Preserve the 20 valid source paths and separately track the malformed project URL. Owner approved Upcountry overflow/navigation repair in principle and non-disruptive accessibility improvements for later implementation. Material visual changes still need approval. The original 15 Mux exports remain required; iframe review found 13 additional references (28 total: 14 detail videos and 14 preview clips). Original-file identity/count is unverified. Video delivery is explicitly resequenced for initialization and non-video work; preserve the mandatory-video completion/deployment gate. Never reconstruct streams or substitute unrelated footage.
The owner authorized the Phase 1 documentation-only commit/push with message "docs: complete Framer portfolio audit and migration plan". Use the approved baseline storage-review.json and closure inventory; apply scoped exclusions and validate every candidate before staging. Preserve all local references; no deletion is authorized in this review. One inline foreignObject heading snapshot is reference-only HTML-bearing markup, not a standalone production SVG. Consult the animation manifest for measured versus unknown timing; never mark parity verified from static screenshots alone.

## Final-review decisions and readiness
See docs/migration/PHASE-1-READINESS-REPORT.md for the controlling review state. Approved in principle: constrain Upcountry mobile core facts (source width:200% bug), repair malformed project navigation after the owner confirms endpoints, and add visually non-disruptive semantics/labels/keyboard/focus/reduced motion/alt/native-touch improvements. Do not ask again for those approved principles; ask only for unresolved destinations or material visual changes when implementation is authorized.
Exact motion calibration is allowed in Phase 6; existing evidence is adequate for isolated foundation/static layout, not exact motion acceptance. Unresolved rights can be isolated from initialization and resolved before production use. General Sans is closed source under ITF free-use terms; no unapproved redistribution/subsetting. The historical Phase 1 closure restrictions are superseded only for authorized Phase 2 initialization/dependencies/provider/testing. Production fixes, reference deletion and deployment remain prohibited. D039 supersedes the earlier Phase 2 staging/commit/push restriction only for this reviewed checkpoint. No additional smooth-scroll library.

## Final approval and resequenced gates
The owner explicitly resequenced original-video delivery: Phase 2 initialization and non-video-dependent development may proceed after the separate start instruction. All original 15 videos remain mandatory. The 28 Mux references comprise 14 details and 14 previews plus one downloaded showreel; they do not establish 29 distinct masters. Export mapping, original delivery, total original size and production hosting remain unresolved. Do not substitute unrelated footage or permanent screenshot replacements, depend permanently on Mux without approval, mark video-dependent sections complete before integration/validation, or approve deployment with mandatory videos unresolved.
A/B/C storage separation is approved. Reviewed documentation/manifests/reusable tooling are checkpoint candidates; narrowly scoped .gitignore rules exclude local screenshots, recordings, raw evidence, asset candidates and historical generators. Preserve every local reference. A second-location backup is planned but not created; its external destination needs approval. Rights remain unresolved until individually cleared before production use.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Phase 2 foundation authorization
Use src/ App Router with strict TypeScript, pinned stable compatible npm dependencies, Tailwind/PostCSS and ESLint. GSAP, ScrollTrigger, @gsap/react and Lenis are required. Keep server components by default; one browser provider owns the scrolling lifecycle. Playwright tests use the preserved nine-width manifest. No unreviewed font/media copies, permanent Mux dependency, external backup, production homepage/project pages, final motion or deployment under Phase 2 authorization. D039 authorizes the verified Phase 2 commit/push only. Keep the closure record current and stop after the checkpoint.

The owner explicitly approved only gensync@1.0.0-beta.2 and resolve@2.0.0-next.7 as transitive development-tool exceptions (D038). Direct dependencies remain stable/pinned. No broader prerelease dependency approval is implied. ESLint 9 is used for current plugin peer compatibility and its upstream support warning must remain documented.

## Phase 2 final approval
The owner approved Phase 2 in principle subject to the required final verification; those checks passed on 2026-12-10. See docs/migration/PHASE-2-CLOSURE.md. Commit message: feat: initialize Next.js portfolio foundation with GSAP and Lenis. Push only migration/framer-to-nextjs with verified kasaneii credentials; preserve main and ax-support. Phase 3 was separately authorized for shared components and local preview. External deployment-app visibility remains incomplete (HTTP 403); no integration was identified or configured.

## Phase 3 authorization

D041 authorizes verified design tokens, global primitives, shared components, and localhost preview. D042 clears verified OFL fonts with their notices and defers General Sans. D043 clears the portfolio wordmark/logo and booking portrait. Client assets, third-party icons and original videos still require clearance or delivery. D044 approves the Phase 3 visual refinements and authorizes the reviewed checkpoint and a normal push of migration/framer-to-nextjs only. See docs/migration/PHASE-3-CLOSURE.md. Phase 4 requires an explicit start instruction.

## Phase 4A authorization

D045 authorizes only the homepage shell, Hero and Introduction. D046 clears the original gradient and five wide Hero thumbnails for this work. Use the Phase 4A report as the implementation status. Preserve release and motion gates. Phase 4B awaits separate instruction.

## Phase 4B authorization

D047 approves Phase 4A structure and the 320px No-Code Builder wrap. Keep all six approved Hero assets. The Hero remains visually incomplete until Phase 6 verifies its canvas and grain. D048 authorizes Showreel, Work history and Recent works only. Preserve the uncommitted Phase 4A work, original media requirements and Phase 4C review gate.

## Phase 4C authorization

D049 approves Phase 4B structure. D050 authorizes homepage Services, Technology stack and Testimonials only. Preserve the first five sections, approved 320px pill wrap and six approved images. Track unresolved assets in docs/migration/04-ASSET-INVENTORY.md. Hero canvas/grain and motion remain Phase 6. Phase 4C structure and the intentional 375px and 320px testimonial constraints were approved under D051. Preserve the 320px Introduction pill wrap.

## Phase 4D authorization

D052 authorizes Contact CTA, the shared Footer integration, and structural assembly of the ten homepage sections. Carry the inherited desktop transition gap into the Phase 4E investigation. Preserve all original references, asset and motion gates, and the explicit review gate before Phase 4E.

## Phase 4E authorization

D053 records owner acceptance of Phase 4D structure and its reported measurements. D054 authorizes comprehensive homepage QA, evidence-backed static refinements and local validation. Keep final motion in Phase 6 and obtain explicit approval for the Phase 4 Git checkpoint and subsequent work.

## Phase 4 final approval

D055 approves the homepage structure and Phase 4E refinements and authorizes the reviewed Phase 4 checkpoint and normal push of migration/framer-to-nextjs only. Keep the accepted responsive and accessibility adjustments, all outstanding asset gates and Phase 6 motion requirements. Phase 5 requires a separate instruction.

## Phase 5 structural closure

D067 approves Phase 5F and the single Phase 5 checkpoint on migration/framer-to-nextjs. All 20 audited public routes are structurally implemented. Preserve the approved responsive and navigation corrections and the outstanding asset, font, external link and motion requirements in docs/migration/PHASE-5-CLOSURE.md. Phase 6 requires explicit implementation authorization.

## Phase 6 closure

D077 approves the Phase 6 motion checkpoint. Preserve the single Lenis provider at .0775, GSAP ticker synchronization, reduced-motion behavior and interaction fixes in docs/migration/PHASE-6-CLOSURE.md. Preserve the media, rights, hardware and performance gates. Phase 7 awaits explicit instruction.
