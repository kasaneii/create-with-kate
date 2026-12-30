# Claude Code handover audit

18 December 2026 · Handover from Codex to Claude Code. **Update, 2026-12-18:** this audit is approved. The Phase 6 checkpoint was committed as `5c755d2` and pushed, so the "uncommitted" statements below describe the state at audit time. Documentation inconsistencies in §10 were corrected in the reconciliation pass except ARCHITECTURE.md and TESTING-GUIDELINES.md, which were not in scope and remain stale. Audit only: no application code, dependencies, tests or existing documentation were changed. The only new files are this report and `CLAUDE.md`. Nothing was staged, committed or pushed.

## 1. Project and Git status

| Item | Verified state |
| --- | --- |
| Repository root and remote | `C:\Users\Pearzel\Documents\GitHub\create-with-kate`, origin `https://github.com/kasaneii/create-with-kate.git` |
| Branch | `migration/framer-to-nextjs` at `22542a9` (Phase 5 checkpoint), in sync with `origin/migration/framer-to-nextjs` |
| `main` | `0bada3c`, unchanged, in sync with origin |
| Commit history | `e3dd687` Phase 0 → `2d1d624` Phase 1 → `1953065` Phase 2 → `c1f7e49` Phase 3 → `ee490dc` Phase 4 → `22542a9` Phase 5 |
| Working tree | **93 uncommitted paths**: 60 modified, 33 untracked (plus the two new handover files). No stash. |
| Toolchain | Node 24.16.0 (matches `engines`). Installed npm is 12.0.2, but `packageManager` and README say npm 11.13.0. |
| Local preview | Started `npm.cmd run dev`. http://127.0.0.1:3000/ responds 200 for `/`, `/work`, `/case-study`, `/work/alex-carter`, `/case-study/molly`, `/contact`, `/resume`, `/playground` and `/dev/components`. |
| Quick checks run now | `tsc --noEmit` passed. `npm.cmd run lint` passed. Playwright was **not** rerun during this handover. |

## 2. Completed and pending phases

| Phase | State | Evidence |
| --- | --- | --- |
| 0 Preparation | Approved and committed | `e3dd687` |
| 1 Source audit | Approved and committed | `2d1d624`, PHASE-1-CLOSURE |
| 2 Foundation | Approved and committed (D039) | `1953065` |
| 3 Design system and global components | Approved and committed (D044) | `c1f7e49` |
| 4 Homepage (4A–4E) | Approved and committed (D055) | `ee490dc` |
| 5 Inner pages (5A–5F), all 20 routes | Approved and committed (D067) | `22542a9` |
| **6 Motion (6A–6G)** | **Approved and closed (D077), not committed** | PHASE-6-CLOSURE. D077 authorized one commit, `feat: implement and validate portfolio motion system`, and a normal push. That has not happened. |
| 7 Responsive verification | At audit time: 7A.1 approved (D080); rest of 7A, 7B and 7C not authorized. **Update, 2026-12-28:** 7A.2 (D082), the 7A audit (D083) and 7B (D084, D085) are approved and committed; 7C.1 is approved (D086) and committed (PHASE-7C1-REPORT.md); Phase 7 is closed under D087 (PHASE-7-CLOSURE.md) with device testing moved to a Phase 9 gate; 7D asset discovery is read-only. **Update, 2026-12-29:** 7D.1 (D088, D089) and 7D.2 (D089, D090) are approved and committed: verified local backup, master archive outside the repository, Phosphor icons, final hover corrections. 7D.3 (D091) integrated the original assets as optimized local derivatives (PHASE-7D3-REPORT.md). **Update, 2026-12-30:** 7D.3 is approved and closed under D092 (236 integrated records, 674 derivatives, `public/images` retired, supplemental backup) and committed as "feat: integrate original portfolio imagery and media assets". 7D.4 video recovery is prepared only (PHASE-7D4-VIDEO-READINESS.md). 7D.4A (D093) encoded and archived the showreel candidates (PHASE-7D4A-REPORT.md). 7D.4B (D094) integrated the showreel: `src/components/home/showreel-video.tsx`, renditions under `public/media/video/`, paths in `src/components/media/video-sources.ts`, tests in `tests/e2e/phase-7d4b.spec.ts` (PHASE-7D4B-REPORT.md), approved and closed under D095 and committed as "feat: integrate optimized responsive homepage showreel". 7D.4C (Mux recovery) is authorized under D095 and waits for its detailed instruction. | See PROGRESS.md and the phase reports |
| 8 SEO, accessibility, performance | Not started | — |
| 9 QA and visual comparison | Not started | — |
| 10 Deployment and domain | Not started; no hosting configured | — |
| 11 Post-launch | Not started | — |

**The latest completed phase is Phase 6.** It is approved, but it exists only in the working tree.

## 3. Uncommitted work

The 93 paths match the Phase 6 closure's checkpoint inventory exactly. They are 47 application files, 26 test and fixture files, and 20 documentation files. New modules include `home-motion.tsx`, `hero-field.ts`, `lower-home-motion.ts`, `work-motion.ts`, `detail-motion.tsx`, `field-motion.ts`, `project-tracks.ts`, `viewport-blur`, `listing-surface`, `footer-surface`, `resume-surface`, `contact-content`, `src/lib/animation/{motion-curves,visible-track}.ts`, eight Phase 6 e2e specs and ten Phase 6 reports. The diff of tracked files is 1,339 insertions and 266 deletions.

There is no other unfinished work in progress. This is the most important risk in the handover: the approved Phase 6 work has no remote copy and no backup.

## 4. Architecture and stack (as implemented)

- **Pinned stack.** Next.js 16.5.1 App Router (Turbopack), React 19.3.1, TypeScript 6.0.3 strict, Tailwind 4.3.5 with PostCSS and custom CSS, GSAP 3.15.1 with ScrollTrigger, @gsap/react 2.1.2, Lenis 1.3.30, Playwright 1.65.2 and ESLint 9.39.5. There are no other runtime dependencies.
- **Routes.** 20 public routes are static page files. They are 6 top-level pages, 11 Work details and 3 case-study details. The shared `ProjectDetail` component picks the Work or editorial layout. A gallery at `/dev/components` exists only in development; production returns 404. There are no route handlers, middleware or dynamic APIs. 20 route files export metadata. `next/image` is used in 3 files.
- **Motion.** One root `SmoothScrollProvider` owns Lenis (lerp .0775, autoRaf off, syncTouch off) and drives it from the GSAP ticker, which also updates ScrollTrigger. Each component uses a scoped GSAP context or matchMedia with cleanup. The Hero is drawn with Canvas 2D plus cached grain. Reduced motion falls back to native scrolling.
- **Content.** Typed local data (`*-data.ts`) with no CMS.
- **Assets in `public/`.** Cleared OFL fonts with their licence files, the wordmark, the booking portrait and six approved Hero images. `src/data/video-requirements.ts` holds evidence IDs only, with no stream URLs.
- **Framer and Mux.** No runtime dependency. The only `framer` strings in `src/` are outbound links: client sites hosted on `*.framer.website` and the Framer tech-stack link. These are content, not dependencies. No Mux URLs.

## 5. Asset and video blockers

Consolidated in [04-ASSET-INVENTORY.md](04-ASSET-INVENTORY.md) and [09-VIDEO-INVENTORY.md](09-VIDEO-INVENTORY.md).

- **Videos (release blocker).** All 15 original videos are mandatory. Inspection found 28 Mux playback references (14 detail videos, 14 previews) plus the Showreel. One published Showreel MP4 is preserved locally (50.1 MB). It is an audit sample, not the master. The original masters, the mapping between masters and clips, total size, rights and hosting are all unresolved. Static MP4 endpoints returned 404, so only HLS playback is reachable. No real playback, error or recovery QA has been possible.
- **Images (block visual parity).** About 350 retained files are waiting on rights. They include project posters and marks, Work History and Testimonial portraits, Services imagery, Recent Works and CTA tickers, Contact composites, Resume marks and thumbnails, all 20 Playground images, technology logos, Footer and header icons, the Hero grain (asset-051) and the CTA gradient (currently a local CSS approximation). Downloading is largely done: 296 files, 13 posters and 47 inline references are already preserved locally. What is missing is clearance and an owner-approved production copy.
- **Fonts.** General Sans (Resume email button) needs the official ITF kit with licensed delivery. Inter Display is used as a scoped fallback for now.
- **Other.** The original CV PDF has not been approved for distribution. External destinations are unresolved: Dribbble returned 404, Maxsupport returned 500, and LinkedIn and the domain links are unverified. The external backup of references has never been created.

## 6. Testing infrastructure

- **`playwright.config.ts`.** Chromium, Firefox and WebKit. Runs against a dev server on 3100, or a production server on 3101 with `PW_SERVER_MODE=production`. A global setup creates a temporary harness route for development only. Browsers live in `playwright/.browsers` (Git-ignored).
- **`playwright.visual.config.ts`.** Chromium only. Compares against the immutable Phase 1 Framer captures and refuses any snapshot update. The 27 whole-page pixel cases are opt-in (`PORTFOLIO_VISUAL_PARITY=1`). They stay disabled while artwork and procedural frames are unresolved.
- **Specs.** 22 e2e specs and 11 visual specs, from Phase 2 through Phase 6G. `scripts/validate-foundation.mjs` is a Phase 2-only integrity snapshot.
- **Last recorded results (Phase 6G).** Development: 353 passed, 7 skipped. Production: 326 passed, 34 skipped. 441 Chromium structural comparisons passed. A smoke matrix of 1,080 visits passed. These are merged latest results, not one all-green run. WebKit showed intermittent failures under concurrency.

## 7. Outstanding decisions and risks

| # | Item | Type |
| --- | --- | --- |
| R1 | Phase 6 is approved but uncommitted and unpushed. Loss of the working tree would lose the whole phase. | Risk: needs owner go-ahead to run the already-authorized D077 checkpoint |
| R2 | There is no external backup of roughly 938 MB of irreplaceable references, and the destination has not been approved. | Risk and decision |
| R3 | The 15 original videos, the master mapping and hosting are all unresolved. This blocks release. | Blocker |
| R4 | Recovering Mux renditions conflicts with the current AGENTS.md rule "Never reconstruct streams". Downloaded HLS renditions would be re-encoded at up to about 1080p, not the masters. | Decision: the owner must explicitly supersede or confirm the rule |
| R5 | Vercel Hobby is documented as personal, non-commercial use. A portfolio meant to win freelance clients may count as commercial use and could need Pro, which costs money. This must be checked against the current terms. | Risk to the zero-cost goal |
| R6 | "Prepare for international freelance clients" may require content, SEO or contact changes that conflict with 1:1 parity. | Decision: scope |
| R7 | Rights for about 350 assets, the General Sans kit, the CV and external links are unresolved. | Blocker for production use |
| R8 | Motion is still provisional: wave phase, grain, CTA gradient and Playground inertia. Physical-device input is untested. WebKit is unstable under concurrency. | Carried to Phases 7–9 |
| R9 | The root `.next` holds the retained Phase 5 production baseline. A root rebuild replaces it. | Operational |
| R10 | There is no `robots`, `sitemap`, favicon or icon file in `src/app`, and `public/` contains none. | Phase 8 gap. Verify against the source's metadata first. |

## 8. Recommended next implementation batch

1. **Phase 6 checkpoint.** Run the single D077 commit with the authorized message and push only `migration/framer-to-nextjs` as kasaneii. It was already authorized, but this handover forbids Git operations, so it needs your go-ahead.
2. **Documentation sync (docs only).** Correct the stale statuses listed in §10 and add Phase 2–6 links to the README.
3. **Phase 7A.** As recommended in PHASE-6-CLOSURE: intermediate widths, landscape, zoom, overflow and sticky boundaries across the shared layouts. 7B (real iOS and Android) and 7C (Playground gestures, wheel and trackpad) follow.
4. **Media and hosting assessment, in parallel.** Assessment and report only (see §9). No uploads, accounts or purchases.

## 9. Proposed roadmap adjustments (for approval)

- **Add an assessment-only track, "M: Media recovery and hosting".** It runs alongside Phase 7 and ends in a report before Phase 8.
  - **M1 Asset extraction gap check.** Compare the 296 preserved downloads and 47 inline references against the live site for anything missed, such as responsive variants, favicons and OG images. Most extraction is already complete. The real gap is rights clearance.
  - **M2 Mux recovery feasibility.** Only after an R4 decision. Confirm which of the 28 references are your own content. Determine the highest available rendition. Weigh rendition quality against obtaining the masters from the original export or project files, which remains preferable.
  - **M3 FFmpeg evaluation.** FFmpeg is free and open-source and is not installed on this machine. Use it as a local tool only, never as a package dependency. Plan derivatives from the masters: H.264 MP4 with faststart, posters, and optional AV1 or WebM, compared visually against the source clips.
  - **M4 Cloudflare R2.** Free tier for storage, operations and egress (verify current limits). Per-file size suitability; the 50 MB Showreel may exceed static-asset per-file caps on some hosts. Custom-domain delivery, range requests and caching.
  - **M5 Hosting comparison.** Compare Vercel Hobby or Pro with Cloudflare across commercial-use eligibility, limits, cost and Next.js 16 compatibility.
    - The site is fully static, so `output: "export"` on Cloudflare static assets would add no dependencies. It needs `next/image` set to unoptimized or a custom loader, plus 404 handling.
    - The alternative is the OpenNext Cloudflare adapter, which adds a dependency and needs Wrangler.
    - The original plan, docs and AGENTS.md name Vercel as the confirmed target. Changing that needs a recorded decision.
- **Phase 8.** Add international-client readiness: metadata, OG and social images, structured data, performance on a global CDN, and a booking and contact review. List any content changes separately as approved deviations from parity.
- **Phase 10.** Make the hosting choice from M5. Keep Framer live until Phase 11 sign-off.

## 10. Inconsistencies between documentation and implementation

| Location | Issue |
| --- | --- |
| `docs/ROADMAP.md` status table | Phases 3, 4 and 5 say "Not started" although they are approved and committed. Phase 6 is correct. |
| `docs/BLUEPRINT.md` status line and the "Audit-backed implementation proposal" | Says "Phase 4 awaits explicit authorization" and "no production portfolio pages/assets have been implemented". Both are stale. |
| `README.md` | "Exact dependency versions remain a Phase 2 decision" and "Phase 1 plans only; no installation or implementation" are stale. The documentation list stops at Phase 1. It points to preview servers on 3101 and 3102, which were not running during this audit. |
| `README.md` / `package.json` | Validated with npm 11.13.0, but npm 12.0.2 is installed. |
| `docs/PROGRESS.md` | The checkpoints section lists only Phase 0 and 1 hashes. The deferred item "Exact motion calibrated in Phase 6" remains unchecked, which is accurate since motion is provisional, but it is not cross-referenced to D077. |
| `docs/ARCHITECTURE.md` | Lists `src/lib/animation` as registration only. It now also holds `motion-curves.ts` and `visible-track.ts`. `tests/fixtures` is not mentioned. |
| `docs/TESTING-GUIDELINES.md` | Early sections still describe Phase 2-era results and the opt-in parity suite as "intentionally unset in Phase 2". Phase 3 visual output is described under `.git/phase3/visual`. |
| D077 vs Git | D077 authorized the Phase 6 commit and push, but HEAD is still `22542a9`. |
| AGENTS.md | Contains the block that `next dev` regenerates ("This is NOT the Next.js you know"). It is expected and should be committed with the next checkpoint so the tree stays clean. |

No mismatch was found between the Phase 6 closure inventory (93 paths) and the actual working tree.

---

Stopped here for approval. No phase work has started.
