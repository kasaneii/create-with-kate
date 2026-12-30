# Phase 7D.4A — Showreel optimization and video recovery preparation

Status: completed on 2026-12-30 under **D093**. **Awaiting owner review.** Nothing is staged, committed or pushed; the application code is unchanged.

Base: Phase 7D.3 closure `83325d0` on `migration/framer-to-nextjs`. Preview: http://127.0.0.1:3000/.

**Not done, as instructed:**
- no Mux segment download, HLS reconstruction or encoding of Mux-derived video;
- no application integration, hosting choice, paid storage, deployment or Phase 8;
- the archived master was not modified.

## 1. Showreel source verification

| Field | Value |
| --- | --- |
| Record | `asset-052` / `video-direct-01`, the homepage showreel MP4 that Framer served (`framerusercontent.com/assets/T4zY9LY1lnspcsqYoEkX4awwjPg.mp4`) |
| Archive path | `03-video-originals/asset-052.mp4` (read-only) |
| SHA-256 | `f9539380c826bf837e3cadda4f22b67d9a05c4020721afd495ac4f7ed5588f01`: matches the asset inventory, the archive `SHA256SUMS.txt` and the D088 backup |
| Size | 50,130,642 bytes |

## 2. FFprobe metadata (portable FFprobe 9.1)

| Property | Value |
| --- | --- |
| Duration | 31.583333 s, 1,895 frames |
| Resolution / aspect | 1920 × 1080, square pixels (SAR 1:1), 16:9; no rotation metadata |
| Frame rate | 60/1 constant |
| Video codec | H.264 High, level 4.2, progressive, 3 B-frames |
| Audio | **None**: the file has a single video stream |
| Bitrate | 12.69 Mb/s (container 12.70 Mb/s) |
| Pixel format / colour | yuv420p, limited range; **no colour tags** (primaries, transfer and matrix unspecified, so browsers treat it as BT.709 HD) |
| Compression | x264 r3060, **two-pass at 13,282 kb/s**, preset-medium-like settings (subme 6, ref 2), keyint 250 (keyframes at 0, 1.4, 2.7, … s) |
| Container layout | `ftyp`, `free`, `mdat`, then **`moov` at the end**: not progressive. A browser must download up to the end of the 50 MB file before it can start playback, unless the server supports range requests. |

The bitrate is high for this content (screen recordings, gradients, typography), which leaves a large margin for quality-based re-encoding.

## 3. Original playback behaviour (live Framer site, read-only probe, Chromium, 2026-12-30)

| Behaviour | Measured |
| --- | --- |
| Attributes | `muted`, `loop`, `playsinline`, `preload="auto"`; **no** `autoplay` attribute, no `poster`, no controls; `object-fit: contain` |
| Start | Framer's script starts playback on page load, even while the reel is below the fold |
| Leaving the viewport | Pauses once scrolled out of view; resumes from the same frame when scrolled back |
| Audio | None (no audio track; `webkitAudioDecodedByteCount` 0) |
| Reduced motion | Keeps playing: the source ignores `prefers-reduced-motion` |
| Rendered video box | 1920: grows from 188 × 108 to 1877 × 1078 (the existing expand motion); 1440: 1400 × 450; 810: 770 × 500; 390: 358 × 253 |
| Largest picture actually shown | With `contain`: ≈1877 × 1056 at 1920 (DPR 1); 800 × 450 at 1440; 770 × 433 at 810; 358 × 201 at 390 |

So 1080p is needed for wide desktop and high-density laptops (800 CSS px × DPR 2 = 1600 px). Below 810px the picture is at most 770 CSS px wide, and on phones 358 CSS px × DPR 3 = 1074 px, which a 1280 × 720 rendition covers.

## 4. Candidates and settings

All candidates were encoded from the archived master with the portable FFmpeg 9.1 and keep:
- all 1,895 frames at 60 fps, the exact duration and the original aspect ratio, with no upscaling;
- a keyframe every 2 s (helps seeking and looping);
- no audio (the source has none);
- no added colour tags, so they stay untagged exactly like the source and browsers interpret both the same way;
- MP4 `+faststart` (`moov` before `mdat`, verified).

They are stored in the archive at `09-production-optimized/showreel/`, with the encode script, metrics and comparison sheets in `records/`.

Common H.264 settings: `-c:v libx264 -preset slow -profile:v high -pix_fmt yuv420p -g 120 -bf 3 -x264-params aq-mode=3 -movflags +faststart -an`.

| Candidate | Settings | Size | Reduction | Bitrate | VMAF (mean / min) | SSIM Y | PSNR Y |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Source | x264 2-pass 13.3 Mb/s | 50.13 MB | — | 12.69 Mb/s | — | — | — |
| A. 1080p60 H.264 | CRF 20, level 4.2 | 19.68 MB | −60.7% | 4.99 Mb/s | 96.39 / 89.52 | 0.9933 | 39.80 dB |
| **B. 1080p60 H.264** | **CRF 23, level 4.2** | **14.12 MB** | **−71.8%** | **3.58 Mb/s** | **95.58 / 88.68** | **0.9911** | **39.08 dB** |
| C. 1080p60 H.264 | CRF 26, level 4.2 | 10.28 MB | −79.5% | 2.60 Mb/s | 94.33 / 85.61 | 0.9876 | 38.12 dB |
| **D. 720p60 H.264** | **CRF 22, level 3.2, Lanczos downscale** | **7.64 MB** | **−84.8%** | **1.93 Mb/s** | **97.14 at 720p display** (87.97 if upscaled to 1080p) | 0.9916 at 720p | — |
| E. 1080p60 VP9 WebM | CRF 32, `-b:v 0`, good/cpu-used 2, row-mt | 16.73 MB | −66.6% | 4.24 Mb/s | 97.59 | 0.9887 | — |

Metrics: libvmaf (v0.6.1 model), SSIM and PSNR against the master; timestamps normalised for the WebM. At the 1280 × 720 display size, candidate B scores VMAF 98.42.

## 5. Visual comparison

Sheets in `09-production-optimized/showreel/records/`:
- `compare-crops.png`: five moments (large type, a packaging scene, a gradient UI, white type over a photo, a small-text landing page), at 1:1 for every candidate;
- `text-zoom-3x.png`: the smallest text in the reel ("Enter your business type", "What Other Services do you offer?") at 3× nearest-neighbour;
- `grain-zoom-3x.png`: the film grain on the opening grey gradient (the lowest-scoring frames) at 3×.

| Aspect | Finding |
| --- | --- |
| Text and fine detail | A and B are indistinguishable from the source at 3×; C is nearly so. D is visibly soft with ringing only when enlarged to 1080p; at its 720p display size it is clean (VMAF 97). |
| Grain and gradients | The weakest material. **C turns the grain into visible blocky clumps** on the opening gradient; B keeps it close to the source. No banding in A or B. |
| Motion | All candidates keep every frame at 60 fps (same frame count and duration); no dropped or duplicated frames. |
| Colour | Same untagged BT.709 interpretation as the source; no shifts seen in the crops (U/V PSNR 44–45 dB for A–C). |
| Compatibility | H.264 High in MP4 plays natively in every target browser, including iOS Safari inline (`playsinline`, `muted`); level 4.2 covers 1080p60; 720p60 is level 3.2. VP9 WebM needs an MP4 fallback for older Safari. |

**Recommendation:**
- **B (1080p60 H.264 CRF 23, 14.12 MB)** for viewports ≥810px. It is the smallest 1080p candidate without a visible loss: C's grain artefacts show, and C is the first setting below VMAF 95.
- **D (720p60 H.264 CRF 22, 7.64 MB)** for viewports <810px, where the picture is never wider than 770 CSS px.
- **No WebM.** VP9 is slightly better than B at a similar size (+2.6 MB for +2 VMAF), but needs a second format and an H.264 fallback anyway, so it doesn't pay for itself. AV1 was not evaluated, for the same reason (Safari support).

**Bandwidth.** The source preloads the whole 50.13 MB file for every visitor (`preload="auto"`, played from load).
- With B: −36.0 MB per desktop visit (−71.8%).
- With D: −42.5 MB per phone visit (−84.8%).
- With the lazy loading proposed below, visitors who never reach the showreel download nothing.

## 6. Proposed integration (not implemented)

Native `<video>`; no player library.

1. **Markup.** In `home-showreel.tsx`, the frame keeps its class, sizes and the `expandShowreel` GSAP motion: scale .1 → 1 on the sticky 200svh track at ≥1728px, and the title recession. Replace the provisional box with `<video muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true">` (decorative; no audio exists) and `object-fit: contain`, as on the source.
2. **Source selection.** A small client component picks the rendition once at mount: 720p below 810px, 1080p otherwise. It sets `src` when the reel comes within about one viewport of the screen (IntersectionObserver with a root margin), so nothing loads on first paint. `<source media>` would also work in current browsers, but the observer is needed anyway.
3. **Playback triggers** (matching the source): play while the frame intersects the viewport, pause when it leaves, resume from the same frame. Pause when the tab is hidden. Muted autoplay with `playsinline` works on iOS and Android; if `play()` is rejected, the poster stays.
4. **Poster.** The source has none and simply plays. A first-frame WebP poster (about 20–40 KB, from the archived master) avoids an empty frame while the lazy file loads, and is visually identical to the first played frame. *This adds a poster attribute the source does not have; for approval.*
5. **Reduced motion.** The source keeps playing. AGENTS.md requires a useful reduced-motion alternative, so the proposal is: no automatic playback, show the first frame, and a visible, keyboard-operable play/pause button. *This is a parity/accessibility conflict; for approval.*
6. **Failure handling.** On `error` or a stalled network, keep the poster and stop retrying. No console errors. The slot keeps its geometry. The e2e browser-error fixture would catch regressions.
7. **Delivery.** Files under `public/media/video/` (served statically with range requests), plus provenance entries; `build-media.mjs` would copy the chosen archived candidates unchanged. Hosting stays undecided.
8. **Tests.** Assert the right rendition per width, lazy start, play/pause on intersection, loop, no audio track, reduced-motion behaviour, the poster, the error path, no Framer requests, and unchanged expand geometry in the existing visual specs.

## 7. Remaining video recovery

### 7.1 Mapping

- **Mandatory 15 (P1):** video-original-01 to 15: 5 card previews (01, 02, 03, 04, 07) and 10 Work detail videos (05, 06, 08–15).
- **Additional 13:** 4 detail videos (P2: 16, 19, 21 for the three case studies, and 22 for Alex Carter) and 9 card previews (P3: 17, 18, 20, 23–28).
- Together they are exactly **14 projects × (1 preview + 1 detail)**. The pairing is in the last column below.

### 7.2 Original export filenames

**None are known.** Mux playback IDs do not expose upload filenames (all 28 records: "owner export filename required"). The only known published filename is the showreel's (`T4zY9LY1lnspcsqYoEkX4awwjPg.mp4`, a Framer asset name, not necessarily the authoring name).

### 7.3 Preview versus detail

The archived posters of all 14 pairs were compared side by side. In every project the preview is a **different edit**:

| Evidence | Previews | Details |
| --- | --- | --- |
| Content | Montages and angled mockups on gradient backgrounds | Page-scroll recordings |
| Shape | 4:3 (1440 × 1080), 3:2 (1620 × 1080), 16:10 (1152 × 720) or 16:9 | ≈1.85:1 (2134 × 1152, 1920 × 1036) or 16:9 |
| Length | 4–9.1 s | 8.3–65.4 s |

They should **not** be treated as interchangeable. Producing a preview from a detail video (or the reverse) would need re-cropping or re-editing and would change the original appearance. Each needs its own export, unless the owner confirms that a preview was cut from a specific longer master.

### 7.4 Prioritised export checklist

Search order: P1 (mandatory 15), then P2, then P3. For each file found, record:
- the filename, duration, resolution and frame rate;
- whether it is the exact published cut;
- the rights holder for any music (the published versions are silent).

Expected sources: the editing project exports, Mux dashboard "master access" downloads (option B), or client deliverable folders.

| Priority | Video | Project | Page(s) | Type | Best streaming rendition | Est. MB | Original export | Poster | Intended playback | Paired record |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | video-original-01 | LumenVoice | 12 pages (/, etc.) | Preview | 1440x1080 (avc1.64002a) | 3.5 | Unknown: owner export required (filename not exposed by Mux) | asset-083 | Autoplay, muted, loop, inline, no controls | video-original-06 |
| 1 | video-original-02 | The Builder Brand | 2 pages (/, etc.) | Preview | 1920x1080 (avc1.64002a) | 2.9 | Unknown: owner export required (filename not exposed by Mux) | asset-080 | Autoplay, muted, loop, inline, no controls | video-original-14 |
| 1 | video-original-03 | Sevendollarsites | 2 pages (/, etc.) | Preview | 1440x1080 (avc1.64002a) | 3.4 | Unknown: owner export required (filename not exposed by Mux) | asset-081 | Autoplay, muted, loop, inline, no controls | video-original-12 |
| 1 | video-original-04 | Alex Carter | 12 pages (/, etc.) | Preview | 1920x1080 (avc1.64002a) | 2.7 | Unknown: owner export required (filename not exposed by Mux) | asset-082 | Autoplay, muted, loop, inline, no controls | video-original-22 |
| 1 | video-original-05 | Jaruda Aesthetics | /work/jaruda-aesthetics | Detail | 2134x1152 (avc1.640032) | 15.7 | Unknown: owner export required (filename not exposed by Mux) | asset-103 | Autoplay, muted, loop, inline, no controls | video-original-24 |
| 1 | video-original-06 | LumenVoice | /work/lumenvoice | Detail | 2134x1152 (avc1.640032) | 24.0 | Unknown: owner export required (filename not exposed by Mux) | asset-111 | Autoplay, muted, loop, inline, no controls | video-original-01 |
| 1 | video-original-07 | Pruvia Marketing | 3 pages (/work, etc.) | Preview | 1620x1080 (avc1.64002a) | 1.6 | Unknown: owner export required (filename not exposed by Mux) | asset-112 | Autoplay, muted, loop, inline, no controls | video-original-10 |
| 1 | video-original-08 | Maxsupport | /work/maxsupport | Detail | 1920x1080 (avc1.64002a) | 2.0 | Unknown: owner export required (filename not exposed by Mux) | asset-121 | Autoplay, muted, loop, inline, no controls | video-original-27 |
| 1 | video-original-09 | Pink Parlour | /work/pink-parlour | Detail | 2134x1152 (avc1.640032) | 37.2 | Unknown: owner export required (filename not exposed by Mux) | asset-130 | Autoplay, muted, loop, inline, no controls | video-original-26 |
| 1 | video-original-10 | Pruvia Marketing | /work/pruvia-marketing | Detail | 2134x1152 (avc1.640032) | 27.7 | Unknown: owner export required (filename not exposed by Mux) | asset-138 | Autoplay, muted, loop, inline, no controls | video-original-07 |
| 1 | video-original-11 | Riceville Autobody & Trailer LLC | /work/riceville-autobody-trailer-llc | Detail | 1920x1080 (avc1.64002a) | 2.7 | Unknown: owner export required (filename not exposed by Mux) | asset-146 | Autoplay, muted, loop, inline, no controls | video-original-23 |
| 1 | video-original-12 | Sevendollarsites | /work/sevendollarsites | Detail | 1920x1080 (avc1.64002a) | 2.7 | Unknown: owner export required (filename not exposed by Mux) | asset-155 | Autoplay, muted, loop, inline, no controls | video-original-03 |
| 1 | video-original-13 | Techsourcify | /work/techsourcify | Detail | 1920x1080 (avc1.64002a) | 2.6 | Unknown: owner export required (filename not exposed by Mux) | asset-164 | Autoplay, muted, loop, inline, no controls | video-original-28 |
| 1 | video-original-14 | The Builder Brand | /work/the-builder-brand | Detail | 1280x720 (avc1.640020) | 2.8 | Unknown: owner export required (filename not exposed by Mux) | asset-172 | Autoplay, muted, loop, inline, no controls | video-original-02 |
| 1 | video-original-15 | TWLVONE | /work/twlvone | Detail | 1920x1080 (avc1.64002a) | 2.5 | Unknown: owner export required (filename not exposed by Mux) | asset-180 | Autoplay, muted, loop, inline, no controls | video-original-25 |
| 2 | video-original-16 | Molly | /case-study/molly | Detail | 1334x720 (avc1.640028) | 1.6 | Unknown: owner export required (filename not exposed by Mux) | poster-7ccdba7f47ec3d3b | Autoplay, muted, loop, inline, no controls | video-original-20 |
| 2 | video-original-19 | Oh! Japan | /case-study/oh-japan | Detail | 2000x1080 (avc1.64002a) | 4.7 | Unknown: owner export required (filename not exposed by Mux) | poster-12a51189c0946c5a | Autoplay, muted, loop, inline, no controls | video-original-18 |
| 2 | video-original-21 | Upcountry Manpower Agency | /case-study/upcountry-manpower-agency | Detail | 1334x720 (avc1.640028) | 1.8 | Unknown: owner export required (filename not exposed by Mux) | poster-1f8757197d7dd962 | Autoplay, muted, loop, inline, no controls | video-original-17 |
| 2 | video-original-22 | Alex Carter | /work/alex-carter | Detail | 2134x1152 (avc1.640032) | 39.4 | Unknown: owner export required (filename not exposed by Mux) | poster-71398ea5e86616b4 | Autoplay, muted, loop, inline, no controls | video-original-04 |
| 3 | video-original-17 | UMA (Upcountry) | 2 pages (/case-study/molly, etc.) | Preview | 1152x720 (avc1.640020) | 2.0 | Unknown: owner export required (filename not exposed by Mux) | poster-290d0a9a6c1dc93e | Autoplay, muted, loop, inline, no controls | video-original-21 |
| 3 | video-original-18 | Oh! Japan | 2 pages (/case-study/molly, etc.) | Preview | 1620x1080 (avc1.64002a) | 1.2 | Unknown: owner export required (filename not exposed by Mux) | poster-c4fc26a4f7a89b3c | Autoplay, muted, loop, inline, no controls | video-original-19 |
| 3 | video-original-20 | Molly | 2 pages (/case-study/oh-japan, etc.) | Preview | 1280x720 (avc1.640020) | 1.7 | Unknown: owner export required (filename not exposed by Mux) | poster-bb7ba054d509018d | Autoplay, muted, loop, inline, no controls | video-original-16 |
| 3 | video-original-23 | Riceville Autobody & Trailer LLC | /work | Preview | 1440x1080 (avc1.64002a) | 1.6 | Unknown: owner export required (filename not exposed by Mux) | poster-974fdd2b0fe81333 | Autoplay, muted, loop, inline, no controls | video-original-11 |
| 3 | video-original-24 | Jaruda Aesthetics | /work | Preview | 1620x1080 (avc1.64002a) | 1.8 | Unknown: owner export required (filename not exposed by Mux) | poster-97e98ea1d3c212b7 | Autoplay, muted, loop, inline, no controls | video-original-05 |
| 3 | video-original-25 | TWLVONE | /work | Preview | 1440x1080 (avc1.64002a) | 3.1 | Unknown: owner export required (filename not exposed by Mux) | poster-afbfae78a54d5516 | Autoplay, muted, loop, inline, no controls | video-original-15 |
| 3 | video-original-26 | Pink Parlour | /work | Preview | 1620x1080 (avc1.64002a) | 1.6 | Unknown: owner export required (filename not exposed by Mux) | poster-5323c0b635cb219f | Autoplay, muted, loop, inline, no controls | video-original-09 |
| 3 | video-original-27 | Maxsupport | /work | Preview | 1440x1080 (avc1.64002a) | 1.6 | Unknown: owner export required (filename not exposed by Mux) | poster-063d3d1b47f73baa | Autoplay, muted, loop, inline, no controls | video-original-08 |
| 3 | video-original-28 | Techsourcify | /work | Preview | 1920x1080 (avc1.64002a) | 2.9 | Unknown: owner export required (filename not exposed by Mux) | poster-28f3a008ad7b762b | Autoplay, muted, loop, inline, no controls | video-original-13 |

Posters: `asset-080`–`asset-180` are Mux thumbnails archived in `02-framer-derivatives/mux-posters`; `poster-*` are the 13 additional Mux posters. All are derivatives, usable as `poster` frames once the matching video exists.

### 7.5 Decisions still needed

1. **Recovery method for the 28:** A (owner exports, recommended), B (owner's Mux dashboard master access), or C (public HLS renditions; prohibited unless a new decision supersedes AGENTS.md).
2. **Showreel integration:** approve B + D, the first-frame poster and the reduced-motion play/pause alternative, then authorize the integration batch.
3. **Video hosting:** repository versus external storage. No paid storage or Git LFS without approval.

## 8. Estimated production media size

| Item | Size |
| --- | --- |
| Current `public/media` (Phase 7D.3) | 40.81 MB |
| Showreel B + D | 21.76 MB |
| **Total with the showreel** | **≈62.6 MB** |
| The 28 project videos, rough upper bound (Mux best-rendition estimates; mandatory 15 ≈133.8 MB, all 28 ≈198.8 MB) | ≈134–199 MB more |
| **Total with all videos, before any optimization** | **≈196–262 MB** |

Re-encoding delivered masters with the same quality method used here would likely reduce the video part substantially (the showreel fell by 72%). Every video file stays far below GitHub's 100 MB per-file limit, but the total argues for deciding the hosting before the 28 videos arrive.

## 9. Records and integrity

- **Archive:** 22 files added append-only (5 candidates, encode script, metrics, comparison sheets, README). The archive now has 415 entries, all re-verified, 0 mismatches; the master's SHA-256 is unchanged.
- **Untouched:** earlier backups and master files.
- **Scratch:** the probes and intermediates are in the session scratchpad only.
