# Approved Reference Storage and Checkpoint Plan

Owner approval: 2026-12-10. The tables below preserve the approved pre-closure baseline; bytes are uncompressed decimal bytes, not current commit size. [storage-review.json](storage-review.json) classifies every file. No reference was deleted or moved. Scoped .gitignore exclusions are approved and applied; no deployment configuration was created. Closure filtering and additional documentation alter A/B counts: see [closure inventory](closure-inventory.json).

## Categories

| Category | File count | Bytes | Location and Git recommendation | Production deployment |
| --- | --- | --- | --- | --- |
| A | 66 | 7411803 | Existing root/docs paths; reviewed documentation, compact manifests and reusable scripts in Git after approval | Exclude audit material from production bundle |
| B | 894 | 742881029 | Keep screenshots, raw evidence, recordings and one-time transformations local; exclude from Git | Exclude audit material from production bundle |
| C | 356 | 187520774 | Keep reference originals local; individually review future public/images, icons, fonts, videos copies | Only approved production copies, never entire reference tree |

Category C is a **review queue**, not production approval. It includes 296 initial downloads, 47 inline references and 13 additional posters. One inline HTML-bearing SVG snapshot is reference-only. General Sans public redistribution is restricted. These exceptions must remain excluded until resolved.

| Storage measure | Bytes |
| --- | --- |
| Initial 296 downloaded files | 186761017 |
| 13 additional poster downloads | 723014 |
| 567 matrix screenshots | 527034768 |
| 53 interaction screenshots | 16736204 |
| Completed interaction recording | 10444979 |
| Interaction screenshots + recording | 27181183 |
| All screenshot directory files | 543770972 |
| Entire audit folder | 937758924 |
| Entire working tree excluding .git | 937813606 |
| Audit browser temporary files under .git | 341411 |

Temporary audit files: 87 files, already outside Git tracking. They are additional to working-tree totals. The underlying repository history/configuration is intentionally excluded from this audit-storage count.

## Largest files by category
### Category A

| Path | Bytes |
| --- | --- |
| docs/migration/design-manifest.json | 4258357 |
| docs/migration/asset-manifest.json | 642183 |
| docs/migration/rights-inventory.json | 597070 |
| docs/migration/route-manifest.json | 451936 |
| docs/migration/storage-review.json | 356883 |

### Category B

| Path | Bytes |
| --- | --- |
| docs/migration/references/motion/page@afc31f50471282e99360f919a31224be.webm | 10444979 |
| docs/migration/screenshots/work--twlvone/1920x1000/revealed-full-page.png | 10386159 |
| docs/migration/screenshots/work--alex-carter/1920x1000/revealed-full-page.png | 9871109 |
| docs/migration/screenshots/work--pink-parlour/1920x1000/revealed-full-page.png | 8997889 |
| docs/migration/screenshots/work--riceville-autobody-trailer-llc/1920x1000/revealed-full-page.png | 8107623 |

### Category C

| Path | Bytes |
| --- | --- |
| docs/migration/references/assets/videos/f9539380c826bf83.mp4 | 50130642 |
| docs/migration/references/assets/images/ec74155eaa1e5bab.png | 9019110 |
| docs/migration/references/assets/images/ccbadc7b122b292f.png | 5418266 |
| docs/migration/references/assets/images/867998122627747a.png | 5352126 |
| docs/migration/references/assets/images/0225ab4790786617.png | 5122861 |

## Platform checks — official documentation reviewed 2026-12-10

GitHub warns above 50 MiB, blocks files above 100 MiB, and browser uploads are limited to 25 MiB. It recommends keeping repositories ideally below 1 GB and strongly below 5 GB. Current inventory has 0 files above 50 MiB and 0 above 100 MiB. The 50,130,642-byte showreel is about 47.8 MiB, below the Git warning threshold but above browser-upload capacity. Bulk history growth remains a concern. [GitHub limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github).

Vercel documents total CLI source-upload limits of 100 MB Hobby / 1 GB Pro and a 15,000 source-file CLI limit. These are workflow-specific, not a blanket 100 MB per-video rule. The complete audit folder exceeds the Hobby upload allowance and must not be deployment input. Unknown original video sizes may require a different delivery plan. [Vercel limits](https://vercel.com/docs/limits). Current bandwidth/fair-use checks and the cost-minimizing video proposal are in [video inventory](09-VIDEO-INVENTORY.md); recheck before deployment.

## Approved Phase 1 commit scope

Only category A files that are new/modified relative to the Phase 0 checkpoint: six updated project Markdown files, the eight original audit reports plus final-review supplements, compact route/component/design/animation/video/font/rights/storage manifests, validation summaries, proposed exclusion text and reusable audit scripts. Existing unchanged Phase 0 files need no new commit entry. The 4.26 MB design manifest is retained because its measured style/layout details are useful for parity; large raw DOM/network files remain excluded. Historical generators and old snapshot validators are excluded because they embed superseded state or machine-specific assumptions.

Exclude all screenshots, recordings, raw DOM/network/style evidence, original asset binaries, font binaries, CV, poster binaries, temporary browser data and one-time documentation transformation scripts. A references will link to locally excluded B/C files: preserve relative layout and the backup index for collaborators rather than pretending those files are on GitHub. [Proposed Git exclusions](proposed-git-exclusions.txt) and [deployment exclusions](proposed-deployment-exclusions.txt) document the approved Git exclusions and future deployment exclusion requirement. No deployment exclusion configuration is applied in Phase 1. No LFS, external storage or hosting was configured.

## External backup proposal - awaiting destination approval

Proposed destination: C:\Users\Pearzel\Documents\Portfolio Audit Backups\create-with-kate\phase-1-2026-12-10. This is outside the authorized repository; it has not been created, accessed or approved. Required payload is approximately 938 MB for the complete current working-tree documentation and references, plus a SHA-256 index; reserve at least 1.2 GB free (2 GB preferred for headroom). Original videos are additional and their size is unknown. See closure-inventory.json for exact current B/C and working-tree totals. A second directory on the same disk does not protect against disk failure; an owner-selected external disk is preferable, with a second offline copy for irreplaceable originals.

1. Stop audit writers and record the current Phase 0 Git hash, source capture dates and all reference manifests.
2. Copy durable B references plus all C originals/posters to an owner-selected second local/external disk outside the repository, retaining relative paths; do not move or delete the working copy.
3. Generate a complete SHA-256 backup manifest, compare file counts/bytes/hashes, and open representative screenshots/video/PDF/font records from the backup. Existing asset/screenshot hashes support the first validation.
4. Keep a dated immutable copy and a second independent/offline copy for irreplaceable masters. Apply appropriate access controls for client/portrait/CV content.
5. Test restoration into a separate owner-approved location before considering the backup usable. Back up new originals again before any derivative encoding.

This is a procedure proposal, not a completed backup. The destination above is proposed only; no destination was approved or written. Wait for owner approval before creating it. Ephemeral browser caches can remain locally preserved without being part of durable reference backup; record that exclusion explicitly. No paid or cloud service is assumed.
