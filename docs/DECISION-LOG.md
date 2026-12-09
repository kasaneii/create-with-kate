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
| P004 | 2026-12-09 | Add Lenis only with evidence and approval | Avoid unnecessary scroll abstraction | Conditional | Source scroll behavior | Not approved for installation |
| P005 | 2026-12-09 | Proposed app/components/content/lib/public/tests structure | Organize future implementation | Provisional | Actual routes/data/UI | Pending audit |
| P006 | 2026-12-09 | Target 14–21 working days | Initial planning allowance | Provisional | Audit scope and approvals | Planning target only |
| P007 | 2026-12-09 | Define visual tolerances, performance budgets, breakpoints, and browser matrix in audit | Avoid invented acceptance criteria | Unresolved | Phase 1 evidence | Pending owner review |
| P008 | 2026-12-09 | Verify Vercel plan eligibility before promising zero recurring cost | Hosting suitability is not established | Unresolved | Predeployment review | Pending |
