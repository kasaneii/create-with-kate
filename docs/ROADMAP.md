# Migration Roadmap

Revised proposal: 20–31 working days total, subject to owner review and the dependencies below. Supersedes the initial 14–21-day planning assumption.
Audit scope: 20 valid pages across eight templates, ten homepage regions, 18 shared patterns and 16 motion families with partial timing uncertainty. Effort ranges below total 20–31 working days; approval waits, original-video delivery, rights/access delays and DNS propagation extend elapsed time. Responsive and accessibility work occurs throughout implementation; dedicated phases consolidate verification.

For every phase: review changes, run applicable checks, update the decision/progress logs, publish a phase report, and obtain approval. Commit only approved changes; push only with explicit authorization. Approval of one phase does not automatically start another.

| Phase | Working-day allowance | Current state |
| --- | --- | --- |
| 0 — Preparation | 0.5 | Completed and approved |
| 1 — Source audit | 2–3 | Completed and finally approved; checkpoint authorized |
| 2 — Initialization | 0.5 | Completed and approved; checkpoint authorized |
| 3 — Design system and global components | 2–3 | Completed, approved and committed (`c1f7e49`, D044) |
| 4 — Homepage | 3–4 | Completed, approved and committed (`ee490dc`, D055) |
| 5 — Inner pages | 3–4 | Completed, approved and committed (`22542a9`, D067); 19 inner pages across seven templates |
| 6 — Animations and interactions | 3–5 | Approved (D077) and committed (`5c755d2`); pushed to the migration branch |
| 7 — Responsive verification | 1.5–2.5 | Not started |
| 8 — SEO, accessibility, performance | 1.5–2.5 | Not started |
| 9 — QA and visual comparison | 2–4.5 | Not started |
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
Checkpoint: Phase 0 approved. The owner separately authorized the named checkpoint commit and migration-branch-only push. Phase 1 is now authorized; its audit must be approved before Phase 2.

## Phase 1 — Existing Framer Website Audit
Dependencies: approved Phase 0 and explicit Phase 1 authorization.
- [x] Enumerate publicly discovered pages, navigation links and observed conditional states; record coverage limits.
- [x] Capture desktop, tablet, mobile, and intermediate-width references.
- [x] Measure typography, colors, spacing, layout, borders, shadows, and breakpoint behavior.
- [x] Inventory assets/fonts, source locations, rights, variants, and independent hosting needs.
- [x] Record observed motion/input states and measured timing; explicitly list unverified sequences, thresholds and reduced-motion coverage.
- [x] Audit metadata, accessibility concerns, integrations, and runtime/backend requirements.
- [x] Assess the stack and propose route/content architecture, plugins, test matrix, tolerances and schedule for review.
Deliverables: source inventory, screenshots/evidence, interaction specifications, asset register, revised blueprint/estimates, Phase 1 report.
Recorded findings include explicit timing, browser, rights and asset limitations; checked audit tasks do not certify implementation readiness. Checkpoint: audit finally approved; storage separation and foundation-first video sequencing explicitly approved. Preserve detailed acceptance decisions and dependent asset/endpoint gates. Complete documentation checkpoint, then wait for the explicit Phase 2 instruction.

## Phase 2 — Next.js Project Initialization
Dependencies: approved audit; separate explicit start instruction; select and pin stack versions. Missing videos, isolated rights and navigation endpoints do not block initialization.
- [x] Initialize Next.js App Router with strict TypeScript in the existing repository.
- [x] Install approved dependencies including Lenis and ScrollTrigger, pin versions and establish the lockfile; configure the future provider interface without prematurely completing Phase 6 motion.
- [x] Configure Tailwind/custom CSS, linting, formatting conventions, and path aliases as justified.
- [x] Establish route/component/content/asset/test directories based on the audit.
- [x] Configure Playwright and meaningful initial validation.
- [x] Verify development startup, type checks, linting, and production build; document real commands.
Deliverables: functioning project foundation, reproducible setup, Phase 2 report.
Checkpoint: final verification passed and Phase 2 is approved. D039 authorizes the reviewed commit/push only. The owner subsequently authorized Phase 3 under D041.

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
- [x] Implement all ten audited homepage sections in the original order.
- [x] Preserve verified copy, links, and layout behavior within Phase 4 scope. Provisional media remains in the asset inventory.
- [x] Add interactive component foundations required by verified behavior.
- [x] Verify semantics, responsive structure, and approved asset loading.
- [x] Compare the page with references and record outstanding motion work.
Deliverables: complete homepage structure and behavior within phase scope, Phase 4 report.
Checkpoint: owner structurally approved Phase 4 (D055). See [Phase 4 closure](migration/PHASE-4-CLOSURE.md). Phase 5 requires explicit authorization.

## Phase 5 — Inner Pages Development
Dependencies: approved prior phases and actual audited route inventory.
- [ ] Implement every audited inner route and relevant state.
- [ ] Reuse components where visual/behavioral requirements match.
- [ ] Populate verified content and media; preserve navigation relationships.
- [ ] Implement route-specific metadata foundations and verified fallback/error behavior.
- [ ] Validate direct visits, internal links, responsive structure, and content completeness.
Deliverables: audited route coverage matrix and implemented inner pages, Phase 5 report.
Checkpoint: approve page coverage; do not invent pages when the audit finds none.

Batch sequence under D056: 5A Work and Case Studies listings; 5B shared detail template and representative details; 5C remaining details; 5D Contact and Resume; 5E Playground; 5F cross-browser QA and closure. The [Phase 5A report](migration/PHASE-5A-REPORT.md) maps all 19 valid inner routes. The owner approved 5A. The [Phase 5B report](migration/PHASE-5B-REPORT.md) records the two representative detail pages and recommended 5C sequence. The [5B.1 refinement](migration/PHASE-5B-REFINEMENT.md) records the corrected typography and documents reuse of the two templates. The owner approved both 5B phases. The [Phase 5C.1 report](migration/PHASE-5C1-REPORT.md) maps the 12 remaining detail routes into three four-route batches. Phase 5C.1 is approved. The [Phase 5C.2 report](migration/PHASE-5C2-REPORT.md) documents the second four Work detail pages. Phase 5C.2 is approved. The [Phase 5C.3 report](migration/PHASE-5C3-REPORT.md) records all 14 project details. Phase 5D activated both owner-approved Work wraparound destinations and implemented Contact and Resume. See the [Phase 5D report](migration/PHASE-5D-REPORT.md). Phase 5D is approved. Phase 5E implements Playground and restores the standalone Résumé footer behavior under D065. The [Phase 5E report](migration/PHASE-5E-REPORT.md) records validation across nine widths and readiness across all 20 audited routes. The owner approved 5E under D066. The [Phase 5F report](migration/PHASE-5F-REPORT.md) records QA and outstanding requirements. Phase 5 is structurally closed under D067. The [closure](migration/PHASE-5-CLOSURE.md) records the authorized checkpoint and the Phase 6 authorization gate.

## Phase 6 — GSAP Animations and Interactions

D069 approves the [6A foundation and motion map](migration/PHASE-6A-REPORT.md). D071 approves [6B](migration/PHASE-6B-REPORT.md) and its [refinement](migration/PHASE-6B-REFINEMENT.md). [6C Showreel, Work History and Recent Works](migration/PHASE-6C-REPORT.md) is approved under D072. [6D remaining homepage motion](migration/PHASE-6D-REPORT.md) is approved under D073. [6E.1 listing motion](migration/PHASE-6E1-REPORT.md) is approved under D074. [6E.2 shared detail motion](migration/PHASE-6E2-REPORT.md) is approved under D075. [6F Contact, Resume and Playground](migration/PHASE-6F-REPORT.md) is approved under D076. [Phase 6G calibration and QA](migration/PHASE-6G-REPORT.md) is approved. [Phase 6 is closed](migration/PHASE-6-CLOSURE.md) under D077. Phase 7 awaits separate approval.

- [x] Scope page and shared effects to their owners with cleanup and reduced-motion handling.
- [x] Integrate Lenis and ScrollTrigger through one provider and ticker.
- [x] Verify media-independent threshold, timing, route, focus, resize and interaction behavior across the approved matrix.

The [closure record](migration/PHASE-6-CLOSURE.md) carries forward A16 playback, fitted effects, physical input and performance gates.

## Proposed adjustments (not approved), 2026-12-18

An assessment-only media and hosting track (proposals P021–P027 in the [decision log](DECISION-LOG.md)) may run alongside Phase 7 and must end in a report before Phase 8: asset gap check, hosting eligibility comparison, object-storage evaluation, video recovery feasibility and international-client readiness scope. No extraction, upload, account, spending or hosting change is authorized. Vercel remains the confirmed target.

## Phase 7 — Responsive Development
Dependencies: implemented routes/interactions and audited breakpoint matrix.
- [ ] Compare desktop, tablet, mobile, and intermediate widths.
- [ ] Correct wrapping, alignment, media sizing, overflow, and navigation states.
- [ ] Validate touch input, orientation, zoom, and content expansion.
- [ ] Verify responsive motion and reduced-motion variants.
- [ ] Capture repeatable comparison evidence for the agreed matrix.
Deliverables: responsive verification matrix, fixes, Phase 7 report.
Checkpoint: approve responsive parity and any explicit exceptions.

Status: [Phase 7A.1](migration/PHASE-7A1-REPORT.md) (shared CTA, Resume navigation, Contact gradient, fixed header) is approved under D080. [Phase 7A.2](migration/PHASE-7A2-REPORT.md) (the /work CTA framing on all 16 project routes, the bottom-edge blur, the Contact footer and the Firefox font weight) is approved under D081 and D082. The [Phase 7A responsive audit](migration/PHASE-7A-REPORT.md) is approved under D083: six corrections, and the Hero 630px minimum retained. Enlarged-text clipping moves to Phase 8 remediation and Phase 9 verification. Physical devices, toolbars, safe areas and the custom cursor move to Phase 7B. [Phase 7B](migration/PHASE-7B-REPORT.md) (page-wide source pointer dot, keyboard and scrollbar input during the Lenis glide, Resume touch hovers, viewport and performance audit, device checklist) is approved under D084 and D085, including its closure batch (Resume work-card arrow, final validation); device checks are pending for Phase 7C. [Phase 7C.1](migration/PHASE-7C1-REPORT.md) (Playground viewport and gestures, menu rotation shift, WebKit drag selection, owner device checklist) is approved under D086. **Phase 7 is closed under D087** ([closure](migration/PHASE-7-CLOSURE.md)): responsive and interaction implementation complete; browser-emulated validation passed; physical-device validation deferred to Phase 9.

## Phase 7D — Framer Asset Recovery and Integration
Status: read-only discovery and planning audit authorized under D087. Recovery, downloads, video work, the external backup and integration each need separate owner approval.
- [x] Reconcile every original asset on the 20 routes against the preserved references and current placements (Phase 7D discovery and 7D.1 reconciliation; approved under D089).
- [x] Video recovery proposal for the 15 mandatory originals and 28 Mux references (owner exports still required).
- [x] Reference backup to an approved destination with SHA-256 and restore verification (local, D088). A second copy on an external disk is outstanding.
- [x] Master asset archive outside the repository, the nine missing assets recovered for archival, portable tools, and the Phosphor icons integrated (Phase 7D.2, D089; approved and closed under D090 with the final hover and colour corrections).
- [x] Image and artwork optimization and integration (Phase 7D.3, D091; approved and closed under D092): 236 assets render from pre-built local derivatives (674 files, 40.56 MB), no runtime image optimizer. Videos and fonts remain separate gates.
- [ ] Video recovery (Phase 7D.4): prepared only ([readiness](migration/PHASE-7D4-VIDEO-READINESS.md)); needs owner exports or a decision, and its own instruction. Phase 7D.4A (D093): showreel candidates encoded and archived, integration proposed, export checklist ready ([report](migration/PHASE-7D4A-REPORT.md)); approved under D094.
- [x] Homepage showreel integration (Phase 7D.4B, D094; approved and closed under D095): native lazy video, 1080p/720p with a reduced-data choice, a frame-72 poster ([report](migration/PHASE-7D4B-REPORT.md)), committed as "feat: integrate optimized responsive homepage showreel".
- [ ] Mux video recovery (Phase 7D.4C): authorized under D095 (28 videos from public streams, no access bypass, masters validated, no bulk encoding or integration); waits for the detailed instruction.
- [ ] **Required (D095):** a complete full-suite re-run (all specs, three engines, development and production) in Phase 7D.7 and again in Phase 9.
- [ ] Approved optimization and integration of rights-cleared images, fonts, documents and videos, with untouched masters kept separately.

## Phase 8 — SEO, Accessibility and Performance Optimization
Dependencies: stable routes, content, and interactions.
- [ ] Finalize verified metadata, canonical URLs, social previews, sitemap/robots needs, and redirects.
- [ ] Audit semantics, labels, headings, keyboard navigation, focus, alternatives, and contrast.
- [ ] Resolve agreed accessibility issues and document approved parity exceptions.
- [ ] Measure loading, media/font delivery, layout shift, and client script impact.
- [ ] **Required (D095):** an accessible pause/play control for the showreel for all visitors (WCAG 2.2.2): mouse, touch and keyboard; accessible name and visible focus; preserves explicit pauses; discoverable; no layout shift; no interference with the expansion; matches the design system. Audit all other automatically moving or looping content too.
- [ ] Evaluate whether a lower-bandwidth showreel rendition is needed for links below about 2 Mb/s (D095; 720p stalls at 1.6 Mb/s).
- [ ] Optimize within the approved visual/functional requirements and confirm production build.
Deliverables: SEO/accessibility/performance findings, measured results, Phase 8 report.
Checkpoint: approve optimization results and release criteria before final QA.

## Phase 9 — Quality Assurance and Visual Comparison
Dependencies: completed implementation and approved optimization criteria.
- [ ] **Required gate (D087):** complete the physical-device checklist in [Phase 7 closure section 4](migration/PHASE-7-CLOSURE.md#4-phase-9-required-gate-physical-device-validation-deferred-under-d087) on iPhone Safari, Android, tablet and hybrid devices against a production build; none is passed yet.
- [ ] Re-check the three intermittent Firefox risks (D082 font request, D084 resize read, D087 provider-harness click).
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
Hosting direction (D095): Cloudflare Pages + Cloudflare R2 preferred, subject to the verification list in the [Phase 7D.4B report, section 12.5](migration/PHASE-7D4B-REPORT.md); Vercel Pro is the fallback. The phase title is kept for history.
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

## Owner-approved smooth scrolling requirement
Lenis is the sole global smooth scrolling library; GSAP ScrollTrigger is confirmed. This intentionally enhances the source regardless of its original scrolling engine. No Lenis installation or implementation is allowed in Phase 1.
Plan one reusable App Router provider, one GSAP ticker-driven animation-frame loop, explicit initialization/destruction, and no duplicate instance on navigation or hot reload. Preserve native mobile touch and keyboard scrolling, reduced motion, anchors, back/forward navigation and restoration, nested containers, horizontal gestures, overlays, sticky/pinned behavior, and layout stability. Avoid excessive inertia and input delay.
Phase 2 installs/configures the dependency; Phase 6 completes integration; Phase 7 validates responsive/touch behavior; Phase 9 validates final motion, accessibility, browser coverage, and performance. No ScrollSmoother or Locomotive Scroll.

## Audit scope, complexity and dependencies
[Route inventory](migration/route-inventory.md): home, work listing, 11 work details, case listing, three case details, resume, contact, playground. [Components](migration/component-inventory.md): 18 recurring patterns; [motion](migration/animation-inventory.md): 16 families, with high effort in hero/loader calibration, showreel/sticky composition, technology lettering, route transitions and playground gesture isolation. Breakpoints: 810/1728, nested 1200. References: 567 matrix plus 53 interaction screenshots.

The increase from the initial estimate reflects 20 routes, independent video migration, a distinct resume/playground, exact typography/crops, gesture/history coordination and remaining motion calibration. Shared templates reduce duplication; no schedule is guaranteed. Later dependent requirements: original exports/mapping for the initial 15 and 13 additional playback references, font/client asset rights, approved-in-principle source-defect repairs with unresolved endpoints, and pending SEO/contact destinations, backup destination and later hosting eligibility. Asset availability can change the schedule. Phases 7 and 9 include the explicitly required Lenis touch, keyboard, reduced-motion, anchor/history, nested/overlay, sticky and cross-browser checks.

## Final review refinement — 2026-12-10
Remaining Phase 2–11 allowance is 17.5–27.5 working days (20–31 total including Phase 0/1 planning allowances). Shared templates cover 11 work details and three case details; resume/playground remain distinct. Media scope is 14 detail and 14 preview references plus one showreel. Missing original sizes/encoding work may alter effort; delivery/rights/approval waits extend elapsed time.
Phase 3: approved accessible primitives and font provenance. Phase 5: Upcountry width correction and owner-confirmed endpoint links. Phase 6: exact calibration allowed, including targeted evidence for five uncertain families; one Lenis/GSAP ticker. Phase 7: overflow/boundary/touch/sticky/horizontal checks. Phase 8–9: complete rights-safe assets, semantic/focus/reduced-motion and parity QA. Phase 10: recheck current platform limits and keep audit artifacts out of deployment.
Audit approval and video gate resequencing are final. Rights, video delivery and navigation endpoints can be isolated from initialization. The explicit Phase 2 start instruction has been received (D036). Phase 2 review passed; Phase 3 received its separate start instruction. Phase 4E was separately authorized under D054 and requires owner review before the Phase 4 checkpoint. [Final readiness report](migration/PHASE-1-READINESS-REPORT.md) is the controlling status; no phase starts automatically.

Phase 3 is approved with asset-dependent components provisional. See the [Phase 3 closure](migration/PHASE-3-CLOSURE.md). Phase 4 is ready for a separate start instruction.
