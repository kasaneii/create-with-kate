# Phase 7D — Framer asset discovery and planning audit

Status: read-only discovery completed on 2026-12-28 under D087; approved, with the inventory reconciled in Phase 7D.1 (D088, D089). **No asset was downloaded, integrated, re-encoded or committed**, no stream was reconstructed and no backup was created. Phase 8 has not started.

> **Correction (Phase 7D.1, 2026-12-29):** the totals table in section 2 counted the 15 Mux posters twice and its "available" column (344) did not add up. The reconciled figures are in the [Phase 7D.1 report](PHASE-7D1-REPORT.md#1-reconciled-asset-totals): of the 404 logical records, 356 are local files and 48 are missing. Separately, 22 are integrated, 222 placeholder-backed, 93 saved but not placed, 11 approximated, 9 not implemented and 47 reference-only. Sharp is resolvable from the project.

Base: Phase 7 closure `cf3158b89b709da16c10ab32db0c761676dcfa9b` on `migration/framer-to-nextjs`.

Companion documents:
- [machine-readable inventory](asset-inventory-7d.json) (357 records);
- [recovery and integration plan](PHASE-7D-ASSET-RECOVERY-PLAN.md);
- [video recovery proposal](PHASE-7D-VIDEO-RECOVERY-PROPOSAL.md);
- [reference backup proposal](PHASE-7D-BACKUP-PROPOSAL.md).

## 1. Method

This audit reuses the Phase 1 work rather than repeating it:
- [asset-manifest.json](asset-manifest.json): 296 original downloads with hashes and responsive-variant maps;
- [rights-inventory.json](rights-inventory.json): 356 records;
- [video-inventory.json](video-inventory.json): 28 Mux references and one MP4;
- the [asset inventory](04-ASSET-INVENTORY.md), the [rights review](11-RIGHTS-REVIEW.md), the [storage plan](10-STORAGE-PLAN.md) and the phase reports.

New work on 2026-12-28:
- **Live crawl:** a Playwright crawl of all 20 original routes at 1920 × 1080 (DPR 1) and 390 × 844 (DPR 3, mobile emulation). Each page was scrolled through to trigger lazy loading, and on desktop up to 80 visible links were hovered to trigger interaction-dependent media.
- **Recorded per page:** every network response (URL, type, status, content type, declared length) and DOM data: `img` with `currentSrc`, `srcset` and natural size, `video` sources and posters, iframes, computed background images, Open Graph and Twitter metadata, icons, loaded `FontFace` entries, download links and the inline SVG count.
- **Follow-up checks:** a targeted hover probe of the homepage, a CSS `mask-image` check on /work, and HEAD requests for the new URLs.

**Response bodies were never saved.** The browser loads media into memory to render, exactly like a visitor.

**Excluded as platform code, not portfolio assets:**
- Framer runtime modules (`/sites/…/*.mjs`), CMS data (`*.framercms`) and the editor bar (`framer.com/edit`, `app.framerstatic.com`);
- analytics (`events.framer.com`, `litix.io`) and the Mux player script (`cdn.jsdelivr.net`).

They are listed in section 8 as dependencies to remove.

## 2. Totals by category

| Category | Records | Available locally | Integrated in production | Provisional placeholder | Preserved, not placed | Missing |
| --- | --- | --- | --- | --- | --- | --- |
| Project and section images | 200 | 200 | 9 | 172 | 19 | 0 |
| Playground artwork | 20 | 20 | 0 | 20 | 0 | 0 |
| Technology hover logos (new) | 7 | 0 | 0 | 0 | 0 | **7** |
| Social-sharing images | 10 | 10 | 0 | 0 | 10 | 0 (not wired) |
| Favicon | 1 | 1 | 0 | 0 | 1 | 0 (not wired) |
| SVG files | 7 + 1 new | 7 | 0 | 1 | 6 | **1** (spinner mask) |
| Background images | 2 | 2 | 0 | 0 | 2 | 0 |
| Fonts (WOFF2) | 54 | 54 | 13 | 0 | 41 (40 are declared but unused by the live site) | 0 (General Sans needs an official kit) |
| Résumé PDF | 1 | 1 | 0 | 1 (inert control) | 0 | 0 |
| Showreel MP4 | 1 | 1 | 0 | 0 | 1 | 0 |
| Mux videos (14 detail, 14 preview) | 28 | 0 | 0 | 28 (A16 blocked) | 0 | **28 originals** |
| Video posters (Mux thumbnails) | 15 + 13 | 28 | 0 | 0 | 28 | 0 |
| Audio (new) | 1 | 0 | 0 | 0 | 0 | **1** |
| Icon components (Phosphor, new) | 11 | 0 | 0 | 0 (in-house drawings) | 0 | **11** (source openly available) |
| Inline SVG snapshots | 47 | 47 | n/a | n/a | n/a | 0 (one is reference-only) |
| **Total** | **404** | **344** | **22** | **222** | **108** | **48** |

The 15 Mux posters already belong to the 296 downloads (they are counted in "Project and section images" as derivatives). The 7 new logos and the spinner are additional. "Integrated" means a byte-identical local copy is bundled from `public/`.

**Integrated so far:**
- the hero gradient, five Hero thumbnails, two Testimonials and Contact artworks, and the booking portrait (D043, D046, D078);
- 13 OFL font files (D042).

## 3. What the live crawl changed

**Unchanged.**
- All 256 non-font manifest assets are still referenced by the live site.
- All 28 Mux playback IDs requested by the live site are already in the video inventory; no new or missing video.
- The Open Graph and Twitter images, the favicon and the CV link match the manifest.
- Loaded fonts are unchanged: Inter Display 500/600/700, Inter 400/500, Instrument Serif 400 normal and italic, Plus Jakarta Sans 600/700, and Cal Sans 400. Instrument Serif and Cal Sans load from Google Fonts on the live site.
- No byte duplicates exist among the 296 files: 633 responsive variant URLs were consolidated into 150 originals in Phase 1.

**New, missed by the Phase 1 audit (all interaction-dependent):**

| ID | Asset | Where | Trigger |
| --- | --- | --- | --- |
| asset-7d-01…07 | Technology stack logos: React, Tailwind CSS, Bootstrap, Framer, WordPress, GitHub and GSAP (PNG, requested at 96 × 96; original size unknown until downloaded) | Home, Technology stack | Hovering a tile (three other tiles reuse already-loaded images) |
| asset-7d-08 | WAV sound, 18,344 bytes | Home, "See all works" | Hovering the link plays a sound. **The local site has no audio**: this is a missing original interaction |
| asset-7d-09 | SVG spinner, 20 × 20, used as a CSS `mask-image` | /work | Load-more spinner |
| icon-phosphor-* | 11 Phosphor icons used through Framer's icon component (v0.0.57): ArrowUpRight, ArrowUp, ArrowRight, SealCheck, MapPin, Copy, LinkSimple, DownloadSimple, LinkedinLogo, DribbbleLogo and X | Resume, Contact, cards, Testimonials (SealCheck is the verification badge) | Rendered as inline SVG |

Phosphor Icons is MIT-licensed, so the exact glyphs deferred under D085 (Resume arrow), and probably the Testimonials badge, can be reproduced as inline SVG without a runtime dependency. This still needs an owner decision.

**Other observations.**
- Every page's `og:url` points to `special-purpose-162660.framer.app`, not katepearzel.com. That is a Phase 8 metadata item; it is not copied.
- The local site currently has **no favicon, no social images and no CV file** wired in, although all of them are preserved locally.

## 4. Original quality versus derivatives

| Group | Quality available |
| --- | --- |
| 225 Framer-hosted images, the showreel and the PDF | **Original uploads**: fetched without Framer's resize parameters (`?width`, `scale-down-to`), so the bytes are what Framer stores. 52 images are at least 2000px wide and 12 at least 4000px (up to 6666 × 5000) |
| 7 new logos and the spinner | Originals available at the same URL pattern; not yet downloaded |
| 28 Mux posters | Mux-generated thumbnails (**derivatives**); replace with frames from approved originals |
| 28 Mux videos | Only adaptive HLS renditions are reachable (**re-encoded derivatives**, best 1280 × 720 to 2134 × 1152). Static MP4 endpoints return 404. Original exports are unavailable |
| 54 fonts | Framer-served WOFF2 (**derivatives** of upstream releases). OFL fonts can be taken from their official releases; General Sans needs the official ITF kit |
| Phosphor icons | Vector source available upstream (MIT) |

## 5. Storage estimate

| Item | Size |
| --- | --- |
| Preserved originals (`docs/migration/references`, 357 files) | 197,965,753 bytes (≈ 198 MB) |
| Matrix screenshots | 543,770,972 bytes (≈ 544 MB) |
| Raw evidence | 240,799,509 bytes (≈ 241 MB) |
| New interaction assets (9) | Under 1 MB expected (only the WAV length is known: 18,344 bytes) |
| Mux best renditions, if a recovery were ever approved | ≈ 199 MB for all 28 (≈ 134 MB for the mandatory 15); bandwidth × duration estimates, not master sizes |
| Original video masters from the owner | **Unknown**: possibly 1–10 GB, depending on export codec |
| Production image derivatives (AVIF/WebP at 3–4 widths) | Estimated 20–40 MB from 136 MB of image originals |
| Production video derivatives (H.264 1080p plus previews) | Estimated 150–300 MB |
| Free space on C: | ≈ 279 GB |

## 6. Licensing and ownership blockers

Rights review categories are inferred triage, not findings (Phase 1). Remaining blockers before any production use:
- **Client project imagery and video:** 129 images and all 28 videos, plus the showreel. They need permission to display, including any embedded stock, brands or music.
- **Unknown licensing:** 75 records.
- **Third-party photographs:** 19, including testimonial portraits and Work History portraits.
- **Third-party icons and vectors:** 7 files, the 7 new technology logos (third-party trademarks; nominative use is usually acceptable, but needs owner confirmation), the 11 Phosphor icons (MIT; attribution notice only) and the footer pictograms.
- **Fonts:** General Sans is closed source. Get the official kit; no redistribution, subsetting or conversion. OFL notices are already bundled for the cleared fonts.
- **WAV sound:** origin and licence unknown.
- **CV PDF:** owner content with personal contact data. It needs owner approval to publish from the new site.
- **Already cleared:** asset-003, 006, 054–057 (D046), 025 and 033 (D078), 034 (D043), the wordmark (D043) and the OFL fonts (D042).

## 7. Recommended sequence

1. **Approve the backup destination** and create the verified backup before any new download or derivative ([backup proposal](PHASE-7D-BACKUP-PROPOSAL.md)).
2. **Rights decisions** by group (client work, portraits, logos, sound, CV, General Sans). Integrate only cleared groups.
3. **Targeted recovery of the 9 new interaction assets** and the Phosphor SVG paths (no bulk download), with SHA-256 records in a new manifest section.
4. **Image integration:** Playground artwork, project posters and marks, listing and detail galleries, Resume logos and the favicon/social images. Masters stay untouched, with derivatives generated by Sharp ([plan](PHASE-7D-ASSET-RECOVERY-PLAN.md)).
5. **Fonts:** confirm the official OFL sources; obtain the General Sans kit.
6. **Video:** owner exports (preferred), or an explicit owner decision on rendition recovery ([proposal](PHASE-7D-VIDEO-RECOVERY-PROPOSAL.md)). Then hosting and integration, which clears the A16 gate.
7. **Remove the remaining Framer and Mux runtime references** and verify that no request leaves the site's own origin except approved external links.
8. Regression and visual validation after each group. Phase 8 optimization follows.

## 8. Framer and third-party runtime dependencies to remove

The local site already has no Framer runtime. The live original depends on:
- Framer runtime scripts and CMS chunks (`framerusercontent.com/sites/…`, `/cms/…`);
- Framer's editor bar and auth check (`framer.com/edit`, `app.framerstatic.com`, `api.framer.com`);
- analytics (`events.framer.com`, `inferred.litix.io`, Mux Data);
- the Mux player (`cdn.jsdelivr.net/npm/@mux/mux-player`) and Mux image and stream hosts;
- Google Fonts for Instrument Serif and Cal Sans.

None of these may remain in the final build (AGENTS.md); the local fonts already replace Google Fonts.

## 9. Decisions requiring owner approval

1. The backup destination (proposed `C:\Users\Pearzel\Documents\Portfolio Audit Backups\`, which is on the same disk as the repository; an external disk is recommended as a second copy).
2. Targeted download of the 9 newly discovered assets.
3. Use of the Phosphor (MIT) SVG paths for the 11 icons, including the D085 Resume arrow.
4. Whether to implement the "See all works" hover sound (the original plays it), and its rights.
5. Rights clearance per group (section 6), including the CV PDF, social images and favicon.
6. Video route: request original exports (recommended), or supersede the AGENTS.md stream rule for rendition recovery (P021/P022).
7. Install FFmpeg/FFprobe, SVGO and FontTools as local, free tools when needed (Sharp is already present through Next.js).
8. Video hosting (local `public/`, Vercel limits, or object storage under P024/P025).

## 10. Limits

- Hover coverage was limited to links on desktop (up to 80 per route). Touch-only variants and states hidden behind other interactions may exist.
- The crawl does not see assets that only load after a click, form or long dwell.
- Sizes of the new images are unknown, because the CDN returns no length on HEAD.
- Nothing here is rights clearance.
