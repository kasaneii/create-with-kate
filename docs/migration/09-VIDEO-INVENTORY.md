# Original Video Inventory and Hosting Proposal

> Final approval - 2026-12-10: The owner explicitly resequenced original-video delivery: Phase 2 initialization and non-video-dependent development may proceed after the separate start instruction. All original 15 videos remain mandatory. The 28 Mux references comprise 14 details and 14 previews plus one downloaded showreel; they do not establish 29 distinct masters. Export mapping, original delivery, total original size and production hosting remain unresolved. Do not substitute unrelated footage or permanent screenshot replacements, depend permanently on Mux without approval, mark video-dependent sections complete before integration/validation, or approve deployment with mandatory videos unresolved.

Review: 2026-12-10. **Correction:** iframe inspection verified 28 distinct Mux playback IDs: 14 detail-video references and 14 card-preview references, plus one already downloaded homepage MP4. The initial 15 IDs were incomplete, not a reliable count of distinct creative master files. All original 15 are retained as video-original-01–15; additional references are video-original-16–28. Multiple clips could derive from the same master; that identity is unverified.

The owner requires all 15 previously identified videos and forbids screenshot/placeholder/generic substitutions. The additional 13 are source functionality requiring export mapping and owner confirmation; they must not be silently omitted. [video-inventory.json](video-inventory.json) has every requested field and every observed page/section use at desktop/mobile sizes.

## Phase 7D.4B status (D094, closed under D095)

video-direct-01 (asset-052, the homepage showreel) now plays from local files: `public/media/video/showreel-1080p.mp4` (H.264 CRF 23, 14.1 MB, 810px and wider) and `showreel-720p.mp4` (H.264 CRF 22, 7.6 MB, below 810px). Both are byte-identical copies of the Phase 7D.4A candidates (D093). The master is unchanged.

Playback differs from the "Already preserved direct MP4" table below, as approved:
- the files are progressive (faststart);
- loading is lazy (the source preloads the full file);
- there is a poster: frame 72, the settled opening text (D095; the source has none);
- 720p is chosen at every width when the browser explicitly reports a reduced-data preference (D095);
- playback is paused under reduced motion, with a play/pause control (the source keeps playing).

Looping, muted, inline playback, `object-fit: contain` and pausing off-screen are unchanged. The 28 Mux records are untouched. See the [Phase 7D.4B report](PHASE-7D4B-REPORT.md).

## Status groups

- Downloaded and validated: video-direct-01, homepage showreel, 50,130,642 bytes; published MP4 container/hash validated, 1920×1080 and 31.583333 seconds measured from source playback.
- Accessible but not downloaded: all 28 public HLS playback references. Playlist metadata was read, but segments were not archived or reconstructed. Original export URLs/filenames/sizes are unavailable.
- Owner files required: the original 15 confirmed IDs plus export/identity mapping for the additional 13 IDs. Supply full/detail and preview versions where they differ; do not assume a long video automatically recreates an exact preview.
- Independent hosting work required: all Mux-only references need approved files and a delivery decision. Public playback access does not supply a portable original.

All 56 static MP4 endpoint probes (two per ID; initial GET checks and supplemental HEAD checks) returned 404. HLS remains accessible. Original total bytes are **unknown**; the only known downloaded video total is 50,130,642 bytes. No compression, purchases or external storage configuration occurred.

## Complete reference table

| ID | Role | Page/section context | Playback seconds | Available rendition resolutions (not original) | Discovery |
| --- | --- | --- | --- | --- | --- |
| video-original-01 | project-card preview | / — LUMENVOICE; / — LUMENVOICE / SEVENDOLLARSITES; /work/alex-carter — LumenVoice; /work/jaruda-aesthetics — LumenVoice; /work/maxsupport — LumenVoice; /work/pink-parlour — LumenVoice; /work/pruvia-marketing — LumenVoice; /work/riceville-autobody-trailer-llc — LumenVoice; /work/sevendollarsites — LumenVoice; /work/techsourcify — LumenVoice; /work/the-builder-brand — LumenVoice; /work/twlvone — LumenVoice; /work — LumenVoice | 7 | 1440x1080, 640x480, 360x270 | original 15 recorded playback IDs |
| video-original-02 | project-card preview | / — THE BUILDER BRAND; / — THE BUILDER BRAND / SEVENDOLLARSITES; /work — The Builder Brand / The Builder Brand | 6 | 1920x1080, 854x480, 480x270 | original 15 recorded playback IDs |
| video-original-03 | project-card preview | / — SEVENDOLLARSITES; / — SEVENDOLLARSITES / SEVENDOLLARSITES; /work — Sevendollarsites / Sevendollarsites | 7 | 1440x1080, 640x480, 360x270 | original 15 recorded playback IDs |
| video-original-04 | project-card preview | / — ALEX CARTER; / — ALEX CARTER / SEVENDOLLARSITES; /work/jaruda-aesthetics — Alex Carter; /work/lumenvoice — Alex Carter; /work/maxsupport — Alex Carter; /work/pink-parlour — Alex Carter; /work/pruvia-marketing — Alex Carter; /work/riceville-autobody-trailer-llc — Alex Carter; /work/sevendollarsites — Alex Carter; /work/techsourcify — Alex Carter; /work/the-builder-brand — Alex Carter; /work/twlvone — Alex Carter; /work — Alex Carter | 6 | 1920x1080, 854x480, 480x270 | original 15 recorded playback IDs |
| video-original-05 | project-detail video | /work/jaruda-aesthetics — Project Overview / Year / JARUDA AESTHETICS | 29.32296 | 1920x1036, 2134x1152, 854x462, 480x260 | original 15 recorded playback IDs |
| video-original-06 | project-detail video | /work/lumenvoice — Project Overview / Year / LUMENVOICE | 49.5 | 1920x1036, 2134x1152, 854x462, 480x260 | original 15 recorded playback IDs |
| video-original-07 | project-card preview | /work/alex-carter — Pruvia Marketing; /work/lumenvoice — Pruvia Marketing; /work — Pruvia Marketing | 4 | 1620x1080, 720x480, 404x270 | original 15 recorded playback IDs |
| video-original-08 | project-detail video | /work/maxsupport — Project Overview / Year / MAXSUPPORT | 8.98333 | 1920x1080, 854x480, 480x270 | original 15 recorded playback IDs |
| video-original-09 | project-detail video | /work/pink-parlour — Project Overview / Year / PINK PARLOUR | 65.4 | 1920x1036, 2134x1152, 854x462, 480x260 | original 15 recorded playback IDs |
| video-original-10 | project-detail video | /work/pruvia-marketing — Project Overview / Year / PRUVIA MARKETING | 53.4 | 1920x1036, 2134x1152, 854x462, 480x260 | original 15 recorded playback IDs |
| video-original-11 | project-detail video | /work/riceville-autobody-trailer-llc — Project Overview / Year / RICEVILLE AUTOBODY & TRAILER LLC | 11.63333 | 1920x1080, 854x480, 480x270 | original 15 recorded playback IDs |
| video-original-12 | project-detail video | /work/sevendollarsites — Project Overview / Year / SEVENDOLLARSITES | 8.98333 | 1920x1080, 854x480, 480x270 | original 15 recorded playback IDs |
| video-original-13 | project-detail video | /work/techsourcify — Project Overview / Year / TECHSOURCIFY | 8.98333 | 1920x1080, 854x480, 480x270 | original 15 recorded playback IDs |
| video-original-14 | project-detail video | /work/the-builder-brand — Project Overview / Year / THE BUILDER BRAND | 15.1 | 1280x720, 854x480, 480x270 | original 15 recorded playback IDs |
| video-original-15 | project-detail video | /work/twlvone — Project Overview / Year / TWLVONE | 8.98333 | 1920x1080, 854x480, 480x270 | original 15 recorded playback IDs |
| video-original-16 | project-detail video | /case-study/molly — Challenges / Overview / Overview | 8.4 | 1334x720, 854x460, 480x260 | additional iframe discovery |
| video-original-17 | project-card preview | /case-study/molly — UMA; /case-study/oh-japan — UMA | 9.1 | 1152x720, 768x480, 432x270 | additional iframe discovery |
| video-original-18 | project-card preview | /case-study/molly — Oh! Japan; /case-study/upcountry-manpower-agency — Oh! Japan | 4 | 1620x1080, 720x480, 404x270 | additional iframe discovery |
| video-original-19 | project-detail video | /case-study/oh-japan — Challenges / Overview / Overview | 8.31667 | 1920x1036, 2000x1080, 854x462, 480x260 | additional iframe discovery |
| video-original-20 | project-card preview | /case-study/oh-japan — Molly; /case-study/upcountry-manpower-agency — Molly | 7.533329999999999 | 1280x720, 854x480, 480x270 | additional iframe discovery |
| video-original-21 | project-detail video | /case-study/upcountry-manpower-agency — Challenges / Overview / Overview | 8.4 | 1334x720, 854x460, 480x260 | additional iframe discovery |
| video-original-22 | project-detail video | /work/alex-carter — Project Overview / Year / ALEX CARTER | 57.46667 | 1920x1036, 854x462, 480x260, 2134x1152 | additional iframe discovery |
| video-original-23 | project-card preview | /work — Riceville Autobody & Trailer LLC | 7 | 1440x1080, 640x480, 360x270 | additional iframe discovery |
| video-original-24 | project-card preview | /work — Jaruda Aesthetics / Jaruda Aesthetics | 4 | 1620x1080, 720x480, 404x270 | additional iframe discovery |
| video-original-25 | project-card preview | /work — TWLVONE / TWLVONE | 7 | 1440x1080, 640x480, 360x270 | additional iframe discovery |
| video-original-26 | project-card preview | /work — Pink Parlour / Pink Parlour | 4 | 1620x1080, 720x480, 404x270 | additional iframe discovery |
| video-original-27 | project-card preview | /work — Maxsupport / Maxsupport | 7 | 1440x1080, 640x480, 360x270 | additional iframe discovery |
| video-original-28 | project-card preview | /work — Techsourcify / Techsourcify | 6 | 1920x1080, 854x480, 480x270 | additional iframe discovery |

## Already preserved direct MP4

| Field | Value |
| --- | --- |
| id | video-direct-01 |
| role | homepage showreel |
| originalFilename | T4zY9LY1lnspcsqYoEkX4awwjPg.mp4 |
| filenameStatus | Published filename; original authoring filename unverified |
| originalSourceUrl | https://framerusercontent.com/assets/T4zY9LY1lnspcsqYoEkX4awwjPg.mp4 |
| format | MP4 |
| resolution | {"width":1920,"height":1080} |
| durationSeconds | 31.583333 |
| fileSizeBytes | 50130642 |
| aspectRatio | 16:9 |
| posterUrl | null |
| autoplay | false |
| loop | true |
| muted | true |
| controls | false |
| preload | auto |
| responsiveBehavior | {"objectFit":"contain","desktopRect":{"x":20,"y":-17989.90625,"width":1400,"height":500,"top":-17989.90625,"right":1420,"bottom":-17489.90625,"left":20},"mobileRect":{"x":16,"y":-9878.671875,"width":358,"height":270,"top":-9878.671875,"right":374,"bottom":-9608.671875,"left":16}} |
| loadingBehavior | preload auto; autoplay attribute false; paused at sampled off-screen endpoint; any scroll-script playback trigger remains unverified |
| downloadStatus | downloaded; SHA-256/container validated; published URL browser metadata measured |
| localPath | references/assets/videos/f9539380c826bf83.mp4 |
| sha256 | f9539380c826bf837e3cadda4f22b67d9a05c4020721afd495ac4f7ed5588f01 |
| rights | Owner/client content and soundtrack rights require confirmation; source availability is not clearance |

## video-original-01

| Field | Value |
| --- | --- |
| Playback ID | 1701yhVzr02V7tJwR3ka0201LNkbdu5NSC01duw5LbNYwObo |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/1701yhVzr02V7tJwR3ka0201LNkbdu5NSC01duw5LbNYwObo.m3u8 |
| Page/section usage | / — Inner Video > Desktop > Tablet (LUMENVOICE); / — Inner Video > Phone > Phone > Bottom (LUMENVOICE / SEVENDOLLARSITES); /work/alex-carter — Inner Video > Top > Secondary (LumenVoice); /work/alex-carter — Inner Video > Top > Phone (LumenVoice); /work/jaruda-aesthetics — Inner Video > Top > Secondary (LumenVoice); /work/jaruda-aesthetics — Inner Video > Top > Phone (LumenVoice); /work/maxsupport — Inner Video > Top > Secondary (LumenVoice); /work/maxsupport — Inner Video > Top > Phone (LumenVoice); /work/pink-parlour — Inner Video > Top > Secondary (LumenVoice); /work/pink-parlour — Inner Video > Top > Phone (LumenVoice); /work/pruvia-marketing — Inner Video > Top > Secondary (LumenVoice); /work/pruvia-marketing — Inner Video > Top > Phone (LumenVoice); /work/riceville-autobody-trailer-llc — Inner Video > Top > Secondary (LumenVoice); /work/riceville-autobody-trailer-llc — Inner Video > Top > Phone (LumenVoice); /work/sevendollarsites — Inner Video > Top > Secondary (LumenVoice); /work/sevendollarsites — Inner Video > Top > Phone (LumenVoice); /work/techsourcify — Inner Video > Top > Secondary (LumenVoice); /work/techsourcify — Inner Video > Top > Phone (LumenVoice); /work/the-builder-brand — Inner Video > Top > Secondary (LumenVoice); /work/the-builder-brand — Inner Video > Top > Phone (LumenVoice); /work/twlvone — Inner Video > Top > Secondary (LumenVoice); /work/twlvone — Inner Video > Top > Phone (LumenVoice); /work — Inner Video > Top > Secondary (LumenVoice); /work — Inner Video > Top > Phone (LumenVoice) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1440x1080, 640x480, 360x270 — available renditions; original unknown |
| Duration | 7s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/1701yhVzr02V7tJwR3ka0201LNkbdu5NSC01duw5LbNYwObo/thumbnail.webp |
| Poster backup | references/assets/images/399fe2130eb7217c.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-02

| Field | Value |
| --- | --- |
| Playback ID | zxwv300Bnjnj4494YTsj5cY5EGnwete3T2G00rvcPhsdk |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/zxwv300Bnjnj4494YTsj5cY5EGnwete3T2G00rvcPhsdk.m3u8 |
| Page/section usage | / — Inner Video > Desktop > Tablet (THE BUILDER BRAND); / — Inner Video > Phone > Phone > Bottom (THE BUILDER BRAND / SEVENDOLLARSITES); /work — Inner Video > Top > Secondary > Project (The Builder Brand / The Builder Brand); /work — Inner Video > Top > Phone > Project (The Builder Brand / The Builder Brand) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1080, 854x480, 480x270 — available renditions; original unknown |
| Duration | 6s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/zxwv300Bnjnj4494YTsj5cY5EGnwete3T2G00rvcPhsdk/thumbnail.webp |
| Poster backup | references/assets/images/d4b76f87163866ec.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-03

| Field | Value |
| --- | --- |
| Playback ID | bV1001gkFfXHQSL4wA9GcVs12hDB58DHGAxco3ybROnU |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/bV1001gkFfXHQSL4wA9GcVs12hDB58DHGAxco3ybROnU.m3u8 |
| Page/section usage | / — Inner Video > Desktop > Tablet (SEVENDOLLARSITES); / — Inner Video > Phone > Phone > Bottom (SEVENDOLLARSITES / SEVENDOLLARSITES); /work — Inner Video > Top > Secondary > Project (Sevendollarsites / Sevendollarsites); /work — Inner Video > Top > Phone > Project (Sevendollarsites / Sevendollarsites) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1440x1080, 640x480, 360x270 — available renditions; original unknown |
| Duration | 7s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/bV1001gkFfXHQSL4wA9GcVs12hDB58DHGAxco3ybROnU/thumbnail.webp |
| Poster backup | references/assets/images/c8b552e353e8858c.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-04

| Field | Value |
| --- | --- |
| Playback ID | XAjRmH8TZu8xSV9kYVUbt02PiBj5Buh1JncuVQ4FYmZA |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/XAjRmH8TZu8xSV9kYVUbt02PiBj5Buh1JncuVQ4FYmZA.m3u8 |
| Page/section usage | / — Inner Video > Desktop > Tablet (ALEX CARTER); / — Inner Video > Phone > Phone > Bottom (ALEX CARTER / SEVENDOLLARSITES); /work/jaruda-aesthetics — Inner Video > Top > Secondary (Alex Carter); /work/jaruda-aesthetics — Inner Video > Top > Phone (Alex Carter); /work/lumenvoice — Inner Video > Top > Secondary (Alex Carter); /work/lumenvoice — Inner Video > Top > Phone (Alex Carter); /work/maxsupport — Inner Video > Top > Secondary (Alex Carter); /work/maxsupport — Inner Video > Top > Phone (Alex Carter); /work/pink-parlour — Inner Video > Top > Secondary (Alex Carter); /work/pink-parlour — Inner Video > Top > Phone (Alex Carter); /work/pruvia-marketing — Inner Video > Top > Secondary (Alex Carter); /work/pruvia-marketing — Inner Video > Top > Phone (Alex Carter); /work/riceville-autobody-trailer-llc — Inner Video > Top > Secondary (Alex Carter); /work/riceville-autobody-trailer-llc — Inner Video > Top > Phone (Alex Carter); /work/sevendollarsites — Inner Video > Top > Secondary (Alex Carter); /work/sevendollarsites — Inner Video > Top > Phone (Alex Carter); /work/techsourcify — Inner Video > Top > Secondary (Alex Carter); /work/techsourcify — Inner Video > Top > Phone (Alex Carter); /work/the-builder-brand — Inner Video > Top > Secondary (Alex Carter); /work/the-builder-brand — Inner Video > Top > Phone (Alex Carter); /work/twlvone — Inner Video > Top > Secondary (Alex Carter); /work/twlvone — Inner Video > Top > Phone (Alex Carter); /work — Inner Video > Top > Secondary (Alex Carter); /work — Inner Video > Top > Phone (Alex Carter) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1080, 854x480, 480x270 — available renditions; original unknown |
| Duration | 6s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/XAjRmH8TZu8xSV9kYVUbt02PiBj5Buh1JncuVQ4FYmZA/thumbnail.webp |
| Poster backup | references/assets/images/6578d382aa0549d1.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-05

| Field | Value |
| --- | --- |
| Playback ID | VCTsT8wempWDGlRGl9f4lCNay7yB2IcNsgLhkPEKPY4 |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/VCTsT8wempWDGlRGl9f4lCNay7yB2IcNsgLhkPEKPY4.m3u8 |
| Page/section usage | /work/jaruda-aesthetics — Video > BG > Gallery > Collection 1 > Details > Container (Project Overview / Year / JARUDA AESTHETICS) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1036, 2134x1152, 854x462, 480x260 — available renditions; original unknown |
| Duration | 29.32296s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1067/576; original unknown |
| Poster | https://image.mux.com/VCTsT8wempWDGlRGl9f4lCNay7yB2IcNsgLhkPEKPY4/thumbnail.webp |
| Poster backup | references/assets/images/cecac69f165a56bf.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-06

| Field | Value |
| --- | --- |
| Playback ID | DBxrUJmJenejeEbqtLQXbsyQIlEpgeErxeAyrepAbtI |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/DBxrUJmJenejeEbqtLQXbsyQIlEpgeErxeAyrepAbtI.m3u8 |
| Page/section usage | /work/lumenvoice — Video > BG > Gallery > Collection 1 > Details > Container (Project Overview / Year / LUMENVOICE) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1036, 2134x1152, 854x462, 480x260 — available renditions; original unknown |
| Duration | 49.5s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1067/576; original unknown |
| Poster | https://image.mux.com/DBxrUJmJenejeEbqtLQXbsyQIlEpgeErxeAyrepAbtI/thumbnail.webp |
| Poster backup | references/assets/images/314819d979d46a19.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-07

| Field | Value |
| --- | --- |
| Playback ID | NQbizL01rJnXozcCi5zv7oww7fILOV01O8oSK7jgQsciE |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/NQbizL01rJnXozcCi5zv7oww7fILOV01O8oSK7jgQsciE.m3u8 |
| Page/section usage | /work/alex-carter — Inner Video > Top > Secondary (Pruvia Marketing); /work/alex-carter — Inner Video > Top > Phone (Pruvia Marketing); /work/lumenvoice — Inner Video > Top > Secondary (Pruvia Marketing); /work/lumenvoice — Inner Video > Top > Phone (Pruvia Marketing); /work — Inner Video > Top > Secondary (Pruvia Marketing); /work — Inner Video > Top > Phone (Pruvia Marketing) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1620x1080, 720x480, 404x270 — available renditions; original unknown |
| Duration | 4s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/NQbizL01rJnXozcCi5zv7oww7fILOV01O8oSK7jgQsciE/thumbnail.webp |
| Poster backup | references/assets/images/cd069c9c8843b9bc.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-08

| Field | Value |
| --- | --- |
| Playback ID | ztnvKWYT01dTcAd101ifCnSejCPGuQgz8qKXp1HX023RhE |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/ztnvKWYT01dTcAd101ifCnSejCPGuQgz8qKXp1HX023RhE.m3u8 |
| Page/section usage | /work/maxsupport — Video > BG > Gallery > Collection 1 > Details > Container (Project Overview / Year / MAXSUPPORT) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1080, 854x480, 480x270 — available renditions; original unknown |
| Duration | 8.98333s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1066/576; original unknown |
| Poster | https://image.mux.com/ztnvKWYT01dTcAd101ifCnSejCPGuQgz8qKXp1HX023RhE/thumbnail.webp |
| Poster backup | references/assets/images/40c83826c6cb468d.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-09

| Field | Value |
| --- | --- |
| Playback ID | G9TGPWsN9VIZQ48hVBoq2DDG8DDCMjmrOShl7GKT6A8 |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/G9TGPWsN9VIZQ48hVBoq2DDG8DDCMjmrOShl7GKT6A8.m3u8 |
| Page/section usage | /work/pink-parlour — Video > BG > Gallery > Collection 1 > Details > Container (Project Overview / Year / PINK PARLOUR) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1036, 2134x1152, 854x462, 480x260 — available renditions; original unknown |
| Duration | 65.4s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1067/576; original unknown |
| Poster | https://image.mux.com/G9TGPWsN9VIZQ48hVBoq2DDG8DDCMjmrOShl7GKT6A8/thumbnail.webp |
| Poster backup | references/assets/images/19bc8be219eac4c1.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-10

| Field | Value |
| --- | --- |
| Playback ID | AaFrgWRWigy5IlyQcJIOD1ZHfhLaqxCRsFpSg1Jedk00 |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/AaFrgWRWigy5IlyQcJIOD1ZHfhLaqxCRsFpSg1Jedk00.m3u8 |
| Page/section usage | /work/pruvia-marketing — Video > BG > Gallery > Collection 1 > Details > Container (Project Overview / Year / PRUVIA MARKETING) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1036, 2134x1152, 854x462, 480x260 — available renditions; original unknown |
| Duration | 53.4s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1067/576; original unknown |
| Poster | https://image.mux.com/AaFrgWRWigy5IlyQcJIOD1ZHfhLaqxCRsFpSg1Jedk00/thumbnail.webp |
| Poster backup | references/assets/images/d6a233c4151e01d5.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-11

| Field | Value |
| --- | --- |
| Playback ID | pCwqQoC8ykYHnwAL1EsD9NR6OY32t262mRgJGHrlXHE |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/pCwqQoC8ykYHnwAL1EsD9NR6OY32t262mRgJGHrlXHE.m3u8 |
| Page/section usage | /work/riceville-autobody-trailer-llc — Video > BG > Gallery > Collection 1 > Details > Container (Project Overview / Year / RICEVILLE AUTOBODY & TRAILER LLC) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1080, 854x480, 480x270 — available renditions; original unknown |
| Duration | 11.63333s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1066/576; original unknown |
| Poster | https://image.mux.com/pCwqQoC8ykYHnwAL1EsD9NR6OY32t262mRgJGHrlXHE/thumbnail.webp |
| Poster backup | references/assets/images/73ce9624b9ccaa0a.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-12

| Field | Value |
| --- | --- |
| Playback ID | AjbEgsylt6MPywomrZV02f2CVl401v6bA00FUdTUuyH4EI |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/AjbEgsylt6MPywomrZV02f2CVl401v6bA00FUdTUuyH4EI.m3u8 |
| Page/section usage | /work/sevendollarsites — Video > BG > Gallery > Collection 1 > Details > Container (Project Overview / Year / SEVENDOLLARSITES) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1080, 854x480, 480x270 — available renditions; original unknown |
| Duration | 8.98333s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1066/576; original unknown |
| Poster | https://image.mux.com/AjbEgsylt6MPywomrZV02f2CVl401v6bA00FUdTUuyH4EI/thumbnail.webp |
| Poster backup | references/assets/images/b9121a07f348372d.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-13

| Field | Value |
| --- | --- |
| Playback ID | aHmfZp2Itzt33wsNZWPis1ygSHczV01BU3d9NyvApECA |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/aHmfZp2Itzt33wsNZWPis1ygSHczV01BU3d9NyvApECA.m3u8 |
| Page/section usage | /work/techsourcify — Video > BG > Gallery > Collection 1 > Details > Container (Project Overview / Year / TECHSOURCIFY) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1080, 854x480, 480x270 — available renditions; original unknown |
| Duration | 8.98333s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1066/576; original unknown |
| Poster | https://image.mux.com/aHmfZp2Itzt33wsNZWPis1ygSHczV01BU3d9NyvApECA/thumbnail.webp |
| Poster backup | references/assets/images/799240872e89d0c0.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-14

| Field | Value |
| --- | --- |
| Playback ID | G6SuYKOIhoz9U8E1tzHUqqC1cSbw4avf13YpS5e48400 |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/G6SuYKOIhoz9U8E1tzHUqqC1cSbw4avf13YpS5e48400.m3u8 |
| Page/section usage | /work/the-builder-brand — Video > BG > Gallery > Collection 1 > Details > Container (Project Overview / Year / THE BUILDER BRAND) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1280x720, 854x480, 480x270 — available renditions; original unknown |
| Duration | 15.1s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1067/576; original unknown |
| Poster | https://image.mux.com/G6SuYKOIhoz9U8E1tzHUqqC1cSbw4avf13YpS5e48400/thumbnail.webp |
| Poster backup | references/assets/images/23c05c87013f4b7a.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-15

| Field | Value |
| --- | --- |
| Playback ID | Ptb7RGQAQB3dhcU8X3jLACI6Ic397tNVt7Ni3nl4Jdo |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/Ptb7RGQAQB3dhcU8X3jLACI6Ic397tNVt7Ni3nl4Jdo.m3u8 |
| Page/section usage | /work/twlvone — Video > BG > Gallery > Collection 1 > Details > Container (Project Overview / Year / TWLVONE) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1080, 854x480, 480x270 — available renditions; original unknown |
| Duration | 8.98333s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1066/576; original unknown |
| Poster | https://image.mux.com/Ptb7RGQAQB3dhcU8X3jLACI6Ic397tNVt7Ni3nl4Jdo/thumbnail.webp |
| Poster backup | references/assets/images/5f891ce013e7bf0e.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-16

| Field | Value |
| --- | --- |
| Playback ID | R8fIjUoxWjLToqOhlQQPP4IFtqbMANjVYkcXDoUqRZA |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/R8fIjUoxWjLToqOhlQQPP4IFtqbMANjVYkcXDoUqRZA.m3u8 |
| Page/section usage | /case-study/molly — Video > Collection 2 > Details > Container > Project Detail > Container (Challenges / Overview / Overview) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1334x720, 854x460, 480x260 — available renditions; original unknown |
| Duration | 8.4s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1066/576; original unknown |
| Poster | https://image.mux.com/R8fIjUoxWjLToqOhlQQPP4IFtqbMANjVYkcXDoUqRZA/thumbnail.webp |
| Poster backup | references/video-posters/7ccdba7f47ec3d3b.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-17

| Field | Value |
| --- | --- |
| Playback ID | CyNsBbtZhEm0202PpVYXwQjbpnkiaamEc45uEY4006cKUk |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/CyNsBbtZhEm0202PpVYXwQjbpnkiaamEc45uEY4006cKUk.m3u8 |
| Page/section usage | /case-study/molly — Inner Video > Top > Primary (UMA); /case-study/molly — Inner Video > Top > Phone (UMA); /case-study/oh-japan — Inner Video > Top > Primary (UMA); /case-study/oh-japan — Inner Video > Top > Phone (UMA) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1152x720, 768x480, 432x270 — available renditions; original unknown |
| Duration | 9.1s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/CyNsBbtZhEm0202PpVYXwQjbpnkiaamEc45uEY4006cKUk/thumbnail.webp |
| Poster backup | references/video-posters/290d0a9a6c1dc93e.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-18

| Field | Value |
| --- | --- |
| Playback ID | H01h7mWl7ou02CaxDi8Mi02c1wbfi5WBF9ytxEJ3ul02fsA |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/H01h7mWl7ou02CaxDi8Mi02c1wbfi5WBF9ytxEJ3ul02fsA.m3u8 |
| Page/section usage | /case-study/molly — Inner Video > Top > Primary (Oh! Japan); /case-study/molly — Inner Video > Top > Phone (Oh! Japan); /case-study/upcountry-manpower-agency — Inner Video > Top > Primary (Oh! Japan); /case-study/upcountry-manpower-agency — Inner Video > Top > Phone (Oh! Japan) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1620x1080, 720x480, 404x270 — available renditions; original unknown |
| Duration | 4s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/H01h7mWl7ou02CaxDi8Mi02c1wbfi5WBF9ytxEJ3ul02fsA/thumbnail.webp |
| Poster backup | references/video-posters/c4fc26a4f7a89b3c.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-19

| Field | Value |
| --- | --- |
| Playback ID | Y00sCjqE01d22t9SgDALNcvo02FgZKN8bFn1vvNy016LnKU |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/Y00sCjqE01d22t9SgDALNcvo02FgZKN8bFn1vvNy016LnKU.m3u8 |
| Page/section usage | /case-study/oh-japan — Video > Collection 2 > Details > Container > Project Detail > Container (Challenges / Overview / Overview) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1036, 2000x1080, 854x462, 480x260 — available renditions; original unknown |
| Duration | 8.31667s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1066/576; original unknown |
| Poster | https://image.mux.com/Y00sCjqE01d22t9SgDALNcvo02FgZKN8bFn1vvNy016LnKU/thumbnail.webp |
| Poster backup | references/video-posters/12a51189c0946c5a.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-20

| Field | Value |
| --- | --- |
| Playback ID | S00685EwKBRmUhrc7xfpusl5u3j00D0200EWKK2VqwwkD7g |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/S00685EwKBRmUhrc7xfpusl5u3j00D0200EWKK2VqwwkD7g.m3u8 |
| Page/section usage | /case-study/oh-japan — Inner Video > Top > Primary (Molly); /case-study/oh-japan — Inner Video > Top > Phone (Molly); /case-study/upcountry-manpower-agency — Inner Video > Top > Primary (Molly); /case-study/upcountry-manpower-agency — Inner Video > Top > Phone (Molly) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1280x720, 854x480, 480x270 — available renditions; original unknown |
| Duration | 7.533329999999999s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/S00685EwKBRmUhrc7xfpusl5u3j00D0200EWKK2VqwwkD7g/thumbnail.webp |
| Poster backup | references/video-posters/bb7ba054d509018d.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-21

| Field | Value |
| --- | --- |
| Playback ID | h6ItfPvw1vhSA6AnXDntGQ6ppG12HFgDekZQDZXA00Fc |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/h6ItfPvw1vhSA6AnXDntGQ6ppG12HFgDekZQDZXA00Fc.m3u8 |
| Page/section usage | /case-study/upcountry-manpower-agency — Video > Collection 2 > Details > Container > Project Detail > Container (Challenges / Overview / Overview) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1334x720, 854x460, 480x260 — available renditions; original unknown |
| Duration | 8.4s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1066/576; original unknown |
| Poster | https://image.mux.com/h6ItfPvw1vhSA6AnXDntGQ6ppG12HFgDekZQDZXA00Fc/thumbnail.webp |
| Poster backup | references/video-posters/1f8757197d7dd962.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-22

| Field | Value |
| --- | --- |
| Playback ID | 02fDfE6JDxFxMRCU00WjQxvpP34tNq9Oi8s1x7S1Oc013U |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/02fDfE6JDxFxMRCU00WjQxvpP34tNq9Oi8s1x7S1Oc013U.m3u8 |
| Page/section usage | /work/alex-carter — Video > BG > Gallery > Collection 1 > Details > Container (Project Overview / Year / ALEX CARTER) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1036, 854x462, 480x260, 2134x1152 — available renditions; original unknown |
| Duration | 57.46667s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 1067/576; original unknown |
| Poster | https://image.mux.com/02fDfE6JDxFxMRCU00WjQxvpP34tNq9Oi8s1x7S1Oc013U/thumbnail.webp |
| Poster backup | references/video-posters/71398ea5e86616b4.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-23

| Field | Value |
| --- | --- |
| Playback ID | UZwE7nmdawB01YImqmtK00HA3ZmNLJ7DAbCy9J2FUbbag |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/UZwE7nmdawB01YImqmtK00HA3ZmNLJ7DAbCy9J2FUbbag.m3u8 |
| Page/section usage | /work — Inner Video > Top > Secondary (Riceville Autobody & Trailer LLC); /work — Inner Video > Top > Phone (Riceville Autobody & Trailer LLC) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1440x1080, 640x480, 360x270 — available renditions; original unknown |
| Duration | 7s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/UZwE7nmdawB01YImqmtK00HA3ZmNLJ7DAbCy9J2FUbbag/thumbnail.webp |
| Poster backup | references/video-posters/974fdd2b0fe81333.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-24

| Field | Value |
| --- | --- |
| Playback ID | RI76vt7vaorqZCBhDke00etx3us8pFXPrsl5Vb3Yonm4 |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/RI76vt7vaorqZCBhDke00etx3us8pFXPrsl5Vb3Yonm4.m3u8 |
| Page/section usage | /work — Inner Video > Top > Secondary > Project (Jaruda Aesthetics / Jaruda Aesthetics); /work — Inner Video > Top > Phone > Project (Jaruda Aesthetics / Jaruda Aesthetics) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1620x1080, 720x480, 404x270 — available renditions; original unknown |
| Duration | 4s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/RI76vt7vaorqZCBhDke00etx3us8pFXPrsl5Vb3Yonm4/thumbnail.webp |
| Poster backup | references/video-posters/97e98ea1d3c212b7.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-25

| Field | Value |
| --- | --- |
| Playback ID | LMCRn5QUWOw01oAzWpgE01WP65afbvDgBQiutu02ZbuffA |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/LMCRn5QUWOw01oAzWpgE01WP65afbvDgBQiutu02ZbuffA.m3u8 |
| Page/section usage | /work — Inner Video > Top > Secondary > Project (TWLVONE / TWLVONE); /work — Inner Video > Top > Phone > Project (TWLVONE / TWLVONE) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1440x1080, 640x480, 360x270 — available renditions; original unknown |
| Duration | 7s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/LMCRn5QUWOw01oAzWpgE01WP65afbvDgBQiutu02ZbuffA/thumbnail.webp |
| Poster backup | references/video-posters/afbfae78a54d5516.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-26

| Field | Value |
| --- | --- |
| Playback ID | qkT01n2G58QBLxrxgQSw358kxxaSQ9vakKCl79O01feLQ |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/qkT01n2G58QBLxrxgQSw358kxxaSQ9vakKCl79O01feLQ.m3u8 |
| Page/section usage | /work — Inner Video > Top > Secondary > Project (Pink Parlour / Pink Parlour); /work — Inner Video > Top > Phone > Project (Pink Parlour / Pink Parlour) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1620x1080, 720x480, 404x270 — available renditions; original unknown |
| Duration | 4s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/qkT01n2G58QBLxrxgQSw358kxxaSQ9vakKCl79O01feLQ/thumbnail.webp |
| Poster backup | references/video-posters/5323c0b635cb219f.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-27

| Field | Value |
| --- | --- |
| Playback ID | mnfhA4ecl02AjxUzlPezCyGnA2Uptp5CoEeiYNOMcIRM |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/mnfhA4ecl02AjxUzlPezCyGnA2Uptp5CoEeiYNOMcIRM.m3u8 |
| Page/section usage | /work — Inner Video > Top > Secondary > Project (Maxsupport / Maxsupport); /work — Inner Video > Top > Phone > Project (Maxsupport / Maxsupport) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1440x1080, 640x480, 360x270 — available renditions; original unknown |
| Duration | 7s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/mnfhA4ecl02AjxUzlPezCyGnA2Uptp5CoEeiYNOMcIRM/thumbnail.webp |
| Poster backup | references/video-posters/063d3d1b47f73baa.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## video-original-28

| Field | Value |
| --- | --- |
| Playback ID | TUhSChd1Uz7aoYLo9fl4H2QfGWlAQJmIp5HwIxHwBVs |
| Original filename | Not exposed by Mux playback URL; owner export filename required |
| Source URL | https://stream.mux.com/TUhSChd1Uz7aoYLo9fl4H2QfGWlAQJmIp5HwIxHwBVs.m3u8 |
| Page/section usage | /work — Inner Video > Top > Secondary > Project (Techsourcify / Techsourcify); /work — Inner Video > Top > Phone > Project (Techsourcify / Techsourcify) |
| Format | HLS playlist (.m3u8); original export format unknown |
| Resolution | 1920x1080, 854x480, 480x270 — available renditions; original unknown |
| Duration | 6s — playback metadata |
| Original file size | Unknown |
| Aspect ratio | CSS 16/9; original unknown |
| Poster | https://image.mux.com/TUhSChd1Uz7aoYLo9fl4H2QfGWlAQJmIp5HwIxHwBVs/thumbnail.webp |
| Poster backup | references/video-posters/28f3a008ad7b762b.webp |
| Autoplay / loop / muted | [[true],[true],[true]] |
| Playback controls | Source custom properties --controls:none and --play-button:none; controls visually suppressed |
| Responsive behavior | Player width 100%; cover fit requested. Desktop 1440 and resized mobile 390 placements retained below; decoded stream resolution is not CSS display size. |
| Loading behavior | Player preload metadata observed; iframe/player requests can occur before hover. Autoplay active in sampled embedded players; complete request scheduling is not certified. |
| Download / local video | Original not downloaded; source HLS accessible; owner export/identity mapping required; local video path unavailable |
| Ownership / hosting | Portfolio/client work and embedded media/audio rights require owner confirmation; Cannot independently host from playback ID alone; obtain approved original/export, preserve exact clip/crop and select delivery. Do not reconstruct stream or derive substitute without approval. |

## Low recurring-cost production strategy

Prefer native video files served statically by the existing Next.js/Vercel deployment if approved final delivery files, expected traffic and plan limits fit. Keep untouched masters in local backup, outside the deployment. After separate approval, generate delivery derivatives from masters with matched crop, resolution, duration and perceptual quality; preserve originals and test visual comparisons. No encoding was performed in this audit.

Use posters, restrained preload and viewport/hover playback to avoid transferring every clip on every visit. Native MP4 delivery can avoid a paid streaming runtime, but codecs, range requests, caching and mobile playback need QA. If total delivery bytes or sustained bandwidth make static deployment unsuitable, compare one owner-approved object-storage/CDN option; no provider or paid plan is selected now.

Current official documentation lists a CLI source-upload total of 100 MB on Hobby and 1 GB on Pro; that is not a documented per-video size cap. Do not upload the audit folder or equate CLI source limits with all Git/build deployment limits. [Vercel limits](https://vercel.com/docs/limits).

Hobby currently includes 100 GB Fast Data Transfer, 10 GB Fast Origin Transfer and 1 million CDN requests; usage can pause when allowances are exceeded. About 2,000 complete transfers of the unoptimized 50 MB showreel alone would approach 100 GB, before other assets. This is an illustrative transfer equivalent, not a visitor forecast. [Hobby allowances](https://vercel.com/docs/plans/hobby).

Serve media for this portfolio, not as an unrelated hot-linking host; Vercel identifies media hosting for hot-linking as outside fair use. Recheck plan eligibility and limits at Phase 10. [Fair use](https://vercel.com/docs/limits/fair-use-guidelines).
