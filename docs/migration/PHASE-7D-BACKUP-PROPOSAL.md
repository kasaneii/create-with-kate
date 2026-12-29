# Phase 7D — Reference backup proposal (update)

**Status update, 2026-12-29 (Phase 7D.1, D088): the local backup was approved and created.**

| Item | Result |
| --- | --- |
| Location | `C:\Users\Pearzel\Documents\Portfolio Audit Backups\create-with-kate\2026-12-29\` (dated `2026-12-29`, not the `2026-12-28` proposed below) |
| Size | 1,931 files, 991,364,008 bytes |
| SHA-256 | All copied files match the source; a second `sha256sum -c` pass: all OK |
| Restore test | 139 sample files restored: 0 mismatches |
| Source | 0 source files changed |
| Protection | Snapshot files are read-only; the restore procedure is in `README.txt` |

Tier 2 (the `.git/phase*` QA comparison sets) was excluded as redundant generated evidence. The original-capture interaction references inside `docs/migration/evidence` were included.

**Outstanding:** a second copy on an external disk. No other drive was selected or written to.

Details: [Phase 7D.1 report](PHASE-7D1-REPORT.md#2-verified-local-backup-d088). The original proposal below is kept for the record.

---

Original status: proposal for owner approval (2026-12-28). This updates the [storage plan's backup proposal](10-STORAGE-PLAN.md#external-backup-proposal---awaiting-destination-approval) with current sizes.

## 1. Destination

Proposed: `C:\Users\Pearzel\Documents\Portfolio Audit Backups\create-with-kate\2026-12-28\`

This is on drive C:, the same physical disk as the repository, so it protects against accidental deletion in the repository but **not** against disk failure. Recommended: use it as the first copy, plus a second copy on an external or offline disk the owner chooses, especially for irreplaceable masters (original videos when delivered).

## 2. Space

| Set | Files | Bytes |
| --- | --- | --- |
| Tier 1: preserved originals (`docs/migration/references`: 343 assets, 13 posters, 1 motion recording) | 357 | 197,965,753 |
| Tier 1: matrix screenshots (`docs/migration/screenshots`) | 567+ | 543,770,972 |
| Tier 1: raw evidence (`docs/migration/evidence`) | — | 240,799,509 |
| Tier 1: manifests and documentation (`docs/migration`, other files) | — | 7,987,534 |
| **Tier 1 total** (1,799 files under references, screenshots and evidence, plus documentation) | ≈ 1,800 | **≈ 0.99 GB** |
| Tier 2 (optional): local QA evidence under `.git/phase*` (Phases 4–6 comparison sets) | — | 1,610,430,311 (≈ 1.61 GB) |
| Future: original video masters | unknown | unknown (allow 1–10 GB) |

Free space on C: is about 279 GB, which is ample. Reserve at least 2 GB for Tier 1 alone, or 4 GB with Tier 2. Size an external disk for video masters once they arrive.

## 3. Files requiring backup

- **Required:** Tier 1 in full, keeping relative paths: `docs/migration/references/`, `screenshots/`, `evidence/` and all manifests (`*.json`, `*.md`) under `docs/migration/`.
- **Recommended:** Tier 2 `.git/phase*` folders (local comparison evidence that is costly to regenerate). The Git object store itself is already on GitHub.
- **Later:** every newly recovered master (Phase 7D targeted downloads, video exports), backed up *before* any derivative is made.
- **Excluded:** `node_modules`, `.next`, `test-results`, scratch builds and browser caches (all reproducible).

## 4. SHA-256 integrity plan

1. Before copying, write `backup-manifest.json` listing each file's relative path, size and SHA-256. Cross-check against the existing hashes: 567 screenshot-manifest entries, 54 supplementary entries, 296 asset-manifest entries and 13 posters.
2. Copy with a tool that preserves timestamps (for example `robocopy /E /COPY:DAT /DCOPY:T`, with no `/MIR` and no `/MOV`), from the repository to the destination only. The working copy is never moved or deleted.
3. Recompute SHA-256 at the destination. The backup is valid only if every count, size and hash matches; record the result in `backup-verification.json`.
4. Make the dated folder read-only after verification.

## 5. Restore verification plan

1. Restore into a separate, owner-approved temporary folder (not the repository).
2. Recompute hashes against `backup-manifest.json`.
3. Open samples: screenshots, the showreel MP4, the CV PDF, a font (FontTools or browser), and the evidence galleries.
4. Record the result. Delete the temporary restore only with owner approval.

## 6. Master asset archive structure (recommended)

```
Portfolio Audit Backups\create-with-kate\
  2026-12-28\                       dated, read-only snapshot
    docs\migration\references\...   original relative paths
    docs\migration\screenshots\...
    docs\migration\evidence\...
    docs\migration\*.json, *.md
    git-qa-evidence\phase4b ... phase6g   (optional Tier 2)
    backup-manifest.json
    backup-verification.json
  masters\                          irreplaceable originals, added as they arrive
    videos\video-original-01 ...    with source note and SHA-256
    7d-recoveries\                  targeted downloads, with SHA-256
  README.txt                        what each folder is and how to verify it
```
