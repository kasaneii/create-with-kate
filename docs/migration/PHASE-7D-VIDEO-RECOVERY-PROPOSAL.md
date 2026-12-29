# Phase 7D — Video recovery proposal

Status: proposal for owner approval (2026-12-28). **No stream was reconstructed, no segment was downloaded and nothing was re-encoded.** AGENTS.md forbids reconstructing streams; recovering Mux renditions would need an explicit owner decision superseding that rule (proposals P021 and P022).

## 1. Reconciliation

- **Mandatory 15** (D-level requirement since Phase 1): video-original-01 to 15. Four are project-card previews (01–04) plus 07, and ten are Work detail videos (05, 06, 08–15).
- **Additional 13** found in iframe review: video-original-16 to 28. These are the three case-study detail videos, Alex Carter's detail video (22) and nine card previews.
- **Showreel:** `video-direct-01`, already downloaded and validated (1920 × 1080, 31.58s, 50,130,642 bytes, SHA-256 recorded).
- **Live check, 2026-12-28:** the site still requests exactly these 28 playback IDs; there are no new or removed videos.

| Group | Detail videos | Card previews | Durations | Best available rendition |
| --- | --- | --- | --- | --- |
| Mandatory 15 | 10 | 5 | Previews 4–7s; details 9–65.4s | 1280 × 720 to 2134 × 1152 (H.264, avc1) |
| Additional 13 | 4 | 9 | Previews 4–9.1s; details 8.3–57.5s | 1152 × 720 to 2134 × 1152 |

Per-video durations, renditions, codecs, posters and page/section mappings are in [video-inventory.json](video-inventory.json). Estimated best-rendition sizes are in [asset-inventory-7d.json](asset-inventory-7d.json): about 134 MB for the mandatory 15 and 199 MB for all 28. These are bandwidth × duration estimates of re-encoded renditions, not master sizes.

**Detail versus preview mapping.**
- Previews are short muted loops shown on cards (Home, /work and related-project cards). Details are longer clips in each project's "Project Overview".
- Several projects have both, for example LumenVoice (preview 01, detail 06) and Alex Carter (preview 04, detail 22).
- A long detail video does not necessarily contain the exact preview cut. The owner must confirm which export produces each preview (the Phase 1 rule).

## 2. Recovery options

| Option | Quality | Requirements | Limitations |
| --- | --- | --- | --- |
| **A. Owner supplies original exports** (recommended) | Masters: best possible | The owner locates the 15 (ideally 28) project exports and the preview cuts, plus confirmation of client and music rights | Depends on the owner's archive; preview cuts may need re-editing to match the original timing |
| B. Download from the Mux dashboard (if the owner's account still exists) | Mux stores the uploaded master; "master access" downloads can return the original or a high-quality MP4 | Owner login; enabling master access temporarily, per Mux's documentation | Account availability unknown; actions on a third-party account need the owner |
| C. Rebuild from public HLS renditions (P021) | Re-encoded derivatives, at best 1080p–2134px at Mux's bitrate; further loss if re-encoded again | **An owner decision superseding AGENTS.md**, FFmpeg installed, rights confirmed | Not the masters; possible audio-track issues; must be compared against the original playback (P022) before acceptance |
| D. Record playback (screen capture) | Poor | Not recommended | Lossy, timing drift; effectively a substitute, so forbidden by the no-substitution rule |

## 3. Recommended path

1. The owner tries A, then B, for the mandatory 15 first, then for the additional 13.
2. Back up any delivered master immediately (see the [backup proposal](PHASE-7D-BACKUP-PROPOSAL.md)) and record SHA-256 hashes, then run FFprobe to measure resolution, duration, codec, frame rate and audio.
3. Map each master to its playback ID by comparing duration and frames with the public playback. Use the preserved posters for a visual check; no segments are needed for this.
4. Only if A and B fail for specific videos: decide on option C for those IDs, explicitly superseding AGENTS.md, with P022 quality acceptance criteria (resolution, bitrate, duration within 0.1s, visual match).
5. Encode web derivatives from the masters:
   - H.264 MP4, 1080p for details and preview-size loops;
   - a first-frame poster;
   - `preload="metadata"`, `muted` and `playsinline` for autoplay previews.
6. Decide hosting: `public/` (repository size and host limits), Vercel, or object storage (P024/P025). Then integrate and clear the A16 gate with playback and failure QA.

## 4. Decisions requested

- Owner search for original exports or Mux dashboard access (options A/B).
- Whether option C may be considered for any video. This would supersede the AGENTS.md rule and needs a new decision ID.
- Rights confirmation for client footage and any soundtrack.
- Approval to install FFprobe/FFmpeg when masters arrive.
- Video hosting choice.
