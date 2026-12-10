# Audit Tooling

Run retained scripts from the portfolio repository root on migration/framer-to-nextjs. repository-root.cjs verifies the root, remote and branch. No script installs packages, commits, pushes or authorizes a phase transition.

Capture scripts use an already available Playwright module: normal module resolution or the PORTFOLIO_AUDIT_PLAYWRIGHT environment variable pointing to an approved existing installation. No work-project path is embedded. Do not install dependencies during Phase 1 closure. Browser temporary files stay under .git/phase1-audit-temp.

Capture/discovery/video/interaction scripts write local references and contact the public source. They preserve the audit methods but rerunning them can overwrite historical captures. Do not rerun captures without a new authorized evidence task and a preservation plan. Signed media parameters are redacted by the shared writer. No script is production application code.

Run node docs/migration/tooling/validate-closure.cjs to verify local preserved references and update closure-validation.json before a checkpoint. Add --check-only to validate without writing a report. Complete references are deliberately excluded from Git: a fresh clone needs the approved restored local evidence to run full validation. No missing evidence is treated as a pass.

Historical generators and snapshot validators remain locally preserved and narrowly ignored. They contain obsolete approval states or machine-specific assumptions and are not reusable checkpoint tooling. The current Markdown and manifests are authoritative. Do not rerun historical generators to update approved decisions.

The retained 4.26 MB design manifest is deliberate: it preserves measured computed-style/layout evidence required to reproduce source geometry. Its provenance and state limits are documented. Bulk DOM/network evidence, binaries and historical transformations are excluded.
