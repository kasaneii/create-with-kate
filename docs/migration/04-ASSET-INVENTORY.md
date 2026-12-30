# Asset Inventory and Preservation

> Owner final approval - 2026-12-10: Phase 1 audit approved and closed; documentation checkpoint/push authorized. Video delivery is explicitly resequenced for initialization and non-video work. Mandatory originals, rights, endpoint confirmation and exact motion remain later dependent gates. Phase 2 awaits a separate start instruction. See [closure decisions](PHASE-1-CLOSURE.md).

[asset-manifest.json](asset-manifest.json) is the asset register: source URL, ID, source usage, variants, type/content type, byte size, dimensions when applicable, local path, hash, validation, duplicate and licensing status.

## Results and completeness

296 accessible URL records were downloaded successfully, representing 296 distinct SHA-256 byte hashes. Discovery normalized equivalent source URLs and preserved original image quality instead of downloading every resized rendition separately. Responsive variant URLs remain mapped in the manifest. No image was recompressed.

47 distinct inline SVG/DOM snapshots were retained. XML validation accepts 46. One technology heading snapshot contains HTML inside foreignObject with an HTML-style br tag and is not a standalone valid SVG file. Preserve it as reference-only markup; recreate the heading semantically from recorded text/styles. Do not ship it as an image. This is separate from the 296 validated downloads.

The initial audit recorded 15 distinct Mux HLS playback IDs without original exports; final iframe review expands the inventory to 28. For the original 15, both highest.mp4 and high.mp4 returned HTTP 404: 30 initial endpoint checks in [stream availability](evidence/stream-availability.json). The earlier before-implementation requirement is superseded by explicit owner resequencing: originals remain mandatory before dependent completion/deployment, but do not block initialization or non-video development. Posters and playback references are preserved. No stream reconstruction or substitute footage was attempted. This approved gap prevents claiming complete independent media readiness.

One directly accessible showreel MP4 was preserved (50,130,642 bytes). Public CV PDF, images, icons, social images, backgrounds and used font files were also preserved. The [storage inventory](storage-inventory.md) lists sizes and largest files. These counts are different categories, not a claim of 358 production-ready assets.

## Validation

Downloaded images were browser-decoded; font files passed format signature checks; MP4 passed container signature/metadata checks; PDF passed its signature and public response check. SHA-256 is retained per downloaded file. Final validation rechecks bytes and hashes. Signature validation alone does not certify every glyph, video frame or PDF page.

Font-face declarations include unused variants/subsets. Actual loaded fonts plus observed used-family/style/weight matches were preserved; no blanket permission to ship every declared font is implied. Inline XML validation is recorded in [final observations](evidence/final-observations.json).

## Rights and personal content

Owner-published portfolio references were preserved under audit authorization. Publication does not prove third-party reuse rights. Font licensing, client artwork/logos, screenshots, testimonial portraits and other third-party assets require production review. Do not mark them licensed simply because a download succeeded.

The public CV and page evidence contain owner-published contact information and employment history. They are intended audit content, not authentication credentials; review them before any later Git inclusion. No private contact source or account data was downloaded. Transient signed media parameters are redacted in saved evidence.

## Production plan and storage decision

After approval, map verified files to descriptive paths in public/images, public/icons, public/videos and public/fonts, retaining a source-to-production mapping. Use local licensed fonts and self-host required assets independently of Framer. Decide video encoding/hosting after original exports arrive; do not substitute generic placeholders or rely on Framer's runtime.

Normal Git is approved for reviewed docs/manifests/reusable scripts; the historical binary reference set stays local and excluded under the approved storage plan. Keep local originals and screenshots available for implementation. Do not bulk-stage them. No Git LFS, external storage or production asset directories were configured.

The initial 15-reference list remains in asset-manifest.json as historical evidence. The current complete 28-ID page/section map is video-inventory.json; resolve owner export identity/delivery before dependent media implementation. Rights clearance and the foreignObject reference-only classification remain explicit acceptance conditions.

## Final review correction and rights/storage disposition
Current video scope and every requested playback field are in [09-VIDEO-INVENTORY.md](09-VIDEO-INVENTORY.md). The original 296 downloads remain unchanged; 13 additional posters are in evidence/additional-video-metadata.json and references/video-posters/. Rights and font provenance are separately classified in [11-RIGHTS-REVIEW.md](11-RIGHTS-REVIEW.md). Rights isolation can allow initialization after authorization; production use still requires clearance. Updated storage/category totals are in [10-STORAGE-PLAN.md](10-STORAGE-PLAN.md). Earlier byte counts in this document describe the original snapshot.

## Phase 7D.4B showreel integration (D094, closed under D095)

The homepage showreel (asset-052) is integrated:
- **Video:** the two approved Phase 7D.4A renditions, copied byte for byte from `09-production-optimized/showreel`, at `public/media/video/showreel-1080p.mp4` (14,124,475 bytes, 810px and wider) and `showreel-720p.mp4` (7,636,175 bytes, below 810px).
- **Poster:** three WebP widths of the representative frame 72 at `public/media/home/showreel-poster-frame72-*.webp` (85,914 bytes in total; D095). The frame-0 poster source stays archived, and its derivatives were removed.

Totals after integration:
- Integrated records: 260.
- Intentionally not rendered: 72 (the showreel MP4 is no longer in that group).
- Production derivatives: 679 files, 62.41 MB.
- `public/media`: 62.66 MB (678 derivatives + `provenance.json`; the 679th derivative is `src/app/icon.png`).

The 28 project videos are unchanged. See the [Phase 7D.4B report](PHASE-7D4B-REPORT.md) and `summary.phase7d4b`.

## Phase 7D.3 status (D091, closed under D092) — read this before the tables below

D091 records the owner's confirmation that every original portfolio asset is theirs or authorized, and removes the per-asset permission gates. D092 approved and closed Phase 7D.3.

At closure, 236 records render from optimized local derivatives built from the master archive by `scripts/media/build-media.mjs`: 673 files in `public/media/` plus `src/app/icon.png` (674 derivatives, 40.56 MB; 40.81 MB including `provenance.json`).
- The four earlier-phase images (Hero gradient 003, testimonials transition 025, contact gradient 033, booking portrait 034) and the five Hero thumbnails moved from `next/image` and `public/images` to the same pipeline.
- `public/images` is retired. No page uses a runtime image optimizer.

The "pending rights clearance" and "reserved geometry" entries in the tables below are therefore **superseded for every image, logo, icon, texture, portrait, sharing image, the hover sound and the CV PDF**. Per-asset placement, settings and production paths are in [asset-inventory-7d.json](asset-inventory-7d.json) and `public/media/provenance.json`; the summary is in the [Phase 7D.3 report](PHASE-7D3-REPORT.md).

### Reconciled totals (2026-12-30)

| Measure | Count |
| --- | --- |
| Logical records | 407 (404 at the 7D.2 closure + the three hover logos `asset-7d-10` to `asset-7d-12`) |
| Unique physical local files (by SHA-256) | 368 (187.5 MB) |
| Master archive | 393 files (252 unique masters, 130 Framer derivatives, 11 licences, provenance and manifest files); 188.0 MB |
| Integrated | 259: 236 as Phase 7D.3 derivatives, 13 OFL fonts and 10 Phosphor icon components from earlier phases |
| Reference only | 47 inline-markup snapshots |
| Intentionally not rendered | 73: 41 font files, 15 Mux thumbnails, 13 Mux video posters, the showreel MP4, ArrowRight, asset-002, the spinner asset-7d-09 |
| Placeholder-backed / missing videos | 28 / 28 (Mux playback IDs; originals required) |
| Pending fonts | 1 (General Sans, asset-296: official ITF package required) |
| Production derivatives | 674 files, 40.56 MB (responsive widths are not counted as records) |

Availability, integration, quality and licensing stay separate fields in the JSON (`availability`, `integration`, `qualityClass`, `rightsClearance`/`publicationPermission`); see `summary.phase7d3Closure`.

Still open after 7D.3:

| Item | Status |
| --- | --- |
| 28 project videos and their Mux posters (the showreel is integrated under D094) | Mandatory video gate unchanged. Slots stay provisional; no stream reconstruction. Prepared in [PHASE-7D4-VIDEO-READINESS.md](PHASE-7D4-VIDEO-READINESS.md). |
| Fonts | OFL families keep D042; General Sans still needs the official ITF package. |
| Work listing spinner (asset-7d-09) | Archived, not placed: the source keeps it invisible because all projects load at once. |
| asset-002 | Archived, not placed: quantized copy of asset-053, which the Work detail pages inherit. |

## Outstanding homepage assets through Phase 4C

This list consolidates all ten implemented homepage sections and was verified in Phase 4E. Numbered asset links identify the original Framer source. Retained local paths, integrity hashes and formats are in [asset-manifest.json](asset-manifest.json). Video preview identifiers and original export status are in [video-inventory.json](video-inventory.json). The six approved Hero images and cleared local fonts stay in production. Phase 4D reuses the existing owner-cleared booking portrait. No new production asset clearance was granted.

| Section / purpose | Original source or audit identifier | Availability and rights | Required resolution and impact |
| --- | --- | --- | --- |
| Hero grain | [asset-051](https://framerusercontent.com/images/g0QcWrxr87K0ufOxIUFBakwYA8.png) | **Pending rights clearance and Phase 6 implementation.** 400px PNG retained, rights pending | Clear the texture or approve a rights-safe equivalent for Phase 6. Blocks settled visual parity. |
| Hero blue color field | Live canvas host; [rendering evidence](03-ANIMATION-AUDIT.md#phase-4b-hero-effects-evidence) | **Pending Phase 6 implementation.** No separate approved file. Original rendering parameters unverified. | Reconstruct and validate responsive canvas appearance and motion in Phase 6. Blocks settled visual parity. |
| Introduction | Gradient asset-003, overlapping Hero art | **Ready for integration and already integrated.** Approved and bundled | No additional outstanding asset for this section. |
| Showreel | [video-direct-01](https://framerusercontent.com/assets/T4zY9LY1lnspcsqYoEkX4awwjPg.mp4) | **Pending owner-provided asset, rights clearance and hosting or delivery decision.** 31.58s published sample retained. Authoring master, picture/music rights and production delivery pending. | Clear the exact original and self-host it. Blocks playback, visual parity and Showreel release. |
| Work history desktop hover backgrounds | [asset-058](https://framerusercontent.com/images/hKDoSSaqvNGHX5jdBn9JL4dq7o.jpg), [asset-059](https://framerusercontent.com/images/nNlAKElFCTlNNAPsTEahmsojEJU.png), [asset-060](https://framerusercontent.com/images/89C1O4TQBh6z3asE3SkFCruvEzw.png), [asset-061](https://framerusercontent.com/images/CGSKl2NWpO1TTZLf4Dw0YDiUUo.png); 061 used twice | **Pending rights clearance.** Retained; rights pending | Clear original imagery for the five note compositions. Blocks visual parity of hover state. |
| Work history desktop hover portraits | [asset-029](https://framerusercontent.com/images/Og5r6XzWx0cLrHSDYLvtJx0ARw.jpg), [asset-032](https://framerusercontent.com/images/Mi2HKRYy0xKLv3bsSr1gFM63RJc.jpg), [asset-031](https://framerusercontent.com/images/jA3z9oDJXfcStq9P5ZJMzTK2OfI.jpg), [asset-028](https://framerusercontent.com/images/gYwz35R5fB7EAXtyHhbaqRpNHBY.jpg), [asset-026](https://framerusercontent.com/images/Xr99ckIezF08YBWywTca71FsLs.jpg) in role order | **Pending rights clearance.** Retained; rights pending | Confirm image rights and attribution. Quote text and hover/focus remain available. Blocks visual parity of hover state. |
| Recent works project posters | [asset-004](https://framerusercontent.com/images/TTy62M0cNKnXTdUvNMt3NBI4Q.png), [asset-006](https://framerusercontent.com/images/BIxFdFYgmpZVBGWN4irHIjSg2I.png), [asset-008](https://framerusercontent.com/images/f2xpN7i5HgQtZuQMwqSdThn8.png), [asset-010](https://framerusercontent.com/images/20Zn8Il5CNifpOMSD462M4QPQY.png) in card order | **Pending rights clearance.** Retained. Asset-006 is cleared only for its Hero placement. | Clear all four card uses. Blocks visual parity. |
| Recent works project marks | [asset-005](https://framerusercontent.com/images/tKduo6PKCduJEeZfLl9TGSstKg.png), [asset-007](https://framerusercontent.com/images/d5tXYGptYvABRVoS3LHj9KElT0I.png), [asset-009](https://framerusercontent.com/images/DJ4MjJ36NaZdyGAgnXdo2AmOuY0.png), [asset-011](https://framerusercontent.com/images/YjydABEnaM3qDnvcUi85IkAZuwY.png) in card order | **Pending rights clearance.** Retained; rights pending | Confirm project/client mark use. Blocks visual parity. |
| Recent works preview clips | video-original-03 (Sevendollarsites), -04 (Alex Carter), -02 (The Builder Brand), -01 (LumenVoice) | **Pending owner-provided assets, rights clearance and hosting or delivery decision.** Observed public playback identifiers. Original export files and hosting pending. | Match each master to its card and clear delivery. Blocks interactive previews, visual parity and release. |
| Recent works desktop transition ticker | Nine source frames in column order (064, 062, 079), (004, 078, 067), (069, 066, 068). Exact originals and retained files are in [asset-manifest.json](asset-manifest.json). | **Motion implemented in 6D. Rights pending.** All nine originals were identified. Existing Hero clearance does not cover these placements. | Clear and self-host each exact image. Frame geometry is integrated at 1728px and above. Check the clipped column motion with cleared artwork. Blocks visual parity. |
| Services imagery | [asset-012](https://framerusercontent.com/images/4injsnJhs1fUTFsX4fh5orihcZU.webp), [asset-013](https://framerusercontent.com/images/zZzHv11yTYhe1GJQgrzH1VaFhSQ.webp), [asset-014](https://framerusercontent.com/images/obUE1KosuooL7mWRQn4MoPQKmXI.webp) for Brand Strategy, Digital Design and Development | **Pending rights clearance.** Retained; rights pending | Confirm rights and integrate exact responsive crops. Blocks visual parity. |
| Services texture | Surface grain visible in preserved Services crops | **Local procedural approximation in 6D. Original not bundled.** Texture-to-source mapping and rights unconfirmed | Verify the source layer before integrating a cleared texture. Blocks surface parity. |
| Technology stack icons | [asset-015](https://framerusercontent.com/images/qOKyVnuQlYmnpL8dwQOMw8wPhA.png), [asset-016](https://framerusercontent.com/images/c36gzt8fJO5sEhPNImvUzUtkBE.png), [asset-017](https://framerusercontent.com/images/jFeyToeyczoxSvxDpCukm8ttj4.png), [asset-018](https://framerusercontent.com/images/vL0vP8sJ3AhOUI2ZdNnbfUQNNU.png), [asset-019](https://framerusercontent.com/images/ZpnjovbKCaIQYbvUHdSj3VrFAU.png), [asset-020](https://framerusercontent.com/images/6HdpFAj5hswP54PzswvSBZP0.png), [asset-021](https://framerusercontent.com/images/GJSpfwXXpmUSuXasL8cmZmvT314.png), [asset-022](https://framerusercontent.com/images/DiDVcEH6UewaLD52jqgacQCyrdQ.png), [asset-023](https://framerusercontent.com/images/T5jAWMTVBr4yjLz3Vd3ywKbH4wI.png), [asset-024](https://framerusercontent.com/images/uIFPgSDp4OOQwgf1qiMRBVOJysI.png) for React, Next.js, Tailwind CSS, Figma, Bootstrap, Framer, Shopify, WordPress, GitHub and GSAP | **Pending rights clearance.** Retained; trademark/redistribution clearance pending | Review each original mark. Link functionality remains available. Blocks visual parity. |
| Technology stack letter motion | inline-5833f2fc23a8, reference-only foreignObject snapshot; Phase 1 letter evidence | **Implemented in 6D with semantic text.** Evidence retained, generated HTML-bearing snapshot excluded | Verify the fitted early trigger and roll timing in 6G. |
| Testimonials transition artwork | [asset-025](https://framerusercontent.com/images/PABwGQNQH3Ocfpk9TRhFanxsk.png), [asset-033](https://framerusercontent.com/images/7SOjn3Y2Kq9YTFhfieWQeV5BYpo.png) at upper and lower transitions | **Cleared under D078 (owner artwork, 2026-12-18).** Phase 6H bundles the original bytes as `public/images/home/testimonials-transition.png` (025) and `public/images/home/contact-gradient.avif` (033, the full-size AVIF the live page receives; the archived palette PNG has a quantized-alpha patch), SHA-256 recorded, provenance in `public/images/home/provenance.json`. | Homepage transitions implemented and compared in [6H](PHASE-6H-REPORT.md). Phase 7A.1 adds the same 033 file to the 16 project-route CTAs and the same 025 file to the Contact page graphic, both confirmed against the live source by Framer image ID ([7A.1](PHASE-7A1-REPORT.md)). |
| Testimonial portraits and recurring mark | Portraits [asset-026](https://framerusercontent.com/images/Xr99ckIezF08YBWywTca71FsLs.jpg), [asset-028](https://framerusercontent.com/images/gYwz35R5fB7EAXtyHhbaqRpNHBY.jpg), [asset-029](https://framerusercontent.com/images/Og5r6XzWx0cLrHSDYLvtJx0ARw.jpg), [asset-030](https://framerusercontent.com/images/nEJywfw1ua78ClAPqDNPc34D4SM.jpg), [asset-031](https://framerusercontent.com/images/jA3z9oDJXfcStq9P5ZJMzTK2OfI.jpg), [asset-032](https://framerusercontent.com/images/Mi2HKRYy0xKLv3bsSr1gFM63RJc.jpg) in quote order; shared mark [asset-027](https://framerusercontent.com/images/liDp6RqOmZpoiyriU2da9i9ZRNM.png) | **Pending rights clearance.** Retained; rights pending | Confirm portrait and mark clearance. Quotes and attribution remain visible. Blocks visual parity. |
| Testimonials badge | Inline verification decoration in user-name rows, captured in raw testimonial evidence and reference images | **Pending rights clearance.** Exact independent original and rights unverified | Identify and clear the source or obtain owner decision before bundling. Blocks visual parity of the attribution row. |
| Contact CTA background and Testimonials transition | [asset-033](https://framerusercontent.com/images/7SOjn3Y2Kq9YTFhfieWQeV5BYpo.png), live Framer layer `Gradient 2 1` | **Cleared under D078 (owner artwork, 2026-12-18).** Original bytes bundled locally for the homepage. | Phase 6H replaced the fitted CSS field on the homepage with the original image ([6H](PHASE-6H-REPORT.md)). Phase 7A.1, on explicit owner instruction, renders the same layer in the shared CTA on /work, /case-study and all 14 project details. The live source uses this image ID on every one of those routes ([7A.1](PHASE-7A1-REPORT.md)). Phase 7A.2 crops it on all 16 project routes (D081) to the source /work framing (130% phone, 135% tablet and desktop, clipped at the CTA edges) ([7A.2](PHASE-7A2-REPORT.md)). |
| Contact CTA project-image ticker | Audit assets 035 to 043 in order. Exact Framer CDN sources, retained copies and hashes are in [asset-manifest.json](asset-manifest.json). | **Motion implemented in 6D. Rights pending.** Retained in audit; production rights pending | Clear each project image for this placement and host locally. The nine original frame geometries are reserved. Blocks visual parity. Validate the moving strip with cleared artwork. |
| Contact CTA booking portrait | [asset-034](https://framerusercontent.com/images/eMviZERw5bP3piGkwMs3mC1CST0.jpg), the shared local booking image | **Ready for integration and already integrated.** Owner granted reuse in D043; integrated | Available on hover and keyboard focus. Exact portrait and button transitions are Phase 6. |
| Shared header/menu/footer icon originals | Header and footer entries in [component inventory](../COMPONENT-INVENTORY.md), associated audit images and settled menu references | **Pending rights clearance.** Prior deferral still applies. The Footer's briefcase, book, Dribbble, GitHub and LinkedIn icon artwork remains uncleared. | Match cleared source marks and pictograms. Text links remain functional. Blocks visual parity. |
| Resume work-card arrow glyph and other Phosphor icons | Source uses Framer's Phosphor icon component (core 2.1.1 drawings): ArrowUpRight (regular and bold), ArrowUp (regular and bold), X, SealCheck (fill), MapPin, LinkSimple, DownloadSimple, Copy, DribbbleLogo, LinkedinLogo; ArrowRight is present but never visible | **Integrated under D089 (Phase 7D.2).** Exact MIT-licensed paths in `src/components/icons/phosphor.tsx` with `PHOSPHOR-LICENSE.txt`; no icon-library dependency. The D085 Resume arrow behaviour is unchanged. D090 adds the 11px homepage Recent works hover arrows below 1728px. See the [Phase 7D.2 report](PHASE-7D2-REPORT.md). | None for icons. |
| Release video gate | 15 mandatory originals; 28 total preview/detail references plus Showreel audit sample | **Pending owner-provided assets, rights clearance and hosting or delivery decision.** Original-to-preview mapping and total storage still unresolved | Obtain the 15 originals, identify any additional required masters and approve hosting. Blocks release. |

The 15 required originals are video-original-01 through video-original-15. The [video inventory](video-inventory.json) is the detailed mapping from each ID to its original playback reference, route, viewport, project label and player placement. Four of these IDs supply the homepage Recent works cards. The five observed preview IDs, ten observed detail IDs, and cross-route preview repeats are documented per placement. The 13 additional playback IDs and the separate Showreel sample remain in the same inventory. Masters, ownership clearance, and stable delivery are pending.

General Sans remains a separate licensing gate for the later resume email button. See [Phase 3 closure](PHASE-3-CLOSURE.md).

## Phase 5A listing placements

These placements use reserved geometry until rights, source masters and independent delivery are confirmed. The [asset manifest](asset-manifest.json) maps image IDs to original CDN provenance, retained copies and availability. The [video register](video-inventory.json) maps preview IDs to original playback references and observed placements. Existing Hero asset permissions do not extend to the Work cards. No new media was bundled.

| Work card | Poster | Mark | Preview |
| --- | --- | --- | --- |
| LumenVoice | asset-010 | asset-011 | video-original-01 |
| Alex Carter | asset-006 | asset-007 | video-original-04 |
| Pruvia Marketing | asset-056 | asset-092 | video-original-07 |
| Riceville Autobody & Trailer LLC | asset-246 | asset-247 | video-original-23 |
| Jaruda Aesthetics | asset-054 | asset-248 | video-original-24 |
| Sevendollarsites | asset-004 | asset-005 | video-original-03 |
| The Builder Brand | asset-008 | asset-009 | video-original-02 |
| TWLVONE | asset-069 | asset-249 | video-original-25 |
| Pink Parlour | asset-055 | asset-250 | video-original-26 |
| Maxsupport | asset-057 | asset-251 | video-original-27 |
| Techsourcify | asset-067 | asset-252 | video-original-28 |

| Case Studies card | Mark | Primary artwork | Secondary artwork (tablet and wide) | Wide video frame |
| --- | --- | --- | --- | --- |
| UMA | asset-186 | asset-202 | asset-203 | video-original-17 |
| Molly | asset-195 | asset-204 | asset-205 | video-original-20 |
| Oh! Japan | asset-188 | asset-206 | asset-207 | video-original-18 |

Image candidates are retained in the audit and rights clearance is pending for these placements. Playback references are available in the video register, with original exports, rights and production hosting pending. All 15 mandatory original videos remain a release requirement. Both listing pages reuse the approved booking portrait. The shared CTA gradient and ticker and the Footer icons carry forward their existing provisional status.

## Phase 5B project detail placements

The [asset manifest](asset-manifest.json) records the original image CDN paths and retained references. Image dimensions below are the audited original pixel dimensions. The [video register](video-inventory.json) records playback, poster and rendition references for the detail placements and for every required original.

| Component | Original IDs and dimensions | Resolution required |
| --- | --- | --- |
| Alex Carter cover and facts | Cover asset-084, 3200 x 1800 (16:9). Framer tool artwork asset-085, 1024 x 1024 (1:1). | Clear the detail placements and confirm production masters. Blocks visual parity. |
| Alex Carter gallery | asset-086, asset-089 and asset-090 at 3200 x 1800 (16:9). Paired asset-087 and asset-088 at 1920 x 1920 (1:1). Final mockup backdrop asset-091 at 1920 x 1080 (16:9). | Clear original artwork and confirm production masters. Reserved gallery frames preserve layout. |
| Alex Carter detail playback | video-original-22 within asset-091. Observed at 2134 x 1152, 1920 x 1036, 854 x 462 and 480 x 260 (about 1.85:1). Audit poster 71398ea5e86616b4.webp. | Obtain the original export, clearance and approved delivery. Blocks audited playback. |
| Alex Carter related cards | LumenVoice poster asset-010, mark asset-011, preview video-original-01. Pruvia Marketing poster asset-056, mark asset-092, preview video-original-07. | Clear these specific card placements. Hero thumbnail approval applies to the Hero placement. Preserve preview geometry pending rights and video masters. |
| Upcountry opening and closing collections | Opening assets 197, 198 and 199 and closing asset 200, all 1920 x 1080 (16:9). The IDs in the manifest are asset-197 through asset-200. | Clear original artwork and confirm masters. Preserve the observed frame proportions and clipping. |
| Upcountry detail playback | video-original-21 after asset-200. Observed at 1334 x 720, 854 x 460 and 480 x 260 (about 1.85:1). Audit poster 1f8757197d7dd962.webp. | Obtain the original export, clearance and approved delivery. Blocks audited playback. |
| Upcountry related cards | Molly poster asset-194, mark asset-195, video-original-20. Oh! Japan poster asset-187, mark asset-188, video-original-18. Main listing uses its separate Phase 5A artwork. | Clear these related-card placements and confirm original masters and approved video delivery. |

Both routes reuse the approved booking portrait, fonts and shared wordmark. Contact gradient and Footer icon clearance carry forward, and Upcountry also uses the provisional Contact CTA ticker. Its original editorial backdrop grain remains pending source and rendering verification in Phase 6. No new media entered production. The 15 mandatory originals remain a release gate. Resolve the additional observed detail placements before claiming playback parity, and obtain owner approval for hosting and delivery decisions.


## Phase 5C.1 Work detail placements

The [asset manifest](asset-manifest.json) maps the IDs to the original URLs and retained downloads. The [video register](video-inventory.json) maps the original playback references, poster paths and rendition details. Dimensions below are the original image dimensions or the observed video renditions. Wide artwork is 16:9 and the tool and side-by-side artwork are square. The common measured final player frame is about 1.85:1, including for the 16:9 Riceville and Sevendollarsites renditions.

| Project | Cover | Tool icon | Gallery images in source order | Final player backdrop | Detail video and retained audit poster |
| --- | --- | --- | --- | --- | --- |
| Pruvia Marketing | asset-131 (3200 x 1800) | asset-085 (1024 x 1024) | asset-132 (3200 x 1800); asset-133 (1920 x 1920) and asset-134 (1920 x 1920); asset-135 (3200 x 1800) and asset-136 (3200 x 1800) | asset-137 (1920 x 1080) | video-original-10 (1920x1036, 2134x1152, 854x462, 480x260), poster d6a233c4151e01d5.webp |
| Riceville Autobody & Trailer LLC | asset-139 (3200 x 1800) | asset-096 (512 x 512) | asset-140 (3200 x 1800); asset-141 (1920 x 1920) and asset-142 (1920 x 1920); asset-143 (3200 x 1800) and asset-144 (3200 x 1800) | asset-145 (1920 x 1080) | video-original-11 (1920x1080, 854x480, 480x270), poster 73ce9624b9ccaa0a.webp |
| Jaruda Aesthetics | asset-095 (3200 x 1800) | asset-096 (512 x 512) | asset-097 (3200 x 1800); asset-098 (1920 x 1920) and asset-099 (1920 x 1920); asset-100 (3200 x 1800) and asset-101 (3200 x 1800) | asset-102 (1920 x 1080) | video-original-05 (1920x1036, 2134x1152, 854x462, 480x260), poster cecac69f165a56bf.webp |
| Sevendollarsites | asset-147 (1600 x 900) | asset-148 (512 x 512) | asset-149 (1600 x 900); asset-150 (1920 x 1920) and asset-151 (1920 x 1920); asset-152 (1600 x 900) and asset-153 (1600 x 900) | asset-154 (1920 x 1080) | video-original-12 (1920x1080, 854x480, 480x270), poster b9121a07f348372d.webp |

The four pages display LumenVoice (poster asset-010, 2160 x 1449; mark asset-011, 100 x 100; preview video-original-01, up to 1440 x 1080) then Alex Carter (poster asset-006, 6000 x 4500; mark asset-007, 100 x 100; preview video-original-04, up to 1920 x 1080). Both cards display the preview in the audited Work media frame. The original URLs are in the same manifest and video register. Hero reuse approval for asset-006 remains specific to the Hero. Each image and poster is retained as an audit reference pending placement rights and production master confirmation. Playback requires the original exports, clearance and an owner-approved delivery decision. The 15 originals remain mandatory for release. Only the previously approved shared typography, wordmark and booking portrait are used on these four pages.


## Phase 5C.2 Work detail placements

The [asset manifest](asset-manifest.json) maps these IDs to original image URLs and retained audit downloads. The [video register](video-inventory.json) maps playback references, audit posters and rendition details. Wide image masters are 16:9, the paired artwork and tool icons are square, and the audited player frame is about 1.85:1. Video resolutions below are observed renditions.

| Project | Cover | Tool icon | Gallery images in source order | Final player backdrop | Detail video and audit poster |
| --- | --- | --- | --- | --- | --- |
| The Builder Brand | asset-165 (1600 x 900) | asset-148 (512 x 512) | asset-166 (1600 x 900); asset-167 (1920 x 1920); asset-168 (1920 x 1920); asset-169 (1600 x 900); asset-170 (1600 x 900) | asset-171 (1920 x 1080) | video-original-14 (1280x720, 854x480, 480x270), poster 23c05c87013f4b7a.webp |
| TWLVONE | asset-173 (1600 x 900) | asset-148 (512 x 512) | asset-174 (1600 x 900); asset-175 (1920 x 1920); asset-176 (1920 x 1920); asset-177 (1600 x 900); asset-178 (1600 x 900) | asset-179 (1920 x 1080) | video-original-15 (1920x1080, 854x480, 480x270), poster 5f891ce013e7bf0e.webp |
| Pink Parlour | asset-122 (3200 x 1800) | asset-123 (512 x 512) | asset-124 (3200 x 1800); asset-125 (1920 x 1920); asset-126 (1920 x 1920); asset-127 (3200 x 1800); asset-128 (3200 x 1800) | asset-129 (1920 x 1080) | video-original-09 (1920x1036, 2134x1152, 854x462, 480x260), poster 19bc8be219eac4c1.webp |
| Maxsupport | asset-113 (3200 x 1800) | asset-114 (512 x 512) | asset-115 (3200 x 1800); asset-116 (1920 x 1920); asset-117 (1920 x 1920); asset-118 (3200 x 1800); asset-119 (3200 x 1800) | asset-120 (1920 x 1080) | video-original-08 (1920x1080, 854x480, 480x270), poster 40c83826c6cb468d.webp |

The related cards use the same LumenVoice and Alex Carter poster, mark and preview placements and dimensions recorded in Phase 5C.1. All four pages reuse the approved shared typography, wordmark and booking portrait. Audit images and posters are retained locally. Production placement rights and masters are pending. Playback requires the owner-provided original exports, clearance and approved independent delivery. All 15 original videos remain mandatory for release.


## Phase 5C.3 final detail placements

The [asset manifest](asset-manifest.json) records original image URLs, original dimensions and retained audit downloads. The [video register](video-inventory.json) records playback provenance, audit posters and observed rendition dimensions. Final player frames are about 1.85:1. The Techsourcify tool artwork is a rectangular source within the existing square tool slot.

| Project | Cover or opening collection | Tool | Ordered gallery or closing artwork | Player backdrop | Detail video and audit poster |
| --- | --- | --- | --- | --- | --- |
| LumenVoice | asset-104 (3200 x 1800) | asset-085 (1024 x 1024) | asset-105 (3200 x 1800), asset-106 (1920 x 1920), asset-107 (1920 x 1920), asset-108 (3200 x 1800), asset-109 (3200 x 1800) | asset-110 (1920 x 1080) | video-original-06 (1920x1036, 2134x1152, 854x462, 480x260), audit poster 314819d979d46a19.webp |
| Techsourcify | asset-156 (1600 x 900) | asset-157 (1024 x 626) | asset-158 (1600 x 900), asset-159 (1920 x 1920), asset-160 (1920 x 1920), asset-161 (1600 x 900), asset-162 (1600 x 900) | asset-163 (1920 x 1080) | video-original-13 (1920x1080, 854x480, 480x270), audit poster 799240872e89d0c0.webp |
| Molly | asset-181 (1920 x 1080), asset-182 (1920 x 1080), asset-183 (1920 x 1080) | None | asset-184 (1920 x 1080) | Video frame follows closing artwork | video-original-16 (1334x720, 854x460, 480x260), audit poster 7ccdba7f47ec3d3b.webp |
| Oh! Japan | asset-190 (1920 x 1080), asset-191 (1920 x 1080), asset-192 (1920 x 1080) | None | asset-193 (1920 x 1080) | Video frame follows closing artwork | video-original-19 (1920x1036, 2000x1080, 854x462, 480x260), audit poster 12a51189c0946c5a.webp |

LumenVoice shows the Alex Carter and Pruvia preview cards. Techsourcify shows LumenVoice and Alex Carter. Their poster, mark and video IDs are in the Phase 5A and 5C.1 tables. Molly and Oh! Japan both show UMA first, using asset-185 (5000 x 4375) as the poster, asset-186 (140 x 140) as its mark, and video-original-17. Molly then shows Oh! Japan (poster asset-187 at 6400 x 4800, mark asset-188 at 108 x 108, and video-original-18). Oh! Japan then shows Molly (poster asset-194 at 5000 x 3750, mark asset-195 at 200 x 200, and video-original-20). The case related cards reuse the earlier verified Work-style geometry.

All 14 detail pages now have their original image and playback placements mapped across the Phase 5B, 5C.1, 5C.2 and 5C.3 tables. Original image and poster candidates are locally preserved for audit. Placement rights, production master files, original video exports and independent hosting or delivery approval remain outstanding. All 15 mandatory originals remain a release gate. Additional audited detail clips 16, 19, 21 and 22 are required to reproduce their specific playback placements. Existing fonts, wordmark and booking portrait are the approved shared assets.

## Phase 5D Contact and Resume placements

The [asset manifest](asset-manifest.json) records original CDN URLs, original dimensions, hashes and audit availability. Both pages use the existing approved shared fonts and branding. None of the provisional references below entered production.

| Original placement | Asset IDs and dimensions | Resolution |
| --- | --- | --- |
| Contact preview and graphic | asset-209 (1440 x 1184), asset-025 (3952 x 1802) | asset-025 is the owner-cleared wave artwork (D078). The live FAQ layer uses the same Framer image ID (`PABwGQNQH3Ocfpk9TRhFanxsk`), and Phase 7A.1 renders it from the bundled homepage file. asset-209 remains reserved and unresolved; clear the original portfolio composite, including any client artwork. |
| Contact artwork ticker | asset-035 (1920 x 1374), asset-036 (1440 x 1463), asset-037 (1440 x 2105), asset-038 (1728 x 1234), asset-039 (1920 x 2470), asset-040 (1920 x 2851), asset-041 (1920 x 1371), asset-042 (1920 x 2807), asset-043 (1440 x 1031) | Retained project artwork. Clear each placement. Frame dimensions are reserved through the shared ticker. Exact movement stays in Phase 6. |
| Resume profile portrait | asset-034 (1500 x 1500) | Reused approved portrait with the audited desktop and mobile crops. |
| Resume previous works cards | asset-232 (1600 x 1199), asset-233 (1600 x 1199), asset-234 (1600 x 1199), asset-235 (1600 x 1199) | Retained original work thumbnails. Clear production placement rights. Four 4:3 frames are reserved. |
| Resume roles and education | asset-236 (474 x 474), asset-237 (305 x 185), asset-238 (200 x 200), asset-092 (474 x 474), asset-239 (474 x 474), asset-240 (1024 x 1015) | Retained organization and school marks. Clear usage rights. Each 32px mark slot is reserved. |
| Resume technology stack | asset-241 (36 x 36), asset-148 (512 x 512), asset-096 (512 x 512), asset-123 (512 x 512), asset-242 (512 x 512), asset-243 (512 x 512), asset-157 (1024 x 626), asset-114 (512 x 512), asset-244 (512 x 512) | Retained tool logos. Clear the approved logo files for production. Each 46px container and verified outbound link are in place. |
| Resume download | asset-294 | Exact audited PDF is retained, 115,249 bytes, PDF 1.5, with verified SHA-256. Owner approval for production distribution is pending. Download my cv remains inactive. |
| Resume email copy button | asset-296 | Original audit font is reference-only. Acquire the authorized official General Sans Regular 400 normal WOFF2 web kit with the applicable ITF license and owner-controlled delivery. The local Inter Display fallback is scoped to the button. |

Shared footer logos and other uncleared source pictograms remain provisional. All 15 original videos are mandatory for release and the existing project media requirements carry forward.

## Phase 5E Playground image field

All 20 original images are retained as local audit copies and pending production rights clearance. For each image, confirm the rights to its client artwork and third-party content, then supply or approve the matching original for local production delivery. These provisional frames block Playground visual parity. Each CDN reference below records provenance. The rebuilt page uses no CDN image URLs.

The field places a centered aspect-ratio frame in each 400px, 300px or 200px square, with 64px gaps and origin at (0, 75px). Column and row are zero-based. Each listed placement is the first occurrence in row 0. The pattern repeats in both axes as the viewport pans.

| Asset | Original source | Dimensions and exact aspect ratio | Placement (column, row) |
| --- | --- | --- | --- |
| asset-211 | [Original image](https://framerusercontent.com/images/q4Arc7fvV8clM1MOeAqRdMnoKk.png) | 585 × 350 (585:350) | (12, 0) |
| asset-212 | [Original image](https://framerusercontent.com/images/0Yzs6LDpQdaeAOUWZB8cnWBsrvs.png) | 585 × 731 (585:731) | (11, 0) |
| asset-213 | [Original image](https://framerusercontent.com/images/26lcM04EtFQM79PqaHZq7wd68xs.png) | 585 × 819 (585:819) | (10, 0) |
| asset-214 | [Original image](https://framerusercontent.com/images/x4eRA9U1NizlPD96MEWsKWZwo5U.png) | 585 × 848 (585:848) | (9, 0) |
| asset-215 | [Original image](https://framerusercontent.com/images/WIO0M4570pTYQaMhrQVaL0Liulk.png) | 585 × 679 (585:679) | (8, 0) |
| asset-216 | [Original image](https://framerusercontent.com/images/WhPwTJio6Jbil8eisuZZjEDo.png) | 585 × 603 (585:603) | (13, 0) |
| asset-217 | [Original image](https://framerusercontent.com/images/Qqgyu9MOA4w6FV58tkZxwBqVAc.png) | 585 × 745 (585:745) | (14, 0) |
| asset-218 | [Original image](https://framerusercontent.com/images/EG5fFgnggxauxPPt7BfTOP8HUdg.png) | 585 × 819 (585:819) | (15, 0) |
| asset-219 | [Original image](https://framerusercontent.com/images/JPJfm6dYCGzD67XHCXzdknT75aI.png) | 585 × 330 (585:330) | (16, 0) |
| asset-220 | [Original image](https://framerusercontent.com/images/oRHRsUvBIxVHEnB3o7OwuPI2E.png) | 585 × 819 (585:819) | (17, 0) |
| asset-221 | [Original image](https://framerusercontent.com/images/QrBWfp01OTnVh1LPA0YuueSHMk.png) | 585 × 439 (585:439) | (18, 0) |
| asset-222 | [Original image](https://framerusercontent.com/images/3bSwrEKQl8JjZsc7dwUaRF1oGQ.png) | 585 × 398 (585:398) | (19, 0) |
| asset-223 | [Original image](https://framerusercontent.com/images/YOas0ytDifFliKqEJDhfE3hE.png) | 585 × 731 (585:731) | (0, 0) |
| asset-224 | [Original image](https://framerusercontent.com/images/mohezAh2MxEDEmcRklvVpAHgAk.png) | 585 × 439 (585:439) | (1, 0) |
| asset-225 | [Original image](https://framerusercontent.com/images/W97JbmOlSehQZ18gepFMeUQt08.png) | 585 × 819 (585:819) | (5, 0) |
| asset-226 | [Original image](https://framerusercontent.com/images/vIb7frlO6sGvOFP0liVNHC886u8.png) | 585 × 585 (585:585) | (4, 0) |
| asset-227 | [Original image](https://framerusercontent.com/images/G5b5DGiIKDpLnyoEj3ISZAcWGY8.png) | 585 × 878 (585:878) | (3, 0) |
| asset-228 | [Original image](https://framerusercontent.com/images/jh9BqtzSleTM8b86ucNZqVtXo.png) | 585 × 731 (585:731) | (2, 0) |
| asset-229 | [Original image](https://framerusercontent.com/images/T4q3BF6UDqqBCiwS1Bfx00qLCCU.png) | 585 × 731 (585:731) | (6, 0) |
| asset-230 | [Original image](https://framerusercontent.com/images/mLxI8hiteSH9hpEEs2vldFDlr0.png) | 585 × 390 (585:390) | (7, 0) |
