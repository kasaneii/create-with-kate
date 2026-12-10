# Reference Storage Review

> Historical initial audit snapshot. Storage separation is now approved; see [current closure inventory](closure-inventory.json) and [backup/storage plan](10-STORAGE-PLAN.md). Bulk references remain intact and excluded from Git.

Initial local-reference snapshot. Bulk files remain local and excluded; reviewed metadata is approved for Git. All sizes are bytes.

| Category | Bytes |
| --- | --- |
| Screenshots | 543770972 |
| Assets including inline SVG | 186797760 |
| Recordings | 10444979 |
| All binary references including previews | 741823337 |

## Largest files

| Path | Bytes |
| --- | --- |
| references/assets/videos/f9539380c826bf83.mp4 | 50130642 |
| references/motion/page@afc31f50471282e99360f919a31224be.webm | 10444979 |
| screenshots/work--twlvone/1920x1000/revealed-full-page.png | 10386159 |
| screenshots/work--alex-carter/1920x1000/revealed-full-page.png | 9871109 |
| references/assets/images/ec74155eaa1e5bab.png | 9019110 |
| screenshots/work--pink-parlour/1920x1000/revealed-full-page.png | 8997889 |
| screenshots/work--riceville-autobody-trailer-llc/1920x1000/revealed-full-page.png | 8107623 |
| screenshots/work--jaruda-aesthetics/1920x1000/revealed-full-page.png | 7878321 |
| screenshots/work--maxsupport/1920x1000/revealed-full-page.png | 7506978 |
| screenshots/work--techsourcify/1920x1000/revealed-full-page.png | 7407505 |
| screenshots/case-study--upcountry-manpower-agency/1920x1000/revealed-full-page.png | 7374786 |
| screenshots/work--pruvia-marketing/1920x1000/revealed-full-page.png | 7061330 |
| screenshots/work--twlvone/1440x1000/revealed-full-page.png | 7052672 |
| screenshots/work--the-builder-brand/1920x1000/revealed-full-page.png | 6798765 |
| screenshots/home/1440x1000/revealed-full-page.png | 6442183 |

Downloaded URL records: 296. Unique downloaded files: 296. Duplicate URL records sharing a hash: 0. Inline vectors: 47.

Do not stage binary references automatically. Reviewed documentation/manifests/reusable tooling are approved for Git; screenshots, videos, original assets and public CV remain local and excluded. Keep current local references available. Git LFS or external storage requires owner approval. The largest MP4 is near 50 MB; total size, not just per-file limits, makes a bulk commit inappropriate. No LFS or external storage was configured.

The full migration folder, including large raw DOM/computed-style JSON, is approximately 934 MB. Exact bytes at validation are recorded in validation.json. Treat raw evidence as part of the storage review; the normal-Git recommendation applies only to reviewed, suitably sized documents/manifests/tooling.
