# Phase 7D.4 — Video recovery readiness

Status: preparation only (2026-12-30), written at the Phase 7D.3 closure under D092. **No stream was reconstructed, no segment was downloaded and nothing was encoded.** AGENTS.md still forbids reconstructing streams. Phase 7D.4 needs its own owner instruction.

Sources: [09-VIDEO-INVENTORY.md](09-VIDEO-INVENTORY.md), [video-inventory.json](video-inventory.json), [PHASE-7D-VIDEO-RECOVERY-PROPOSAL.md](PHASE-7D-VIDEO-RECOVERY-PROPOSAL.md) and the video records in [asset-inventory-7d.json](asset-inventory-7d.json).

## 1. The 28 Mux records

- **Priority.** P1 is the mandatory 15 (video-original-01 to 15), required since Phase 1. P2 is the four additional detail videos, which carry the main "Overview" media of a detail page. P3 is the nine additional card previews.
- **Sizes.** These are bandwidth × duration estimates of Mux's best rendition, not master sizes. Master sizes are unknown.
- **Posters.** Every record has an archived poster, but all 28 are Mux-generated thumbnails (derivatives). The first 15 are inventory images, the other 13 are `poster-*` records. They are saved and not placed: per the no-substitution rule they cannot stand in for a video. They can serve as `poster` frames once the video itself is integrated.
- **Intended playback** (all 28, measured on the source):
  - autoplay, loop, muted, inline;
  - controls hidden through the player's `--controls:none` and `--play-button:none`;
  - preload metadata;
  - cover fit at 100% of the slot width.

  The local slots keep `data-media-state="provisional"` until real files arrive.

| # | Video | Project | Type | Priority | Duration (s) | Highest rendition (not the master) | Codec | Est. size (MB) | Existing poster |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | video-original-01 | LumenVoice | Preview | P1 (mandatory 15) | 7 | 1440x1080 | avc1.64002a | 3.5 | asset-083 (Mux thumbnail) |
| 2 | video-original-02 | The Builder Brand | Preview | P1 (mandatory 15) | 6 | 1920x1080 | avc1.64002a | 2.9 | asset-080 (Mux thumbnail) |
| 3 | video-original-03 | Sevendollarsites | Preview | P1 (mandatory 15) | 7 | 1440x1080 | avc1.64002a | 3.4 | asset-081 (Mux thumbnail) |
| 4 | video-original-04 | Alex Carter | Preview | P1 (mandatory 15) | 6 | 1920x1080 | avc1.64002a | 2.7 | asset-082 (Mux thumbnail) |
| 5 | video-original-05 | Jaruda Aesthetics | Detail | P1 (mandatory 15) | 29.32 | 2134x1152 | avc1.640032 | 15.7 | asset-103 (Mux thumbnail) |
| 6 | video-original-06 | LumenVoice | Detail | P1 (mandatory 15) | 49.5 | 2134x1152 | avc1.640032 | 24.0 | asset-111 (Mux thumbnail) |
| 7 | video-original-07 | Pruvia Marketing | Preview | P1 (mandatory 15) | 4 | 1620x1080 | avc1.64002a | 1.6 | asset-112 (Mux thumbnail) |
| 8 | video-original-08 | Maxsupport | Detail | P1 (mandatory 15) | 8.98 | 1920x1080 | avc1.64002a | 2.0 | asset-121 (Mux thumbnail) |
| 9 | video-original-09 | Pink Parlour | Detail | P1 (mandatory 15) | 65.4 | 2134x1152 | avc1.640032 | 37.2 | asset-130 (Mux thumbnail) |
| 10 | video-original-10 | Pruvia Marketing | Detail | P1 (mandatory 15) | 53.4 | 2134x1152 | avc1.640032 | 27.7 | asset-138 (Mux thumbnail) |
| 11 | video-original-11 | Riceville Autobody & Trailer LLC | Detail | P1 (mandatory 15) | 11.63 | 1920x1080 | avc1.64002a | 2.7 | asset-146 (Mux thumbnail) |
| 12 | video-original-12 | Sevendollarsites | Detail | P1 (mandatory 15) | 8.98 | 1920x1080 | avc1.64002a | 2.7 | asset-155 (Mux thumbnail) |
| 13 | video-original-13 | Techsourcify | Detail | P1 (mandatory 15) | 8.98 | 1920x1080 | avc1.64002a | 2.6 | asset-164 (Mux thumbnail) |
| 14 | video-original-14 | The Builder Brand | Detail | P1 (mandatory 15) | 15.1 | 1280x720 | avc1.640020 | 2.8 | asset-172 (Mux thumbnail) |
| 15 | video-original-15 | TWLVONE | Detail | P1 (mandatory 15) | 8.98 | 1920x1080 | avc1.64002a | 2.5 | asset-180 (Mux thumbnail) |
| 16 | video-original-16 | Molly (case study) | Detail | P2 (additional detail) | 8.4 | 1334x720 | avc1.640028 | 1.6 | poster-7ccdba7f47ec3d3b (Mux poster) |
| 17 | video-original-17 | UMA (case study) | Preview | P3 (additional preview) | 9.1 | 1152x720 | avc1.640020 | 2.0 | poster-290d0a9a6c1dc93e (Mux poster) |
| 18 | video-original-18 | Oh! Japan (case study) | Preview | P3 (additional preview) | 4 | 1620x1080 | avc1.64002a | 1.2 | poster-c4fc26a4f7a89b3c (Mux poster) |
| 19 | video-original-19 | Oh! Japan (case study) | Detail | P2 (additional detail) | 8.32 | 2000x1080 | avc1.64002a | 4.7 | poster-12a51189c0946c5a (Mux poster) |
| 20 | video-original-20 | Molly (case study) | Preview | P3 (additional preview) | 7.53 | 1280x720 | avc1.640020 | 1.7 | poster-bb7ba054d509018d (Mux poster) |
| 21 | video-original-21 | Upcountry Manpower Agency (case study) | Detail | P2 (additional detail) | 8.4 | 1334x720 | avc1.640028 | 1.8 | poster-1f8757197d7dd962 (Mux poster) |
| 22 | video-original-22 | Alex Carter | Detail | P2 (additional detail) | 57.47 | 2134x1152 | avc1.640032 | 39.4 | poster-71398ea5e86616b4 (Mux poster) |
| 23 | video-original-23 | Riceville Autobody & Trailer LLC | Preview | P3 (additional preview) | 7 | 1440x1080 | avc1.64002a | 1.6 | poster-974fdd2b0fe81333 (Mux poster) |
| 24 | video-original-24 | Jaruda Aesthetics | Preview | P3 (additional preview) | 4 | 1620x1080 | avc1.64002a | 1.8 | poster-97e98ea1d3c212b7 (Mux poster) |
| 25 | video-original-25 | TWLVONE | Preview | P3 (additional preview) | 7 | 1440x1080 | avc1.64002a | 3.1 | poster-afbfae78a54d5516 (Mux poster) |
| 26 | video-original-26 | Pink Parlour | Preview | P3 (additional preview) | 4 | 1620x1080 | avc1.64002a | 1.6 | poster-5323c0b635cb219f (Mux poster) |
| 27 | video-original-27 | Maxsupport | Preview | P3 (additional preview) | 7 | 1440x1080 | avc1.64002a | 1.6 | poster-063d3d1b47f73baa (Mux poster) |
| 28 | video-original-28 | Techsourcify | Preview | P3 (additional preview) | 6 | 1920x1080 | avc1.64002a | 2.9 | poster-28f3a008ad7b762b (Mux poster) |

Estimated best-rendition total: mandatory 15 = 133.8 MB, additional 13 = 64.9 MB, all 28 = 198.8 MB.

| Group | Records | Details | Previews | Estimated best-rendition size |
| --- | --- | --- | --- | --- |
| Mandatory 15 (P1) | 15 | 10 | 5 | 133.8 MB |
| Additional 13 (P2 + P3) | 13 | 4 | 9 | 64.9 MB |
| All 28 | 28 | 14 | 14 | 198.8 MB |

The 28 IDs do not prove 28 distinct masters: a preview may be cut from the same export as its project's detail video (for example LumenVoice 01/06, Alex Carter 04/22, Pruvia 07/10). The owner must confirm which export produces each preview.

## 2. The homepage showreel

- **Record:** `asset-052` (`video-direct-01`). It is the MP4 that Framer itself served at `framerusercontent.com/assets/T4zY9LY1lnspcsqYoEkX4awwjPg.mp4`, not a Mux stream.
- **Properties:** 1920 × 1080, 31.58 s, 50,130,642 bytes, SHA-256 `f9539380…5588f01`.
- **Where it is kept:** archived unmodified at `03-video-originals/asset-052.mp4` and in the D088 backup.
- **Rights:** cleared under D091. Status "saved, not placed"; the homepage Showreel slot is still provisional.
- **Source playback:**
  - loop, muted, no controls, preload auto, `object-fit: contain`;
  - 1400 × 500 at desktop, 358 × 270 at 390px;
  - the trigger (autoplay or scroll script) is unverified.

**It can be integrated without any Mux recovery.** No stream needs rebuilding: the file is the published original. Two ways:

| Option | What it needs | Trade-off |
| --- | --- | --- |
| S1. Ship the unmodified MP4 | Owner approval to publish a 50.1 MB file; a hosting decision (in the repository it is under GitHub's 100 MB hard limit but above its 50 MB warning, and it would double the repository's media) | Exact source bytes, no encoding; heavy for phones (50 MB for 31 s) |
| S2. Encode web derivatives from the archived MP4 | Approval to install and use FFmpeg; target sizes, for example 1080p and 720p H.264 plus a poster | Much smaller delivery; a second-generation encode of an already compressed file, so it needs a visual acceptance check |

Either way the playback trigger must be measured on the source before integration (an autoplay attribute was not observed).

## 3. Recovery options for the 28

| Option | Quality | Needs | Status |
| --- | --- | --- | --- |
| A. Owner supplies the original exports (recommended) | Masters | The owner locates the 15 (ideally 28) exports and the preview cuts | Awaiting owner |
| B. Download masters from the owner's Mux dashboard ("master access") | Original upload or a high-quality MP4 | The owner's Mux login; temporary master access, enabled by the owner | Account status unknown |
| C. Authorized rendition recovery from public HLS (P021/P022) | Re-encoded derivatives at Mux bitrates (up to 2134 × 1152) | **A new owner decision superseding the AGENTS.md prohibition**, FFmpeg, acceptance criteria (duration within 0.1 s, resolution, visual match) | Prohibited until decided |
| D. Screen recording | Poor | — | Rejected (counts as a substitute) |

**Recommended sequence:**
1. A or B for P1, then P2, then P3.
2. Hash and back up every delivered master immediately (master archive plus a supplemental backup).
3. FFprobe each master (resolution, duration, codec, frame rate, audio) and map it to its playback ID by duration and frame comparison against the archived posters.
4. Only for IDs that A and B cannot cover, consider C under a new decision ID.
5. Encode web derivatives and choose hosting (repository, Vercel, or object storage under P024/P025), then integrate and clear the mandatory video gate with playback, reduced-motion and failure QA.

## 4. Decisions needed before Phase 7D.4

1. Whether the owner can supply original exports (A) or Mux dashboard access (B), starting with the mandatory 15.
2. Whether option C may be considered for any ID (supersedes AGENTS.md; needs a decision ID).
3. Showreel: S1 or S2, and whether to install FFmpeg/FFprobe.
4. Video hosting: repository size versus external storage. No paid storage or Git LFS without approval.
