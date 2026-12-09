# Migration Roadmap

Planning target: 14–21 working days, provisional and subject to Phase 1 findings.
No exact page, component, asset, or animation counts are assumed. Effort ranges below total 14–21 working days; approval waits, external access delays, and DNS propagation may extend elapsed time. Responsive and accessibility work occurs throughout implementation; dedicated phases consolidate verification.

For every phase: review changes, run applicable checks, update the decision/progress logs, publish a phase report, and obtain approval. Commit only approved changes; push only with explicit authorization. Approval of one phase does not automatically start another.

| Phase | Working-day allowance | Current state |
| --- | --- | --- |
| 0 — Preparation | 0.5 | Completed and approved |
| 1 — Source audit | 2–3 | Not started |
| 2 — Initialization | 0.5 | Not started |
| 3 — Design system and global components | 1.5–2 | Not started |
| 4 — Homepage | 2–3 | Not started |
| 5 — Inner pages | 2–3 | Not started; scope unknown |
| 6 — Animations and interactions | 1.5–2.5 | Not started |
| 7 — Responsive verification | 1–1.5 | Not started |
| 8 — SEO, accessibility, performance | 1–1.5 | Not started |
| 9 — QA and visual comparison | 1–2 | Not started |
| 10 — Deployment/domain migration | 0.5–1 | Not started |
| 11 — Post-launch verification | 0.5 | Not started |

## Phase 0 — Project Preparation
Dependencies: existing repository, local access, personal GitHub authentication, explicit revised cleanup authorization.
- [x] Verify tools, repository root, remote, history, and working-tree inventory.
- [x] Authenticate kasaneii independently of Git authorship; retain ax-support as CLI default.
- [x] Configure repository-local identity and credential selection; verify write permission without a push.
- [x] Compare live remote and local baseline; check history integrity.
- [x] Record baseline; honor waiver of legacy backups.
- [x] Create migration branch and remove only authorized legacy paths.
- [x] Create instructions, blueprint, roadmap, decision log, progress tracker, report, and .gitignore.
- [x] Validate final scope, documentation, history, authentication, and Git status.
- [x] Obtain owner approval of completed Phase 0 deliverables (2026-12-09).
Deliverables: documentation-only migration working tree and [Phase 0 report](migration/PHASE-0-REPORT.md).
Checkpoint: Phase 0 approved. The owner separately authorized the named checkpoint commit and migration-branch-only push. Phase 1 remains pending the next instruction.

## Phase 1 — Existing Framer Website Audit
Dependencies: approved Phase 0 and explicit Phase 1 authorization.
- [ ] Enumerate all pages, navigation paths, external links, and conditional states.
- [ ] Capture desktop, tablet, mobile, and intermediate-width references.
- [ ] Measure typography, colors, spacing, layout, borders, shadows, and breakpoint behavior.
- [ ] Inventory assets/fonts, source locations, rights, variants, and independent hosting needs.
- [ ] Record motion timing, triggers, scroll behavior, hover/touch states, reduced-motion behavior, and forms if present.
- [ ] Audit metadata, accessibility concerns, integrations, and runtime/backend requirements.
- [ ] Validate stack/plugins, route/content architecture, test matrix, tolerances, and schedule.
Deliverables: source inventory, screenshots/evidence, interaction specifications, asset register, revised blueprint/estimates, Phase 1 report.
Checkpoint: approve audited specification and unresolved design/accessibility decisions before initialization.

## Phase 2 — Next.js Project Initialization
Dependencies: approved audit and stack/versions.
- [ ] Initialize Next.js App Router with strict TypeScript in the existing repository.
- [ ] Install only approved dependencies and establish the lockfile.
- [ ] Configure Tailwind/custom CSS, linting, formatting conventions, and path aliases as justified.
- [ ] Establish route/component/content/asset/test directories based on the audit.
- [ ] Configure Playwright and meaningful initial validation.
- [ ] Verify development startup, type checks, linting, and production build; document real commands.
Deliverables: functioning project foundation, reproducible setup, Phase 2 report.
Checkpoint: approve foundation before implementing global UI.

## Phase 3 — Design System and Global Components
Dependencies: approved initialization and measured design specifications.
- [ ] Add verified fonts, color/spacing/type tokens, and global styles.
- [ ] Build verified global navigation, footer, containers, and repeated controls.
- [ ] Implement shared responsive behavior and keyboard/focus semantics.
- [ ] Verify theme/state variants only where present in the source.
- [ ] Compare global components against references at agreed widths.
Deliverables: verified shared UI and token documentation, Phase 3 report.
Checkpoint: approve global visual foundations before page assembly.

## Phase 4 — Homepage Development
Dependencies: approved shared UI and homepage specification.
- [ ] Implement all audited homepage sections in the original order.
- [ ] Preserve copy, links, media, and layout behavior.
- [ ] Add interactive component foundations required by verified behavior.
- [ ] Verify semantics, responsive structure, and asset loading.
- [ ] Compare the page with references and record outstanding motion work.
Deliverables: complete homepage structure and behavior within phase scope, Phase 4 report.
Checkpoint: approve homepage implementation and tracked outstanding effects.

## Phase 5 — Inner Pages Development
Dependencies: approved prior phases and actual audited route inventory.
- [ ] Implement every audited inner route and relevant state.
- [ ] Reuse components where visual/behavioral requirements match.
- [ ] Populate verified content and media; preserve navigation relationships.
- [ ] Implement route-specific metadata foundations and verified fallback/error behavior.
- [ ] Validate direct visits, internal links, responsive structure, and content completeness.
Deliverables: audited route coverage matrix and implemented inner pages, Phase 5 report.
Checkpoint: approve page coverage; do not invent pages when the audit finds none.

## Phase 6 — GSAP Animations and Interactions
Dependencies: approved page foundations and measured interaction specifications.
- [ ] Implement verified effects with scoped ownership and lifecycle cleanup.
- [ ] Add ScrollTrigger, SplitText, or other approved integrations only where needed.
- [ ] Validate thresholds, timing, easing, sequence, hover/touch, scroll, and resize behavior.
- [ ] Provide reduced-motion behavior without hiding required content.
- [ ] Test route navigation, remounts, focus, and cleanup for leaks or duplicate effects.
Deliverables: completed interaction inventory with verification evidence, Phase 6 report.
Checkpoint: approve functional and motion parity before responsive consolidation.

## Phase 7 — Responsive Development
Dependencies: implemented routes/interactions and audited breakpoint matrix.
- [ ] Compare desktop, tablet, mobile, and intermediate widths.
- [ ] Correct wrapping, alignment, media sizing, overflow, and navigation states.
- [ ] Validate touch input, orientation, zoom, and content expansion.
- [ ] Verify responsive motion and reduced-motion variants.
- [ ] Capture repeatable comparison evidence for the agreed matrix.
Deliverables: responsive verification matrix, fixes, Phase 7 report.
Checkpoint: approve responsive parity and any explicit exceptions.

## Phase 8 — SEO, Accessibility and Performance Optimization
Dependencies: stable routes, content, and interactions.
- [ ] Finalize verified metadata, canonical URLs, social previews, sitemap/robots needs, and redirects.
- [ ] Audit semantics, labels, headings, keyboard navigation, focus, alternatives, and contrast.
- [ ] Resolve agreed accessibility issues and document approved parity exceptions.
- [ ] Measure loading, media/font delivery, layout shift, and client script impact.
- [ ] Optimize within the approved visual/functional requirements and confirm production build.
Deliverables: SEO/accessibility/performance findings, measured results, Phase 8 report.
Checkpoint: approve optimization results and release criteria before final QA.

## Phase 9 — Quality Assurance and Visual Comparison
Dependencies: completed implementation and approved optimization criteria.
- [ ] Run production build, type/lint checks, and relevant Playwright scenarios.
- [ ] Compare every route/state across the agreed browser/viewport matrix.
- [ ] Validate links, forms/integrations if present, media, reduced motion, and console/network behavior.
- [ ] Confirm no required Framer runtime or asset-host dependency remains.
- [ ] Resolve release blockers and obtain explicit acceptance of remaining deviations.
- [ ] Prepare release, rollback, and domain migration checklists.
Deliverables: final QA evidence, defect disposition, release candidate, Phase 9 report.
Checkpoint: owner signs off final QA; merge, deployment, and DNS require explicit authorization.

## Phase 10 — Vercel Deployment and Domain Migration
Dependencies: approved final QA and explicit hosting, merge/deployment, and DNS authorization.
- [ ] Verify plan eligibility/cost and approved repository/build/environment settings.
- [ ] Configure authorized preview/production deployment and confirm build output.
- [ ] Document current domain/DNS state and rollback before changes.
- [ ] Perform authorized domain cutover; verify HTTPS, redirects, canonical host, and indexing behavior.
- [ ] Smoke-test production and retain the rollback option.
Deliverables: approved production deployment, domain verification, rollback record, Phase 10 report.
Checkpoint: approve launch verification; do not cancel Framer automatically.

## Phase 11 — Post-Launch Verification and Project Closure
Dependencies: approved launch with production access.
- [ ] Recheck production routes, assets, interactions, forms if any, and responsive behavior.
- [ ] Verify domain/certificate, redirect, metadata, and monitoring observations.
- [ ] Address regressions and document residual issues and maintenance needs.
- [ ] Complete handover and update final documentation/approval records.
- [ ] Obtain explicit closure approval; discuss Framer retirement only if requested.
Deliverables: post-launch verification evidence, handover, Phase 11 report.
Checkpoint: owner accepts project completion.
