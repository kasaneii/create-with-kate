# Decision Log

Dates use Asia/Manila. Confirmed direction does not waive phase, commit, push, merge, or deployment approvals.

| ID | Date | Decision | Rationale | Status | Dependencies | Approval status |
| --- | --- | --- | --- | --- | --- | --- |
| D001 | 2026-12-09 | Reuse kasaneii/create-with-kate | Keep existing repository and continuity | Confirmed | Correct origin | Owner instructed |
| D002 | 2026-12-09 | Use C:\Users\Pearzel\Documents\GitHub\create-with-kate only | Separate personal and work files | Confirmed | Filesystem permission | Owner instructed |
| D003 | 2026-12-09 | Replace legacy application; discard seven modified and fourteen untracked files without backup | Legacy work no longer needed | Executed | Root/auth/sync verification | Explicit revised authorization |
| D004 | 2026-12-09 | Preserve .git, history, remote, and main baseline | Keep committed recovery path | Confirmed and verified | Baseline 0bada3c | Owner instructed |
| D005 | 2026-12-09 | Framer website is the source of truth; no redesign | Preserve 1:1 appearance and behavior | Confirmed | Phase 1 evidence | Owner instructed |
| D006 | 2026-12-09 | Target Next.js App Router and strict TypeScript | Approved framework/language direction | Confirmed direction | Audit and Phase 2 approval | Owner instructed; versions pending |
| D007 | 2026-12-09 | Use Tailwind CSS and custom CSS | Approved styling direction | Confirmed direction | Measured source design | Owner instructed |
| D008 | 2026-12-09 | GSAP is the primary animation library | Approved motion direction | Confirmed direction | Audited interactions | Owner instructed |
| D009 | 2026-12-09 | Use Playwright for visual/functional verification | Repeatable parity checks | Confirmed direction | Phase 2 setup and audit matrix | Owner instructed |
| D010 | 2026-12-09 | Target Vercel for hosting | Approved hosting target | Confirmed target only | Plan eligibility, final QA, deployment approval | Owner instructed; setup unauthorized |
| D011 | 2026-12-09 | Retain katepearzel.com | Preserve existing public domain | Confirmed target only | Approved DNS cutover | Owner instructed; DNS changes unauthorized |
| D012 | 2026-12-09 | Require phase-by-phase approval | Prevent unauthorized scope progression | Confirmed | Phase reports | Owner instructed |
| D013 | 2026-12-09 | No backup branch or external legacy backup | Revised instruction supersedes initial backup requirements | Executed waiver | Committed baseline retained | Explicit revised authorization |
| D014 | 2026-12-09 | Use migration/framer-to-nextjs; preserve main until approved final QA/merge | Isolate replacement work | Executed | Verified common baseline | Owner instructed |
| D015 | 2026-12-09 | Pin repository Git credentials to kasaneii; keep ax-support active in CLI | Separate personal authentication from work defaults | Implemented and verified | Both accounts in credential store | Owner instructed |
| D016 | 2026-12-09 | Set Git author only in repository-local config | Correct authorship without changing work repositories | Implemented | Local .git/config | Owner instructed |
| D017 | 2026-12-09 | Use npm.cmd/npx.cmd on Windows | Avoid blocked PowerShell launchers | Confirmed | Existing Node/npm installation | Owner instructed |
| D018 | 2026-12-09 | Preparation performed without commits/pushes; deployment, initialization, dependencies, and Phase 1 remain prohibited | Respect phase boundaries | Commit/push restriction superseded only for D019 checkpoint | Separate authorization for all other work | Owner instructed |
| D019 | 2026-12-09 | Phase 0 completed and approved; commit reviewed cleanup/docs with "chore: prepare repository for Framer portfolio migration" and push only migration/framer-to-nextjs using kasaneii | Establish an approved Git checkpoint | Approved for execution | Final diff, sensitive-content, integrity, authentication, and deployment-trigger review | Explicit owner authorization; no main change or Phase 1 start |
| P001 | 2026-12-09 | Prefer static generation/server components with narrow client boundaries | Reduce runtime complexity while supporting interaction | Provisional | Source audit | Pending architecture review |
| P002 | 2026-12-09 | Prefer typed local content; add CMS only if justified | Keep portfolio maintenance proportionate | Provisional | Content/editing requirements | Pending audit |
| P003 | 2026-12-09 | Use @gsap/react and ScrollTrigger where appropriate; SplitText only if needed | Match verified effects with managed lifecycle | Provisional | Motion inventory | Pending audit validation |
| P004 | 2026-12-09 | Prior conditional Lenis recommendation | Historical planning assumption | Superseded by D020 | None | Owner explicitly superseded |
| P005 | 2026-12-09 | Proposed app/components/content/lib/public/tests structure | Organize future implementation | Provisional | Actual routes/data/UI | Pending audit |
| P006 | 2026-12-09 | Target 14–21 working days | Initial planning allowance | Superseded by P011 audit proposal | Audit scope and approvals | Planning target only |
| P007 | 2026-12-09 | Audit comparison criteria and browser matrix | Multi-metric parity assessment | Proposed in Phase 1 plan | Owner review; no parity result yet | Pending |
| P008 | 2026-12-09 | Verify Vercel plan eligibility before promising zero recurring cost | Hosting suitability is not established | Unresolved | Predeployment review | Pending |

## Additional owner authorization
| ID | Date | Decision | Rationale | Status | Dependencies | Approval status |
| --- | --- | --- | --- | --- | --- | --- |
| D020 | 2026-12-09 | Lenis is the confirmed global smooth scrolling library; GSAP ScrollTrigger is confirmed | Owner-approved enhancement regardless of original scroll engine | Confirmed; supersedes P004 and every optional-Lenis instruction | Audit configuration planning; Phase 2 setup; Phase 6 integration; Phases 7/9 QA | Explicit owner decision |
| D021 | 2026-12-09 | Begin Phase 1 rendered-site audit and local references/documentation | Approved Phase 0 checkpoint is established | Authorized; no implementation, commit, push, or Phase 2 | Audit scope and final owner review | Explicit owner authorization |

## Phase 1 decisions and review proposals
| ID | Date | Decision | Status / approval |
| --- | --- | --- | --- |
| D022 | 2026-12-09 | Treat genuine responsive blank states as source defects and propose fixes | Owner confirmed; later settled rechecks did not reproduce the suspected blank breakpoint defect |
| D023 | 2026-12-09 | Record all 15 Mux original exports as required before implementation | Mandatory originals retained; initial sequencing superseded by D031; no stream reconstruction |
| P009 | 2026-12-09 | Static 20-route structure, typed content, eight templates, narrow client boundaries | Proposed; supersedes unknown scope in P001/P002/P005 |
| P010 | 2026-12-09 | Source-defect/accessibility/SEO proposals | Partially approved by D025/D026; endpoint destinations, SEO and materially visual changes still pending |
| P011 | 2026-12-09 | Revise planning allowance to 20–31 working days with dependencies | Proposed; supersedes P006 estimate on approval |
| P012 | 2026-12-09 | Review ~742 MB local binary references before any staging; decide storage separately | Resolved by D032; no LFS/external storage configured |
| P013 | 2026-12-09 | Lenis starting lerp .1, native touch, one GSAP ticker, explicit router/anchor/history coordination | Proposed tuning/architecture under confirmed D020; no implementation |
| P014 | 2026-12-09 | Multi-metric visual acceptance thresholds and controlled dynamic states | Proposed in 05-IMPLEMENTATION-PLAN.md; owner review pending |

Initial Phase 1 deliverables were ready for review with documented limitations. The owner subsequently gave conditional approval under D024; no commit/push or Phase 2 authorization. D019 checkpoint was completed at e3dd687dd565de572a905ddcf2f33683b358eeca; main remains 0bada3c.

P010 includes the confirmed Upcountry case-study horizontal overflow at five tablet/mobile widths. Proposed correction: constrain project-facts layout and wrapping while preserving content; no global clipping. Evidence: migration/evidence/responsive-overflow.json. Repair principle approved under D025; implementation remains pending.

## Final owner review — 2026-12-10
| ID | Decision | Status |
| --- | --- | --- |
| D024 | Phase 1 conditionally approved, subject to final review/decisions; do not start Phase 2 | Historical; final approval supersedes conditional status under D030 |
| D025 | Fix Upcountry mobile overflow and broken project navigation in principle; preserve design | Owner confirmed; implement later; endpoint destinations require confirmation |
| D026 | Non-disruptive semantic/label/keyboard/focus/reduced-motion/alt/native-touch accessibility improvements | Owner confirmed; material appearance changes require separate approval |
| D027 | Exact motion calibration may be completed in Phase 6 if references suffice | Owner confirmed; references suffice for foundation/static layout, not exact motion parity |
| D028 | Isolate unresolved rights issues where possible rather than unnecessarily blocking initialization | Owner instructed; clear before production use |
| D029 | Preserve local references; prepare A/B/C storage/backup proposal without deletion, staging or storage configuration | Owner instructed |
| P015 | Correct media inventory to 28 Mux IDs (14 detail, 14 preview) plus downloaded showreel | Verified audit correction; original identity/export mapping and additional 13 owner requirements pending |
| P016 | A documentation/manifests/reusable scripts in Git; B local references; C production candidates reviewed individually | Approved under D032; baseline in storage-review.json; scoped exclusions applied at closure |
| P017 | Permit isolated foundation before media delivery, with dependent media gates later | Explicitly approved under D031; separate Phase 2 start instruction still required |
| P018 | General Sans official unmodified-kit/self-hosting workflow; avoid unapproved public raw-font redistribution | License review finding; exact file/provenance workflow pending |

The initial 15-stream count was incomplete because iframe players were not captured in the first inventory. Keep prior evidence as history and use video-inventory.json for current scope. All original 15 remain required; no replacement/substitution is authorized. The 13 additional playback IDs may or may not represent distinct master originals; do not invent that mapping.

## Final approval and checkpoint authorization - 2026-12-10

| ID | Decision | Status |
| --- | --- | --- |
| D030 | Phase 1 audit finally approved and closed; commit reviewed docs/manifests/reusable tooling/ignore rules with "docs: complete Framer portfolio audit and migration plan"; push only migration/framer-to-nextjs using kasaneii | Explicit owner authorization; supersedes conditional status D024 and prior Phase 1 commit/push prohibition |
| D031 | Original-video delivery explicitly resequenced for Phase 2 initialization and non-video-dependent work | Approved; original 15 mandatory; no permanent substitutes or unapproved Mux dependency; unresolved originals block video completion and deployment |
| D032 | A/B/C separation approved against baseline A66/7,411,803 B894/742,881,029 C356/187,520,774 | Reviewed A candidates only in Git; B/C preserved/excluded; machine-specific or historical generators excluded; external backup destination still needs approval |
| D033 | Endpoint confirmation deferred until before affected navigation/inner-page implementation | Not a Phase 2 blocker; no invented destination |
| D034 | Motion references sufficient for foundation/layout; exact parity calibrated in Phase 6; Lenis mandatory | Approved; implementation remains pending |
| D035 | Stop after Phase 1 checkpoint; wait for separate Phase 2 start instruction | No initialization, dependencies, components, animations, deployment or DNS changes |

D025/D026 responsive and accessibility deviations are reaffirmed, not implemented. Rights remain isolated and unresolved before production use. The revised Phase 0-11 estimates remain planning allowances, not delivery guarantees.

## Phase 2 authorization - 2026-12-10

| ID | Decision | Status |
| --- | --- | --- |
| D036 | Begin Phase 2 Tasks 2.1-2.7: Next App Router/src/strict TypeScript/npm/Tailwind/ESLint, required GSAP/@gsap/react/Lenis foundation, local browser testing and docs | Explicit owner authorization; supersedes wait-for-Phase-2 wording only |
| D037 | No Phase 2 stage/commit/push, portfolio pages/final motion, unapproved assets, external backup, Vercel/DNS/deployment or Phase 3 | Owner restriction; stop after closure report |
| P019 | Pin TypeScript 6.0.3 and ESLint 9.39.5 for current Next/plugin peer compatibility; newer TS7/ESLint10 incompatible with current peers | Verified package metadata; ESLint9 support warning documented; audit reports no vulnerability at installation |
| P020 | One Lenis provider/GSAP ticker; provisional lerp .1, native touch/reduced-motion, Next/browser restoration ownership | Foundation under approved architecture; final tuning remains Phase 6 |
| D038 | Retain gensync@1.0.0-beta.2 and resolve@2.0.0-next.7, required transitively by the stable Next ESLint toolchain | Explicit owner approval on 2026-12-10; development-only exception, no broader prerelease authorization; absent from production output |

## Phase 2 final approval and checkpoint - 2026-12-10

| ID | Decision | Status |
| --- | --- | --- |
| D039 | Approve Phase 2 after final dependency, browser, preservation, animation, build and Git checks; commit with feat: initialize Next.js portfolio foundation with GSAP and Lenis and normally push only migration/framer-to-nextjs using kasaneii | Explicit owner authorization; final required checks passed; supersedes D037 only for reviewed Phase 2 staging/commit/push |
| D040 | Stop after Phase 2 checkpoint; Phase 3 requires a separate explicit instruction | No design system, portfolio pages/final animation, unapproved assets, Vercel/deployment/DNS or Framer cancellation |

D038 remains restricted to the same two development-only transitive packages. ESLint 9 is EOL; upgrade the compatible Next ESLint/plugin set together when all installed peer constraints accept a supported ESLint release, validate without force/peer overrides, and review the change separately. Videos/mapping/hosting, rights/fonts, both navigation endpoints, external backup, final motion and external deployment-integration visibility remain open.

## Phase 3 decisions, 2026-12-11

| ID | Decision | Boundaries |
| --- | --- | --- |
| D041 | Owner authorizes Phase 3 design system, globals, component gallery and verification | Local preview only. Phase 3 review precedes any checkpoint or Phase 4. |
| D042 | Owner approves verified OFL families with original file provenance and license notices | General Sans deferred until an authorized official kit is available. |
| D043 | Owner confirms rights for the portfolio wordmark/logo and booking portrait | Client imagery, other icons and videos remain pending. |

| D044 | Owner approves Phase 3 and the verified 1200px footer transition, tile geometry, header and navigation measurements | Commit and normally push only the migration branch. General Sans waits for the resume email button and a licensed kit, third-party icons wait for clearance, and media components remain provisional. Keep the mandatory 15 original videos at the release gate and exact motion in Phase 6. Phase 4 needs separate authorization. |

## Phase 4A decisions, 2026-12-11

| ID | Decision | Boundaries |
| --- | --- | --- |
| D045 | Owner authorizes homepage shell, Hero and Introduction | Preview and evaluate locally. Phase 4B needs separate instruction. |
| D046 | Owner confirms reuse rights for asset-003 and hero thumbnails asset-006, asset-054, asset-055, asset-056 and asset-057 | Keep the original bytes and record provenance. Other homepage imagery, the grain texture, icons and video still follow existing gates. |

## Phase 4B decisions, 2026-12-11

| ID | Decision | Boundaries |
| --- | --- | --- |
| D047 | Owner approves Phase 4A structure, reported geometry and 320px pill wrap | Preserve the six approved images. Hero visual closure remains open; canvas/grain appearance and motion are Phase 6. |
| D048 | Owner authorizes Phase 4B: Showreel, Work history and Recent works | Carry forward the uncommitted Phase 4A tree. Release media rules remain. Wait for separate Phase 4C instruction. |

## Phase 4C decisions, 2026-12-11

| ID | Decision | Boundaries |
| --- | --- | --- |
| D049 | Owner approves Phase 4B structure and reported 0.22 CSS px geometry | Preserve all first five sections and the approved 320px pill wrap. Existing media deferrals and Hero Phase 6 requirements carry forward. |
| D050 | Owner authorizes Services, Technology stack and Testimonials | Preserve the uncommitted tree. Maintain the existing asset inventory. Phase 4D requires separate instruction. |

## Phase 4D decisions, 2026-12-11

| ID | Decision | Consequence |
| --- | --- | --- |
| D051 | Owner approves Phase 4C structure, Services/Technology geometry within 0.55 CSS px, Testimonials within 0.58 CSS px at 390px and above, and the 375px/320px testimonial constraints | Preserve both testimonial constraints and the 320px No-Code Builder wrap. Investigate the inherited desktop transition gap in Phase 4E. All outstanding media and motion requirements remain. |
| D052 | Owner authorizes Contact CTA, Footer integration and ten-section homepage assembly | Continue the current uncommitted migration work. Run targeted Chromium and nine-width geometry checks. Phase 4E, inner pages and final motion require their existing authorization gates. |

## Phase 4E decisions, 2026-12-11

| ID | Decision | Consequence |
| --- | --- | --- |
| D053 | Owner accepts Phase 4D structure and the reported geometry within 0.391 CSS px | Preserve approved assets, shared header and Footer geometry, 320px pill wrap and 375px/320px testimonial adjustments. |
| D054 | Owner authorizes comprehensive Phase 4E QA and evidence-based static corrections | Review nine-width geometry and full-page evidence, validate in Chromium, Firefox and WebKit, and preserve the original references and motion architecture. Phase 5 and the Phase 4 Git checkpoint await explicit approval. |

## Phase 4 final approval, 2026-12-11

| ID | Decision | Consequence |
| --- | --- | --- |
| D055 | Owner approves the ten-section homepage and Phase 4E refinements and authorizes the Phase 4 checkpoint | Accept the reported geometry, desktop ticker restoration, Services alignment, Showreel clipping correction and accessibility improvements. Preserve approved narrow reflow, provisional assets, all 15 mandatory original videos and Phase 6 motion requirements. Commit with the specified message and push only migration/framer-to-nextjs as kasaneii. Phase 5 waits for explicit instruction. |

## Phase 5A decisions, 2026-12-12

| ID | Decision | Consequence |
| --- | --- | --- |
| D056 | Owner authorizes Work and Case Studies listings and the Phase 5A-5F batch sequence | Implement listings only, preserve the Phase 4 checkpoint and motion architecture, use the settled audit for responsive behavior, preserve exact detail destinations and defer unapproved media. Phase 5B requires separate approval. |

## Phase 5B decisions, 2026-12-12

| ID | Decision | Consequence |
| --- | --- | --- |
| D057 | Owner approves Phase 5A structure and the nine-width geometry within 0.57 CSS px | Preserve the 14 cards, their original order and exact links, the responsive blank-state correction, all 11 Work cards in HTML, and the approved homepage. Project imagery and previews remain provisional. All 15 original videos remain mandatory. |
| D058 | Owner authorizes the shared project detail template, Alex Carter and Upcountry Manpower Agency | Preserve the audited Work and case-study layouts, correct Upcountry's mobile overflow at its facts container, and retain the two unresolved Work endpoints. Keep media and exact motion provisional. Phase 5C requires separate approval. |
| D059 | Owner conditionally approves Phase 5B structure and authorizes the typography refinement only | Accept Upcountry's 390px document width and preserve the facts, title and media geometry, audited navigation, Phase 6 motion scope and all provisional media requirements. Phase 5C and Git operations require separate authorization. |

## Phase 5C.1 decisions, 2026-12-12

| ID | Decision | Consequence |
| --- | --- | --- |
| D060 | Owner approves Phase 5B and Phase 5B.1 and authorizes the first four remaining project details | Preserve all 63 measured line breaks, the 0.55px Alex Carter and 0.47px Upcountry geometry results, equal-height rows, balanced outcomes, corrected lead tracking and the Upcountry width fix. Implement the first four audited Work interior pages. Keep the two unresolved boundary endpoints, media and Phase 6 motion requirements open. Phase 5C.2 requires separate approval. |

## Phase 5C.2 decisions, 2026-12-12

| ID | Decision | Consequence |
| --- | --- | --- |
| D061 | Owner approves Phase 5C.1 and authorizes The Builder Brand, TWLVONE, Pink Parlour and Maxsupport | Preserve the 0.56 CSS px nine-width result, 180 source-matched text layouts, 81 visual and 19 functional passes, previous page regressions and reference hashes. Preserve both unresolved boundary endpoints and the established 5C.3 batch. Phase 5C.3 requires separate approval. |

## Phase 5C.3 decisions, 2026-12-12

| ID | Decision | Consequence |
| --- | --- | --- |
| D062 | Owner approves Phase 5C.2 and authorizes LumenVoice, Techsourcify, Molly and Oh! Japan | Accept the 0.55 CSS px result outside the documented deviation, 117 visual and 23 functional passes, and reference integrity. Approve Maxsupport's full two-line heading at 320px and the resulting 48px normal-flow reflow. Keep both boundary destinations pending explicit confirmation. Phase 5D requires separate authorization. |

## Phase 5D decisions, 2026-12-12

| ID | Decision | Consequence |
| --- | --- | --- |
| D063 | Owner approves Phase 5C.3, the LumenVoice and Techsourcify narrow headings, and the two cyclic Work endpoints | Retain the extra 48 CSS px at 320px on LumenVoice and at 390px, 375px and 320px on Techsourcify. Keep Maxsupport's approved wrapping and the Upcountry overflow fix. Activate LumenVoice Previous to `/work/techsourcify#hero` and Techsourcify Next to `/work/lumenvoice#hero` as owner-approved corrections. |
| D064 | Owner authorizes audited Contact and Resume pages, shared action UI and General Sans review | Preserve both booking URLs, Resume anchors and copy action, hold uncleared CV/font/media provisionally, and defer exact motion. Playground needs separate authorization. |

## Phase 5E decisions, 2026-12-12

| ID | Decision | Consequence |
| --- | --- | --- |
| D065 | Owner approves Phase 5D structure and authorizes Playground and the standalone Résumé footer correction | Accept Contact within 0.17 CSS px and Résumé within 0.40 CSS px excluding the removed footer, 171 visual checks, 32 functional checks and the reference hashes. Preserve the approved Work wraparound navigation, Résumé anchors and copy action. Keep Playground artwork, CV, General Sans, external link verification and video requirements open. Keep exact motion in Phase 6. Phase 5F requires separate owner authorization. |

## Phase 5F decisions, 2026-12-12

| ID | Decision | Consequence |
| --- | --- | --- |
| D066 | Owner approves Phase 5E and authorizes comprehensive Phase 5 QA and regression corrections | Accept the Playground field, header, input controls and standalone Resume correction. Preserve approved responsive deviations, the Phase 4 checkpoint and the original reference and Hero hashes. Keep all Phase 5 changes uncommitted until separate checkpoint approval. Phase 6 requires explicit authorization. |

## Phase 5 closure, 2026-12-12

| ID | Decision | Consequence |
| --- | --- | --- |
| D067 | Owner approves Phase 5F and closes Phase 5 as a structural checkpoint | Accept all 20 routes and the final validation, including the Firefox grid correction. Create one checkpoint with the authorized message and push only the migration branch as kasaneii. Carry all release requirements forward. Phase 6 requires separate implementation authorization. |

## Phase 6A authorization, 2026-12-12

| ID | Decision | Scope |
| --- | --- | --- |
| D068 | Owner approves Phase 5 checkpoint 22542a9 and authorizes the Phase 6 motion inventory and global implementation only | Preserve all 20 routes and their approved layouts. Only measured global motion, scrolling and targeted QA are in scope. Keep original asset and licensing requirements. No Phase 6B, Git checkpoint or deployment without a separate instruction. |

## Phase 6A approval and 6B authorization, 2026-12-12

| ID | Decision | Scope |
| --- | --- | --- |
| D069 | Owner approves [6A](migration/PHASE-6A-REPORT.md) and authorizes Hero and Introduction motion only | Accept one Lenis instance at .0775 on the shared GSAP ticker, header and menu motion, route-specific scrolling, focus, fragment navigation, reduced motion and cleanup. Retain the full-width mobile menu. Accepted 60 functional and 18 visual passes, nine widths, .344px maximum measured Phase 5 difference, 1,250 references and six Hero hashes. Timings remain provisional. Review the 3.59px menu Y difference at 1024px in 6G. No artificial shared transitions, 6C, Git checkpoint or deployment. |

## Phase 6B provisional approval, 2026-12-13

| ID | Decision | Scope |
| --- | --- | --- |
| D070 | Owner provisionally accepts the [6B implementation and validation](migration/PHASE-6B-REPORT.md) and authorizes targeted 6B.1 refinement | Preserve the existing motion architecture and entrances. Investigate sticky release, canvas cost and texture. Composition, grain and fitted timings remain provisional. Defer the 1024px menu discrepancy to 6G. No 6C or Git checkpoint. |

## Phase 6B and 6B.1 approval, 2026-12-13

| ID | Decision | Scope |
| --- | --- | --- |
| D071 | Owner approves [6B](migration/PHASE-6B-REPORT.md) and [6B.1 measurements and validation](migration/PHASE-6B-REFINEMENT.md) without another refinement batch. Authorizes Showreel, Work History and Recent Works only. | Preserve native sticky release, both anchors, optimized pixel writes and cached grain. Keep dark-area contrast, wave phase, timings and 3.59px menu difference at 1024px for 6G. Profile physical devices and ~32ms intervals at 2560px in Phase 8. Maintain all media gates. No ticker animation, 6D, Git checkpoint or deployment. |

## Phase 6C approval, 2026-12-13

| ID | Decision | Scope |
| --- | --- | --- |
| D072 | Owner approves [6C implementation and validation](migration/PHASE-6C-REPORT.md), including the .22px settled maximum and .83px Introduction release difference. No refinement batch required. | Authorizes [6D](migration/PHASE-6D-REPORT.md) only. Preserve the provider, Hero, Introduction and project interactions. Carry Showreel reversal and intermediate heading timing to 6G. Keep all 15 original videos mandatory and all unresolved rights gates. No 6E, checkpoint or deployment. |

## Phase 6D approval and Phase 6E.1 scope

| ID | Decision | Scope |
| --- | --- | --- |
| D073 | Owner approves [6D](migration/PHASE-6D-REPORT.md), including 51 functional and 18 layout passes, .58px maximum, integrity, Firefox fragment and WebKit anchoring fixes. The local CTA gradient remains provisional. No further 6D batch. | Authorizes [6E.1](migration/PHASE-6E1-REPORT.md) for Work and Case Studies listings only. Preserve the single GSAP and Lenis integration with .0775 lerp. All media requirements remain. No 6E.2, Git checkpoint or deployment. |

## Phase 6E.1 approval and Phase 6E.2 scope

| ID | Decision | Scope |
| --- | --- | --- |
| D074 | Owner approves [6E.1](migration/PHASE-6E1-REPORT.md), including 54 functional checks, 18 layout comparisons, maxima of .563/.453px, navigation and integrity. No further listing batch. | Authorizes [6E.2](migration/PHASE-6E2-REPORT.md) with Alex Carter and Upcountry first. Preserve both D067 wraparound links. Keep listing hover and Case Studies entrance calibration for 6G and all 15 original videos mandatory. No 6F, checkpoint or deployment. |

## Phase 6E closure and 6F scope

| ID | Decision | Scope |
| --- | --- | --- |
| D075 | Owner approves [6E.2](migration/PHASE-6E2-REPORT.md) and closes 6E without a refinement batch. Accepts all 14 routes, 93 functional passes, 126 detail and 18 listing comparisons, .556px adjusted maximum, integrity, wraparounds, responsive and history corrections. | Authorizes [6F](migration/PHASE-6F-REPORT.md) for Contact, Resume and Playground only. Preserve provisional artwork, playback and calibration, all 15 required videos and previous restrictions. No 6G, checkpoint or deployment. |

## Phase 6F approval and 6G scope

| ID | Decision | Scope |
| --- | --- | --- |
| D076 | Owner approves [6F](migration/PHASE-6F-REPORT.md), including 56 functional passes, four Chromium protocol exclusions, 27 comparisons, 99 responsive checks and .164/.391/.125px settled maxima. Provisionally accepts 147.86 vs 149.49px after 120px drag. No further 6F batch. | Authorizes [6G calibration and QA](migration/PHASE-6G-REPORT.md) only. Hardware input and final inertia remain open. Separate approval for closure, Git checkpoint and Phase 7. |

## Phase 6 final approval

| ID | Decision | Scope |
| --- | --- | --- |
| D077 | Owner accepts [6G](migration/PHASE-6G-REPORT.md), including the corrected geometry and interactions, validation and documented exclusions. No further refinement batch required. | [Close Phase 6](migration/PHASE-6-CLOSURE.md) with one reviewed commit and a normal push to migration/framer-to-nextjs only. Retain provisional motion, all 15 required videos, rights and asset gates. Physical input moves to 7 and 9, broader profiling to 8. Phase 7 and deployment require separate authorization. |

## Proposed decisions awaiting assessment, 2026-12-18

These are proposals from the Claude Code handover. They are **not approved** and authorize no implementation, extraction, upload, hosting change or spending. Each needs a detailed assessment and a separate owner decision before it becomes a D-number. They were first numbered P001–P007, which duplicated the Phase 1 proposal IDs; they were renumbered P021–P027 in Phase 7A (2026-12-22) with no change of status.

| ID | Proposal | Open questions and constraints |
| --- | --- | --- |
| P021 | Recover accessible Mux video renditions using FFmpeg | AGENTS.md currently forbids reconstructing streams. This needs an explicit owner decision superseding that rule. Confirm the owner has rights to all 28 references. Renditions are re-encoded copies, not the masters. Obtaining the original exports remains preferred. FFmpeg is not installed locally. |
| P022 | Accept recovered renditions only after quality comparison and owner approval | Define comparison criteria (resolution, bitrate, duration, visual match) and treat the 15 mandatory originals as unsatisfied until the owner accepts. |
| P023 | Comprehensive extraction of accessible and authorized Framer assets | 296 downloads, 13 posters and 47 inline references already exist. Assess the remaining gap (variants, favicon, social images). Rights clearance is the larger gap. Do not delete existing references. |
| P024 | Cloudflare R2 as a possible replacement for Mux | Verify current free-tier limits, egress terms, range-request and caching behavior and custom-domain delivery. Requires an account; no account or upload is authorized. |
| P025 | Cloudflare Pages or Workers as alternatives to Vercel | Compare commercial-use eligibility (Vercel Hobby is non-commercial), limits, cost and Next.js 16 compatibility (static export versus the OpenNext adapter). Vercel remains the confirmed target until changed. |
| P026 | Prefer free and open-source tools and zero recurring hosting subscriptions where practical | Principle only. Do not trade away parity, accessibility or reliability. |
| P027 | Prepare the portfolio for international freelance client acquisition | Scope undefined. Content, SEO or contact changes may deviate from 1:1 parity and need approved deviations. |

Proposed assessment order: P023 gap check, then P025 hosting eligibility, then P024 storage, then P021/P022 video recovery with the owner's decision on stream reconstruction, then P027 scope.

## Phase 6H gradient artwork clearance, 2026-12-18

| ID | Decision | Scope |
| --- | --- | --- |
| D078 | Owner confirms asset-025 (Tech Stack to Testimonials wave, 3952 x 1802) and asset-033 (Contact CTA field, 2440 x 2851) are the owner's artwork and cleared for reuse. | Phase 6H bundles unmodified source files on the homepage with SHA-256 provenance: the archived PNG for 025, and for 033 the full-size AVIF the Framer image service delivers to the live page, because the archived palette PNG of 033 has a quantized-alpha patch the live page never shows. Other placements of the same artwork need their own implementation review. All other asset, video and release gates are unchanged. Phase 6H was later approved under D079. |

## Phase 6H approval and 6H.1 decisions, 2026-12-18

| ID | Decision | Scope |
| --- | --- | --- |
| D079 | Owner approves the three original Phase 6H refinements, the Modern Techstack heading and CTA gradient fixes, on the final verification in the [6H report](migration/PHASE-6H-REPORT.md). Owner decisions: <ul><li>keep the source's sticky Book a call End state;</li><li>accept the measured animation timing and minor geometry differences;</li><li>do not reproduce Framer runtime latency;</li><li>defer the source cursor dot to Phase 7 interaction validation;</li><li>reuse the corrected gradient artwork on listing and project-page CTAs only where direct comparison confirms the original pages use the same artwork, and defer those changes to the asset integration batch.</li></ul> | Phase 6H.1 adds the source homepage's fixed bottom-edge blur, reusing the Contact/Playground component after its properties were verified to match. Listing and project pages are unchanged. Authorizes the two reviewed commits ("fix: refine homepage gradients and animation parity" and "docs: reconcile project status after Phase 6 checkpoint") and a normal push of migration/framer-to-nextjs as kasaneii only. No Phase 7, video recovery, upload, hosting, deployment or DNS change. |

## Phase 7A.1 approval, 2026-12-21

| ID | Decision | Scope |
| --- | --- | --- |
| D080 | Owner approves the four [Phase 7A.1](migration/PHASE-7A1-REPORT.md) revisions as intentional deviations from the original page-specific behavior: <ul><li>the homepage Contact CTA is standardized across /work, /case-study and all 14 project detail pages;</li><li>its gradient (asset-033), spacing, ticker strip, booking interaction and animations are preserved exactly as on the homepage;</li><li>the sliding footer release applies on Case Study pages;</li><li>the global header stays fixed on all 20 routes, including /work, Work details, /contact and /resume (no header in the source);</li><li>the corrected Resume navigation (source pill and toggle between two four-link groups) is approved;</li><li>the restored Contact page gradient (asset-025 behind the FAQ) is approved.</li></ul> | Supersedes the original page-specific behavior only within this scope. Visual expectations for the 16 routes derive the CTA and footer from the homepage source geometry at the route's source CTA top (`tests/helpers/shared-cta.ts`). Tolerances are unchanged, and original Framer references are unchanged. Authorizes one reviewed commit, "feat: unify portfolio CTA and persistent navigation", and a normal push of migration/framer-to-nextjs as kasaneii only. No Phase 7B, unapproved asset integration, video recovery, hosting, deployment or DNS change. |

## Phase 7A.2 CTA requirement, 2026-12-22

| ID | Decision | Scope |
| --- | --- | --- |
| D081 | Owner requires the corrected listing CTA variant (the source /work framing: a gradient contained within the CTA, with a clean full-width edge below the light page, the /work gradient crop and 50px more space below Book a call on phones) on all 16 project routes: /work, /case-study, the 11 Work pages and the 3 Case Study pages. This supersedes the part of D080 that kept the homepage-style CTA framing on the individual project pages, and the Phase 7A.2 first-round decision to keep it there. | Content, Book a call (hover and sticky End state), the thumbnail strip, the footer transition, the bottom-edge blur and persistent navigation are unchanged. The homepage CTA, including its gradient rise into Testimonials, is unchanged. Visual expectations for the 16 routes use the source /work CTA as the canonical reference (`tests/helpers/shared-cta.ts`) with unchanged tolerances. No staging, commit or push is authorized: the owner will review before the checkpoint. |

## Phase 7A.2 approval, 2026-12-22

| ID | Decision | Scope |
| --- | --- | --- |
| D082 | Owner approves all [Phase 7A.2](migration/PHASE-7A2-REPORT.md) corrections: <ul><li>the /work-style listing CTA (D081) stays on /work, /case-study and all 14 project pages, with no separate Case Studies variant, although the live original /case-study has its own CTA;</li><li>the extra project-page height from CTA standardization is accepted (+100px at 1440 and +150px on phones on Work pages, against the source);</li><li>the homepage CTA and its gradient rise into Testimonials are preserved unchanged;</li><li>the corrected Contact footer spacing is approved, preserving the original Create with Kate behavior;</li><li>the bottom-edge blur stays on all 19 applicable routes (every route except /resume), and persistent navigation stays on all 20 routes;</li><li>the Firefox font correction (`.project-detail` inherits weight 600) is accepted. The single undiagnosed failure in 192 repeated runs is an open Phase 9 risk.</li></ul> | Reconciliation: <ul><li>D080 remains in force for the standardized CTA content, booking interaction, ticker strip and animations, the Case Study footer release, the fixed header, the Resume navigation and the Contact gradient.</li><li>D081 supersedes only D080's homepage framing on the 16 project routes. D082 confirms D081 as final.</li><li>The visual expectations for the 16 routes use the source /work CTA (`tests/helpers/shared-cta.ts`), with unchanged tolerances.</li></ul> Authorizes one reviewed commit, "fix: refine project CTA gradients and footer spacing", and a normal push of migration/framer-to-nextjs as kasaneii only. Not authorized: the remaining Phase 7A responsive audit, Phase 7B, asset recovery, hosting, deployment or DNS changes. |

## Phase 7A approval, 2026-12-28

| ID | Decision | Scope |
| --- | --- | --- |
| D083 | Owner approves the [Phase 7A](migration/PHASE-7A-REPORT.md) responsive audit and all six corrections: <ul><li>the tablet header (810–1199px);</li><li>the Introduction pill at 360–364px;</li><li>footer label wrapping;</li><li>/work card title spacing;</li><li>Firefox Resume bullet line height;</li><li>the Contact horizontal clip under enlarged text.</li></ul> The homepage Hero's 630px minimum height is retained as an intentional responsive and accessibility improvement over the original, which pushes the Hero statement off the page on short and landscape viewports. The extra Hero height is accepted (+240px at 844×390, +30px at 1440×600; none at 630px tall or more). | <ul><li>Preserves all previously approved responsive corrections (including the D047 and D051 narrow-phone constraints below 360px) and D080–D082.</li><li>Moves the enlarged-text clipping of Book a call, the CTA labels and the Contact labels to Phase 8 accessibility remediation, with final verification in Phase 9.</li><li>Keeps the isolated Firefox failure from Phase 7A.2 as an open Phase 9 risk.</li><li>Defers physical-device interactions, mobile toolbars and dynamic viewport, safe areas and custom cursor validation to Phase 7B.</li></ul> Includes the proposal renumbering (P021–P027) and the documentation reconciliation. Authorizes one reviewed commit, "fix: optimize responsive layouts and breakpoint behavior", and a normal push of migration/framer-to-nextjs as kasaneii only. Not authorized: Phase 7B, video recovery, asset integration, hosting, deployment or DNS changes. |

## Phase 7B conditional approval, 2026-12-28

| ID | Decision | Scope |
| --- | --- | --- |
| D084 | Owner conditionally approves the [Phase 7B](migration/PHASE-7B-REPORT.md) implementation, subject to a limited closure batch. Owner decisions: <ul><li>retain the homepage-wide source pointer dot (`PointerDot`);</li><li>keep the dot hidden when reduced motion is enabled (an intentional deviation; the source still shows it);</li><li>approve the Lenis correction that lets keyboard scrolling keys, Tab focus scrolling and scrollbar presses interrupt the remaining wheel glide;</li><li>approve the Resume touch-hover correction (work and action cards apply hover to fine pointers only);</li><li>preserve the existing Book a call tap animation until physical-device testing shows whether a usability correction is needed;</li><li>accept the single dropped frame on the first menu opening under 4× CPU throttling.</li></ul> The closure batch matches the Resume work-card arrow to the source (resting 45° clockwise, turning to up-right on hover and focus) using the existing icon. | <ul><li>Defers the approximately 250px reading-position shift after rotating with a scrolled menu panel to physical-device verification in Phase 7C.</li><li>Carries the Firefox 1px resize measurement failure (`home-phase-4e`) into Phase 9 alongside the Firefox risk recorded under D082.</li><li>Keeps Playground viewport and gesture corrections in Phase 7C.</li><li>All physical-device checks remain pending.</li><li>Preserves D079–D083.</li></ul> Not authorized: staging, committing or pushing (pending final owner review), Phase 7C, video recovery, asset integration, hosting, deployment or DNS changes. |
| D085 | Owner approves all [Phase 7B](migration/PHASE-7B-REPORT.md) implementations, the closure batch and the final validation results (development 600 passed, 9 skipped, 0 failed; production 573 passed, 36 skipped, 0 failed; visual 225 passed, 27 skipped). Owner decisions: <ul><li>approve the corrected Resume work-card arrow orientation, turn, timing and input behavior;</li><li>retain the existing in-house arrow drawing for now;</li><li>defer exact Phosphor icon matching to the asset and licensing review, with no new icon dependency at this stage;</li><li>preserve the reduced-motion cursor behavior (dot hidden).</li></ul> | <ul><li>Preserves D084 and all earlier decisions.</li><li>Keeps every physical-device check pending for Phase 7C.</li><li>Keeps both intermittent Firefox risks (the D082 `phase-5c` font request and the D084 `home-phase-4e` 1px resize read) open for Phase 9, although neither recurred in final validation.</li></ul> Authorizes one reviewed commit, "feat: refine cursor and device interactions", and a normal push of migration/framer-to-nextjs as kasaneii only. Not authorized: Phase 7C, video recovery, unapproved asset integration, hosting, deployment or DNS changes. |

## Phase 7C.1 approval, 2026-12-28

| ID | Decision | Scope |
| --- | --- | --- |
| D086 | Owner approves [Phase 7C.1](migration/PHASE-7C1-REPORT.md) (Playground and automated responsive QA) and its validation results. The following are recorded as intentional usability and accessibility improvements over the original Framer implementation: <ul><li>Playground page and canvas height `100dvh`, with the existing `100vh` fallback, so phones size them to the visible viewport;</li><li>two-finger pinch zoom over the Playground artwork (`touch-action: pinch-zoom`; the source uses `none`);</li><li>text selection blocked only during an active Playground drag;</li><li>the menu scroll lock restores the reading position after viewport resizes and rotation;</li><li>Ctrl+wheel (and trackpad pinch) zooms the page without panning the artwork;</li><li>arrow-key panning of the artwork.</li></ul> Retains the Phase 6F inertia calibration and the existing Lenis (lerp .0775) and single GSAP ticker architecture. | <ul><li>Preserves D079–D085 and all earlier approved corrections.</li><li>Keeps pending for Phase 7C.2: Book a call activation on iPhone, real-device rotation behavior, mobile toolbars, safe areas and device performance.</li><li>Keeps enlarged-text clipping in Phase 8, the two intermittent Firefox risks in Phase 9 and exact Phosphor icon matching in the asset and licensing review.</li></ul> Authorizes one reviewed commit, "fix: refine playground gestures and dynamic viewport behavior", and a normal push of migration/framer-to-nextjs as kasaneii only. Not authorized: starting a network-accessible server, firewall changes or tunnels (pending separate owner approval), Phase 7 closure, Phase 8, asset recovery, hosting, deployment or DNS changes. |

## Phase 7 closure, 2026-12-28

| ID | Decision | Scope |
| --- | --- | --- |
| D087 | Owner defers all physical-device testing to Phase 9, after original asset integration and Phase 8 optimization, and closes Phase 7 as: "Responsive and interaction implementation complete; browser-emulated validation passed; physical-device validation deferred to Phase 9." Final automated validation on `9f251a8`: TypeScript and ESLint pass; isolated build `NYD05aQIeYlcBlLHMe0sK`; development 608 passed, 15 skipped, 1 failed (an intermittent Firefox click interception in the development-only provider harness, not reproduced in 62 consecutive reruns and not a confirmed defect); production 582 passed, 42 skipped, 0 failed; visual 225 passed, 27 skipped; references 567/567 and 54/54. See [Phase 7 closure](migration/PHASE-7-CLOSURE.md). | <ul><li>The complete physical-device checklist becomes a required Phase 9 pre-deployment gate: iPhone Book a call single-tap activation, menu rotation and reading-position restoration, native touch scrolling, mobile browser toolbars, landscape safe areas, pinch zoom, Playground gestures and viewport behavior, Android performance, hybrid pointer behavior and tablet interactions. None is passed or resolved.</li><li>No network-accessible server, firewall change or tunnel; the development preview stays on localhost.</li><li>Preserves D079–D086 and all earlier approved corrections.</li><li>Phase 9 keeps the two documented Firefox risks (D082, D084) and adds the provider-harness click interception as a third intermittent Firefox risk.</li></ul> Authorizes one documentation commit, "docs: close responsive phase and defer physical-device validation", and a normal push of migration/framer-to-nextjs as kasaneii only, then a read-only Phase 7D asset discovery and planning audit. Not authorized: bulk asset downloads, stream reconstruction or re-encoding, asset integration, the external backup, Phase 8, hosting, deployment or DNS changes. |

## Phase 7D.1 backup, 2026-12-29

| ID | Decision | Scope |
| --- | --- | --- |
| D088 | Owner approves `C:\Users\Pearzel\Documents\Portfolio Audit Backups\` as the local reference backup destination and authorizes creating a dated snapshot there. Created as `create-with-kate\2026-12-29\`: 1,931 files, 991,364,008 bytes; every SHA-256 verified against the source; a 139-file restore test matched; no source file changed; snapshot files read-only. It is a same-disk backup and does not protect against disk failure; a second copy on an external disk remains an outstanding recommendation and needs separate approval of the drive. See the [Phase 7D.1 report](migration/PHASE-7D1-REPORT.md). | Local backup only. No other drive, no asset download, no master archive creation, no integration, no commit. |

## Phase 7D.2 authorization, 2026-12-29

| ID | Decision | Scope |
| --- | --- | --- |
| D089 | Owner approves Phase 7D.1 and authorizes Phase 7D.2:<ul><li>approves the reconciled 404-record inventory and the verified D088 backup;</li><li>defers the second external-disk backup until a suitable drive is available;</li><li>approves creating the master asset archive at `C:\Users\Pearzel\Documents\Portfolio Assets\create-with-kate\`, outside the repository;</li><li>approves recovering the nine newly discovered Framer assets (seven Technology stack hover logos, the See all works hover sound, the Work listing spinner) for local archival only. They stay outside `public/`. The hover sound is not integrated or activated until publication rights are confirmed;</li><li>approves recovering and integrating the eleven verified MIT-licensed Phosphor icons (core 2.1.1), including replacing the provisional Resume work-card arrow with the exact Phosphor drawing while keeping the approved D085 orientation, turn, 0.3s timing, colours, touch and reduced-motion behaviour;</li><li>approves portable FFmpeg/FFprobe and SVGO, an isolated FontTools environment, and reuse of the project's Sharp.</li></ul>Recovery is not publication approval for third-party assets. See the [Phase 7D.2 report](migration/PHASE-7D2-REPORT.md). | No stream reconstruction, segment download, video encoding or bulk optimization; no integration of other images, logos, audio or documents; no global PATH or policy change; no hosting change, deployment or commit. |

## Phase 7D.2 closure, 2026-12-29

| ID | Decision | Scope |
| --- | --- | --- |
| D090 | Owner approves Phase 7D.2: the master asset archive and its verified contents, the recovery of the nine non-video assets (archived, not integrated), the Phosphor core 2.1.1 integration with its MIT licence, the portable tools, the supplemental backup and the updated 404-record inventory. Owner directs these visual corrections, each implemented against measurements of the original Framer site:<ul><li>**Homepage Recent works hover.** Below 1728px the source runs the same hover at every width measured (1440, 1200, 1000, 810, 809, 600, 390): an 11px bold arrow fades in from −11px to 0 in front of both the live-site link and VIEW PROJECT while the text slides 11px. This now applies on mouse-capable devices (`hover: hover` and `pointer: fine`) with `prefers-reduced-motion: no-preference`, using the existing `.35s cubic-bezier(.2,.9,.25,1)`. Touch and reduced motion keep static links. The ≥1728px implementation is unchanged. The links stay ink (`rgb(23,23,23)`) on hover and focus instead of the global orange, at every width; other links are unchanged;</li><li>**Resume Dribbble and LinkedIn.** The owner asked that only the icon turn blue. The source measurement differs: from 810px the source turns both the text and the icon `#1d64ff` on hover, and below 810px it has no hover change. The source is implemented: blue text and icon from 810px; no hover change below 810px; keyboard focus stays blue at every width. Reported for confirmation;</li><li>**Resume "Philippines".** The profile location text uses the source `rgb(138,138,145)`; timeline locations are unchanged;</li><li>**Resume copy email.** The icon already matches the source position exactly (x 374 at 1440px, 108 at 390px, identical offset from the email text). The 4px reported earlier was the button's `padding-inline: 4px` measured against the source's box; correcting it would move a matching icon. The button, its hit area, alignment, clipboard behaviour and feedback are unchanged.</li></ul>Authorizes staging, committing and pushing the approved Phase 7D.1 and 7D.2 implementation and documentation with the message "feat: recover portfolio assets and restore original iconography", pushing `migration/framer-to-nextjs` only, as kasaneii. See the [Phase 7D.2 report](migration/PHASE-7D2-REPORT.md). | Excludes the master archive, tools, backups, protected references, evidence, scratch builds and unapproved assets from Git. No main change, deployment, hosting change, stream reconstruction or Phase 8. |

## Owner asset publication confirmation and Phase 7D.3 authorization, 2026-12-29

| ID | Decision | Scope |
| --- | --- | --- |
| D091 | The owner confirms that all assets from the original Framer portfolio are theirs or authorized for use in the portfolio, and authorizes their recovery, archival, optimization, integration and publication on the Next.js portfolio. Covered: project images and thumbnails, project videos and previews, the homepage showreel, Playground artwork, Hero images and decorative artwork, backgrounds, gradients and textures, testimonial and Work history portraits, technology and company logos, SVGs and icons, favicon and social-sharing images, the homepage hover sound, the Work listing loading spinner, the existing résumé PDF and all remaining original portfolio assets. Per-asset owner-permission gates are removed. Third-party licences and attribution still apply: OFL fonts (D042) keep their notices; General Sans must come from its official package under its licence; Phosphor stays MIT. The hover sound is integrated with its original interaction behaviour, never autoplay. Master assets stay untouched; optimized production derivatives are generated separately from the archived masters, with no duplicate downloads. After Phase 7D.2 closure, Phase 7D.3 (image and artwork optimization and integration) is authorized in the established order, validated per group against the original site, preserving approved layouts, motion and responsive behaviour; stop for review afterward. Inventory: [asset-inventory-7d.json](migration/asset-inventory-7d.json). | No Mux stream reconstruction, paid services, hosting change, production deployment or change to main. No commit of Phase 7D.3 without approval. |

## Phase 7D.3 closure, 2026-12-30

| ID | Decision | Scope |
| --- | --- | --- |
| D092 | Owner approves Phase 7D.3:<ul><li>the integration of the original assets (232 at review; 236 at closure, after the four earlier-phase images below moved to the same pipeline);</li><li>the optimized derivatives, delivered locally as responsive static files without a hosting-specific image optimization service;</li><li>the homepage hover sound and the résumé PDF;</li><li>the technology-stack hover logo swap;</li><li>the recovery of the three extra hover logos (`asset-7d-10` to `asset-7d-12`).</li></ul>Owner approves committing `public/media` subject to the repository checks (no Git LFS or paid storage) and authorizes a supplemental verified backup. Third-party licences are preserved (OFL notices, General Sans official package, Phosphor MIT).<br>Closure corrections:<ul><li>The mobile footer icons now use the source's `.7` icon opacity at every width; the earlier "browser rendering" note was an implementation gap.</li><li>Hero gradient (003), Hero thumbnails (the 006/054/057/055/056 masters), testimonials transition (025), contact gradient (033) and booking portrait (034) leave `next/image` and `public/images` for pre-built derivatives. Asset-033 is built from the Framer-delivered smooth-alpha AVIF, archived append-only as `02-framer-derivatives/delivered-images/asset-033-delivered.avif`.</li><li>The shared test helper's Firefox exclusion is narrowed to the exact interrupted-image signature after a navigation, with every excluded file re-verified (see the [Phase 7D.3 report](migration/PHASE-7D3-REPORT.md)).</li></ul>Authorizes staging, committing and pushing the approved Phase 7D.3 implementation and documentation with the message "feat: integrate original portfolio imagery and media assets", pushing `migration/framer-to-nextjs` only, as kasaneii. Phase 7D.4 (video recovery) is prepared only: [readiness](migration/PHASE-7D4-VIDEO-READINESS.md). | Excludes the master archive, portable tools, backup snapshots, protected references, comparison evidence, scratch builds and unrelated files from Git. No stream reconstruction, segment download or video encoding; no main change, hosting change, deployment or Phase 8. |

## Phase 7D.4A showreel optimization authorization, 2026-12-30

| ID | Decision | Scope |
| --- | --- | --- |
| D093 | The owner authorizes encoding production derivatives of the archived homepage showreel (`asset-052`, SHA-256 `f9539380…88f01`) with the existing portable FFmpeg, using quality-based settings that keep the resolution (no upscaling), frame rate, duration, aspect ratio and loop. Audio is dropped only where the source has none, which is the case for this file. Five candidates are produced and stored append-only in the master archive under `09-production-optimized/showreel/`, not in the application: H.264 1080p60 at CRF 20, 23 and 26; H.264 720p60 at CRF 22; VP9 1080p60 at CRF 32. Their metrics and comparison sheets are stored alongside them. **Recommended:** 1080p60 H.264 CRF 23 (14.1 MB, −71.8%) for viewports ≥810px and 720p60 CRF 22 (7.6 MB, −84.8%) below 810px; no WebM. Integration is proposed only. See the [Phase 7D.4A report](migration/PHASE-7D4A-REPORT.md). | Master file unchanged. No application integration, Mux segment download, HLS reconstruction, encoding of Mux-derived video, hosting choice, paid storage, deployment or Phase 8. Nothing staged, committed or pushed. The method for recovering the 28 Mux records needs a separate owner decision. |

## Phase 7D.4A approval and Phase 7D.4B showreel integration, 2026-12-30

| ID | Decision | Scope |
| --- | --- | --- |
| D094 | The owner approves Phase 7D.4A and authorizes integration of the homepage showreel (asset-052) with:<ul><li>**Renditions:** 1080p60 H.264 CRF 23 (14,124,475 bytes) at viewports 810px and wider; 720p60 H.264 CRF 22 (7,636,175 bytes) below 810px. 60 fps, the original duration and the aspect ratio are preserved, and both files are progressive MP4.</li><li>**Poster and loading:** a first-frame poster; lazy loading; playback while visible and pausing off-screen.</li><li>**Reduced motion:** an accessible manual play/pause control.</li><li>**Player:** native HTML video, with no player library.</li></ul>The WebM and the rejected CRF 20 and CRF 26 candidates stay archived and are not published. The renditions are copied byte for byte from `09-production-optimized/showreel` (SHA-256 verified). The poster is built from an archived lossless frame 0 of the master, added append-only to the archive with the Phosphor `play-fill` and `pause-fill` icons. See the [Phase 7D.4B report](migration/PHASE-7D4B-REPORT.md). | Master files and candidates unchanged. No Mux recovery or segment download, paid service, hosting change, deployment or Phase 8. Nothing staged, committed or pushed. |
| D095 | The owner approves Phase 7D.4B: the responsive 1080p and 720p files, native video, lazy and viewport-based playback, document-visibility handling, autoplay-rejection handling, reduced-motion controls, the WebKit loop workaround, centralized video source configuration, unchanged GSAP and Lenis behaviour, and the supplemental backup. Closure decisions:<ul><li>**Poster:** a representative frame replaces the plain yellow frame 0. Frame 72 (1.2 s) of the archived master, the middle of the still span after the "LET'S CREATE SOMETHING SPECIAL TOGETHER" entrance settles (frames 62–84). It is archived append-only. The frame-0 source stays archived; its derivatives leave `public/media`.</li><li>**Reduced data:** when the browser explicitly reports a reduced-data preference (`prefers-reduced-data: reduce` or Save-Data), the 720p file is chosen at every width. There are no network or device heuristics, no downgrade of an already loaded 1080p file, and no third rendition. A lower-bandwidth rendition is a Phase 8 performance evaluation item.</li><li>**Universal playback control:** an accessible pause/play control for all visitors is a **required Phase 8 accessibility task** (WCAG 2.2.2). It must work for mouse, touch and keyboard, have an accessible name and visible focus, preserve explicit pauses, stay discoverable, cause no layout shift, not interfere with the showreel animation and match the design system. Phase 8 also evaluates all other automatically moving or looping content.</li><li>**Hosting direction:** Cloudflare Pages with Cloudflare R2 is preferred, subject to verification; Vercel Pro is the fallback. Media configuration stays hosting-independent. No permanent deployment configuration, Next.js upgrade, OpenNext, hosting resources, billing, uploads or DNS changes.</li><li>**Validation item:** the full-suite re-run is a required Phase 7D.7 and Phase 9 validation item.</li><li>**Git checkpoint:** staging, committing and pushing the approved Phase 7D.4A and 7D.4B work with the message "feat: integrate optimized responsive homepage showreel", pushing `migration/framer-to-nextjs` only, as kasaneii.</li><li>**Phase 7D.4C authorization:** recovery of all 28 portfolio videos from their publicly accessible Mux streams, without bypassing access restrictions, and validation of the Mux-derived masters. No bulk production encoding or integration. Work starts from the owner's detailed Phase 7D.4C instruction, at which point the AGENTS.md stream restriction is updated.</li></ul>See the [Phase 7D.4B report](migration/PHASE-7D4B-REPORT.md). | Excludes the master archive, rejected candidates, portable tools, backups, protected references and evidence from Git. No deployment, hosting change or Phase 8. |
