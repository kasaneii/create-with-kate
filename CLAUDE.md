# Create with Kate — Claude Code instructions

The approved project instructions live in AGENTS.md and are imported here. They take precedence over this file.

@AGENTS.md

## Orientation

- Current state and handover audit: [docs/migration/CLAUDE-CODE-HANDOVER.md](docs/migration/CLAUDE-CODE-HANDOVER.md)
- Latest closed phase: [Phase 6 closure](docs/migration/PHASE-6-CLOSURE.md) (D077), committed as 5c755d2 and pushed. Phase 6H/6H.1 homepage refinements: [report](docs/migration/PHASE-6H-REPORT.md) (D078, D079), committed as 8245f4d. Phase 7A.1 (shared CTA, Resume navigation, Contact gradient, fixed header) was approved under D080 and committed as "feat: unify portfolio CTA and persistent navigation": [report](docs/migration/PHASE-7A1-REPORT.md). Phase 7A.2 (listing CTA framing on all 16 project routes under D081, bottom-edge blur, Contact footer, Firefox font weight) was approved under D082 and committed as "fix: refine project CTA gradients and footer spacing": [report](docs/migration/PHASE-7A2-REPORT.md). The Phase 7A responsive audit was approved under D083 and committed as "fix: optimize responsive layouts and breakpoint behavior": [report](docs/migration/PHASE-7A-REPORT.md). Phase 7B (cursor, touch and device interactions) was approved under D084 and D085 and committed as "feat: refine cursor and device interactions": [report](docs/migration/PHASE-7B-REPORT.md). Phase 7C.1 (Playground viewport and gestures, menu rotation, device checklist) was approved under D086 and committed as "fix: refine playground gestures and dynamic viewport behavior": [report](docs/migration/PHASE-7C1-REPORT.md). **Phase 7 is closed under D087** ([closure](docs/migration/PHASE-7-CLOSURE.md)); all physical-device checks are a required Phase 9 gate. Phase 7D (asset discovery) is read-only until recovery is approved; Phase 7D.1 reconciled the inventory and created the verified local backup under D088 ([report](docs/migration/PHASE-7D1-REPORT.md)); Phase 7D.2 (D089) created the master archive at `C:\Users\Pearzel\Documents\Portfolio Assets\create-with-kate\` and integrated the Phosphor icons ([report](docs/migration/PHASE-7D2-REPORT.md)), approved and closed under D090 and committed as "feat: recover portfolio assets and restore original iconography"; Phase 8 has not been authorized. Proposed decisions P021–P027 in the decision log are assessments only.
- Decisions: [docs/DECISION-LOG.md](docs/DECISION-LOG.md). Asset and video gates: [04-ASSET-INVENTORY.md](docs/migration/04-ASSET-INVENTORY.md), [09-VIDEO-INVENTORY.md](docs/migration/09-VIDEO-INVENTORY.md), [11-RIGHTS-REVIEW.md](docs/migration/11-RIGHTS-REVIEW.md).
- Architecture, motion and testing: [ARCHITECTURE.md](docs/ARCHITECTURE.md), [ANIMATION-GUIDELINES.md](docs/ANIMATION-GUIDELINES.md), [TESTING-GUIDELINES.md](docs/TESTING-GUIDELINES.md).
- Read `node_modules/next/dist/docs/` before writing Next.js code (Next 16.5.1).

## Working rules for Claude Code

- Work only in `C:\Users\Pearzel\Documents\GitHub\create-with-kate` on `migration/framer-to-nextjs`. Never touch `main`, other repositories or global Git config.
- Every phase or batch needs an explicit owner instruction. Finish with validation, documentation and a report, then stop and wait. Do not stage, commit, push, merge, deploy, upload media, buy services or change DNS without explicit approval for that specific action.
- Never discard uncommitted work. Never update or overwrite original Framer references under `docs/migration/` (screenshots, evidence, references are local-only and Git-ignored).
- GitHub: Git uses the repository-local kasaneii credential helper. `ax-support` stays the default `gh` account; do not switch it or use plain `gh` to manage this repository. Never print tokens or helper output.
- Proposed objectives (asset/Mux recovery, FFmpeg, Cloudflare R2/hosting, international-client readiness) are assessment items, not authorization. AGENTS.md currently forbids reconstructing streams; that needs an explicit owner decision before any Mux rendition recovery.

## Commands (Windows)

Use `npm.cmd` / `npx.cmd`. Preview: `npm.cmd run dev` at http://127.0.0.1:3000/. Checks: `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test` (dev server on 3100), `PW_SERVER_MODE=production` after a build (3101), `npm.cmd run test:visual` (Chromium, immutable references). A root `npm.cmd run build` replaces the retained Phase 5 baseline build in `.next`; get approval before rebuilding at the root.
