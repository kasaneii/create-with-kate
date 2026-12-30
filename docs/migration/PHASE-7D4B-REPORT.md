# Phase 7D.4B — Homepage showreel integration

Status: implemented and validated on 2026-12-30 under **D094**. Approved and closed under **D095**, with the closure corrections in section 12; committed as "feat: integrate optimized responsive homepage showreel". Sections 1–9 describe the D094 review state; section 12 supersedes them where they differ (poster, reduced data, loop workaround, media totals). There was no deployment and no hosting change, and Phase 8 has not started. The 28 Mux videos are untouched. Preview: http://127.0.0.1:3000/.

## 1. Summary

- **Integration.** The homepage showreel now plays from local files as a native, muted, looping, inline `<video>`:
  - 1080p (14.1 MB) at viewports 810px and wider, 720p (7.6 MB) below;
  - lazy loading: nothing is downloaded until the reel is about a quarter viewport from the screen;
  - playback while visible, pausing off-screen and in hidden tabs;
  - a first-frame poster;
  - a play/pause control under reduced motion.
- **No new dependency.** No player library, external host or new animation loop was added. The GSAP expansion, ScrollTrigger and Lenis code are unchanged.
- **Geometry.** Frame size and position, letterboxing, corner radius and the surrounding sections match the original Framer site at all nine reference widths.
- **Production media:** 62.66 MB in `public/media` after closure (+21.85 MB from 40.81 MB); see section 10.
- **Validation:** see section 8.

## 2. Masters and production files

| File | SHA-256 | Result |
| --- | --- | --- |
| Master `03-video-originals/asset-052.mp4` (50,130,642 B) | `f9539380…5588f01` | Matches the inventory; unchanged |
| Candidate `09-production-optimized/showreel/showreel-1080p60-h264-crf23.mp4` | `ca1bc12a…70791079` | Matches the D093 record |
| Candidate `09-production-optimized/showreel/showreel-720p60-h264-crf22.mp4` | `08f70b4c…9800e6` | Matches the D093 record |

`scripts/media/build-media.mjs` gains a `video` mode:
- It verifies the master and each approved candidate against their SHA-256 hashes.
- It copies the candidates **byte for byte**, with no re-encoding, to `public/media/video/showreel-1080p.mp4` (14,124,475 B) and `showreel-720p.mp4` (7,636,175 B).
- It records them in `src/components/media/video-manifest.json` and `public/media/provenance.json`.

An optional `key` lets one asset have several placements: `asset-052` for the video, `asset-052-poster` for the poster. The WebM and the CRF 20 and CRF 26 candidates stay archived only.

**Poster**
- Frame 0 of the master was extracted losslessly with the portable FFmpeg and archived append-only as `09-production-optimized/showreel/poster/asset-052-frame-0000.png` (`059add32…`).
- It is built as WebP at 640, 1280 and 1920 px (514, 1,742 and 4,078 B), at 1920 × 1080 (16:9).
- **Note:** frame 0 is a plain yellow field. The "LET'S CREATE SOMETHING SPECIAL TOGETHER" type slides in during the first half second.
  - So the poster matches the first played frame exactly, and a late start is invisible.
  - If you would prefer a poster with the type visible (for example frame 60, 1 s), that is a one-line plan change. It wasn't done because you approved a first-frame poster.
- **Colour:** the video has no colour tags, and browsers decode it slightly differently.
  - Chromium and Firefox show (243, 255, 137); this WebKit build shows (225, 235, 129).
  - The poster uses the standard BT.601 conversion (245, 255, 132), the closest standard match to Chromium and Firefox: within 2/0/5 levels.
  - The swap from poster to video is a step of at most 5 levels on one channel, on a flat field.

**Archive and inventory records**
- The poster frame and the Phosphor 2.1.1 `play-fill` and `pause-fill` icons (npm integrity matches the D089 record) were added append-only to the archive.
- The archive now holds 418 entries, all verified, 0 mismatches.
- In `asset-inventory-7d.json`, `asset-052` is now integrated, with every production file, its source candidate and its settings. See `summary.phase7d4b`.

## 3. Implementation

| File | Role |
| --- | --- |
| `src/components/home/home-showreel.tsx` | Server component: heading, frame, the video component and the server-rendered poster `<img srcset>` |
| `src/components/home/showreel-video.tsx` | Small client component: loading, rendition choice, playback, the reduced-motion control, failure handling |
| `src/components/media/video-sources.ts` | The single place that turns renditions into URLs. An optional build-time `MEDIA_ORIGIN` (bare https origin, unset by default) moves the files to another static host with no component change |
| `src/app/home-work.css` | Poster and video fill the frame with `object-fit: contain` on the transparent frame background (as in the source); styles for the control |
| `src/components/icons/phosphor.tsx` | `PhPlayFill`, `PhPauseFill` (exact Phosphor 2.1.1 paths, MIT) |

**Behaviour**

| Aspect | Implementation |
| --- | --- |
| Video element | `<video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1">` with no `src` in the HTML. `muted` and `defaultMuted` are also set in script before any `play()`. |
| Rendition | Chosen with `matchMedia("(min-width: 810px)")` when loading starts. Only that file's URL is ever set, so the other rendition is never requested. |
| Lazy loading | An IntersectionObserver with a 25% viewport margin sets `src` and `preload="auto"`. Visitors who never scroll near the reel download nothing. |
| Playback | Plays while the frame intersects the viewport and the document is visible. Pauses otherwise (off-screen or a hidden tab) and resumes from the same frame. |
| Autoplay refusal | Rejected `play()` promises are caught. A `NotAllowedError` (for example iOS Low Power Mode) shows the same play control as reduced motion. An `AbortError` from pausing or a source change is expected and ignored. |
| Loop | Native `loop`. This WebKit build (Playwright on Windows) fires `pause` at the loop point and stays stopped. A pause that the component did not request, while playback is still wanted, is resumed. Verified in all three engines. |
| Breakpoints and rotation | When the viewport crosses 810px upwards (rotation to landscape, window resize), the component waits 250 ms, then switches to 1080p and continues from the same time and play state. It never steps down to 720p: the larger file is already downloaded and still renders correctly. Small resizes within one band do nothing. |
| Poster | Server-rendered `<img srcset>` under the video. The video becomes visible (opacity 1) at `loadeddata`. Without JavaScript the poster stays. |
| Failure | Any media error (404, network abort, decode failure) removes `src`, keeps the poster and shows no control. There is no retry loop. |
| Cleanup | Observers and listeners are removed. On leaving the page, `pause()` is called and the source is detached so any download stops. |
| Animation | No animation loop. `expandShowreel` (GSAP ScrollTrigger at 1728px and wider) still scales the frame. Lenis is untouched. |

## 4. Parity with the original site

Geometry, measured against the audit evidence at all nine reference widths. The frame is the source's "Video Container"; the video fills it with `object-fit: contain`, as on the source.

| Width | Source frame | Local frame | Radius | Rendition | Visible picture |
| --- | --- | --- | --- | --- | --- |
| 1920 | 188 × 100 (initial state, then expands) | Same; expansion unchanged | 32px | 1080p | Contained, grows with the expansion |
| 1440 | 1400 × 500 | 1400 × 500 | 32px | 1080p | 889 × 500 |
| 1280 | 1240 × 500 | 1240 × 500 | 32px | 1080p | 889 × 500 |
| 1024 | 984 × 500 | 984 × 500 | 32px | 1080p | 889 × 500 |
| 768 | 736 × 270 | 736 × 270 | 0 | 720p | 480 × 270 |
| 430 | 398 × 270 | 398 × 270 | 0 | 720p | 398 × 224 |
| 390 | 358 × 270 | 358 × 270 | 0 | 720p | 358 × 201 |
| 375 | 343 × 270 | 343 × 270 | 0 | 720p | 343 × 193 |
| 320 | 288 × 270 | 288 × 270 | 0 | 720p | 288 × 162 |

Picture sizes are at the reference viewport heights.

- **Visual comparison:** `scratchpad/7d4b/sheet.png`, kept in the backup under `phase-7d4b-records`. It shows source and local crops side by side at nine widths: the same letterboxing, the page background showing around the picture, and the "Showreel" title behind the frame on mobile. The source crops show other moments of the reel; local crops are paused at 12 s.
- **Visual specs:** the existing homepage visual specs (`home-phase-4b`, `home-phase-4e`) pass unchanged at all nine widths with their original tolerances.
- **Intentional differences from the source, all approved under D094:** lazy loading instead of `preload="auto"` from page load; a poster; reduced-motion pause with a control; progressive files.

## 5. Reduced motion and accessibility

- **Under `prefers-reduced-motion: reduce`:**
  - no automatic playback and no download;
  - the poster shows, with a 44 × 44 px control at the bottom right of the frame;
  - the control's label switches between "Play showreel" and "Pause showreel".
- **Keyboard:** the control is a native `<button>`, reachable with Tab and operated with Enter or Space. Its visible focus is a 2px ink outline with a white halo, so it stays visible on any frame content.
- **Visitor choice:**
  - after an explicit pause, the video stays paused when the visitor scrolls away and back;
  - after an explicit play, it pauses off-screen and resumes on return;
  - switching the preference live is handled too.
- **Normal motion:** no visible control, as instructed.
- **Video semantics:** the video has no audio and is decorative inside the labelled "Showreel" section, so it carries `aria-hidden` and is not focusable.

**Phase 8 note on a pause control in normal motion (WCAG 2.2.2 Pause, Stop, Hide, Level A).** In normal motion the showreel starts on its own, lasts more than five seconds, loops and runs beside other content. Pausing off-screen, and the reduced-motion option, are not recognised ways of meeting 2.2.2. **In normal motion the showreel therefore needs a pause mechanism to conform.** The most robust fix is the existing control, shown to everyone (it could be quieter until hover or focus, but touch users need it visible). That is a visible change to the source design and needs your decision, so it is recorded for Phase 8 rather than implemented.

## 6. Network and bytes (measured)

**Method**
- A local measuring proxy in front of the isolated production build (`next start`) counted the bytes it actually sent for `/media/video/` responses, in all three engines, including WebKit (whose media requests Playwright cannot see).
- The proxy throttled only the video responses.
- Scenario: wait 5 s at the top of the page, scroll to the reel, watch 10 s, scroll away for 5 s, close.
- `next start` answers range requests with `206 Partial Content`.

| Browser | Width | Video link | At top of page | Time to first frame | Bytes after 10 s | Played | Total |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Chromium | 1440 | local | 0 | 0.12 s | 12.52 MB | 10.1 s | 12.52 MB |
| Chromium | 1440 | 10 Mbps | 0 | 0.21 s | 10.19 MB | 10.1 s | 14.12 MB (kept buffering while paused) |
| Chromium | 1440 | 1.6 Mbps | 0 | 0.37 s | 1.67 MB | 2.6 s (stalls) | 2.48 MB (cancelled on close) |
| Chromium | 390 | local / 10 Mbps | 0 | 0.13 / 0.18 s | 7.64 MB | 10.1 s | 7.64 MB |
| Chromium | 390 | 1.6 Mbps | 0 | 0.34 s | 1.66 MB | 6.5 s | 2.47 MB |
| Firefox | 1440 | local | 0 | 0.22 s | 14.12 MB | 10.1 s | 14.12 MB |
| Firefox | 1440 | 1.6 Mbps | 0 | 0.43 s | 1.67 MB | 2.8 s (stalls) | 2.49 MB |
| Firefox | 390 | local | 0 | 0.17 s | 7.64 MB | 10.1 s | 7.64 MB |
| Firefox | 390 | 1.6 Mbps | 0 | 0.43 s | 1.67 MB | 6.5 s | 2.49 MB |
| WebKit | 1440 | local | 0 | 0.58 s | 14.12 MB | 10.1 s | 14.12 MB |
| WebKit | 1440 | 1.6 Mbps | 0 | 10.7 s (buffers first) | 3.37 MB | 5.5 s | 4.21 MB |
| WebKit | 390 | local | 0 | 0.51 s | 7.64 MB | 10.1 s | 7.64 MB |
| WebKit | 390 | 1.6 Mbps | 0 | 5.7 s (buffers first) | 2.53 MB | — | 3.37 MB |

**Every engine**
- A visitor who stays near the top of the page downloads 0 bytes.
- A reduced-motion visitor who reaches the reel without pressing play downloads 0 bytes.
- Each visit makes exactly one range request, for one rendition.

**Findings**
- **Fast connections:** the browser fetches the whole selected file (14.12 MB or 7.64 MB) within seconds and may keep buffering while paused. That is still 36.0 MB and 42.5 MB less than the source's 50.13 MB, which every source visitor downloads.
- **Slow connections:** on a 1.6 Mbps link, playback stalls. 1080p needs about 3.6 Mb/s and 720p about 1.9 Mb/s. Because the poster is the first frame, the visitor sees a still picture rather than an empty box. Bytes are limited to what was fetched before leaving.
- **Possible later improvement (not implemented, not approved):** choose 720p at any width when the browser reports Save-Data or a slow connection. The Network Information API exists in Chromium only.

**Failed requests** (the proxy returned 404 or dropped the connection): in Chromium, Firefox and WebKit, the poster stays, `src` is removed and no control appears. Browsers retry dropped connections themselves (1–10 attempts) before reporting the error. No page errors were logged.

**Layout:** 0 layout shift from the showreel (Chromium Layout Instability API), and the frame box is identical before and during playback.

## 7. Hosting readiness (comparison only; nothing created, uploaded or changed)

The code stays hosting-independent: plain static files under `public/media`, with URLs from one module and an optional `MEDIA_ORIGIN`. A research pass in this session read the official documentation, all fetched on 2026-12-30. The individual figures were not re-checked one by one; confirm them again before choosing a host.

| | Cloudflare Pages (static export) | Cloudflare Workers + static assets (OpenNext adapter) | Cloudflare R2 (public bucket, custom domain) | Vercel |
| --- | --- | --- | --- | --- |
| Commercial use | Allowed | Allowed | Allowed | **Hobby: personal, non-commercial only** ([terms](https://vercel.com/legal/terms)). Pro allowed, $20/month ([pro plan](https://vercel.com/docs/plans/pro-plan)) |
| Free allowance | Static requests free and unlimited ([pricing](https://developers.cloudflare.com/pages/functions/pricing/)) | Static assets free; Worker script 100,000 requests/day ([limits](https://developers.cloudflare.com/workers/platform/limits/)) | 10 GB-month storage, 1M Class A and 10M Class B operations per month, **no egress charge** ([pricing](https://developers.cloudflare.com/r2/pricing/)) | Hobby 100 GB transfer, 1M CDN requests ([hobby](https://vercel.com/docs/plans/hobby)) |
| Largest file | **25 MiB** per file ([limits](https://developers.cloudflare.com/pages/platform/limits/)) | **25 MiB** per asset | Far above our needs | Not documented per file; CLI upload 100 MB Hobby / 1 GB Pro ([limits](https://vercel.com/docs/limits)) |
| Files and storage | 20,000 files (Free) | 20,000 files per version (Free) | Paid above 10 GB | — |
| Range requests (206) | **Not documented: must be tested** | **Not supported natively for static assets**: needs a Worker (counts against the request limit) ([billing and limitations](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)) | Supported through the Cloudflare cache ([range requests](https://developers.cloudflare.com/cache/reference/range-requests/)); MP4 is cached by default | Not found in official documentation |
| Custom apex domain | Requires the domain on Cloudflare DNS ([custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)) | Cloudflare zone | Domain in the same Cloudflare account ([public buckets](https://developers.cloudflare.com/r2/buckets/public-buckets/)); `r2.dev` is rate-limited and for development only | Supported |
| Next.js | Static export only | Cloudflare now recommends vinext (beta); OpenNext's latest release declares `next >= 16.5.2`, **above this project's 16.5.1** | n/a | Native |

**Do the files fit?** Both showreel files (14.1 MB, 7.6 MB) fit under the 25 MiB per-file limit of Pages and Workers. Future project videos larger than about 26.2 MB would not fit there and would need R2.

**Terms to note**
- Cloudflare's service-specific terms (14 December 2026) say that non-Enterprise customers serve video "and other large files" through specific Developer Platform services, which include Pages, Workers and R2.
- Whether free-tier use satisfies that wording is **ambiguous**. Serving MP4s from R2 or Pages assets appears to be the sanctioned route, but that is an interpretation.

**Recommendation (lowest cost, $0/month at portfolio traffic):**
1. Build the site as a Next.js **static export**. The site already avoids `next/image` and uses no runtime optimizer; confirm it has no server-only features before switching.
2. Host the site on **Cloudflare Pages** (Free).
3. Put the **videos in R2** behind a proxied subdomain (for example `media.katepearzel.com`), set through `MEDIA_ORIGIN`. This gives documented 206 support through the cache, no egress charges and room for the 28 project videos.
4. **Compliant fallback:** Vercel Pro at $20/month, if you prefer Vercel. Vercel Hobby is not eligible for a commercial portfolio.

**Prerequisites and risks**
- The apex domain must move to Cloudflare nameservers.
- The video wording in Cloudflare's terms is ambiguous.
- Range requests on Pages assets are unverified, which is why the videos go to R2.

All of this awaits your hosting decision. No account, resource, upload or DNS change was made.

## 8. Validation

| Check | Result |
| --- | --- |
| TypeScript, ESLint | Pass |
| Isolated production build (`scratchpad/6h/qa-build`) | Pass; 24 static routes. The root `.next` was not rebuilt. |
| New showreel spec `tests/e2e/phase-7d4b.spec.ts`, Chromium, Firefox, WebKit | **31 passed, 5 skipped** (engine-specific by design), 0 failed |
| Full development suite, 3 engines | 702 passed, 26 skipped, 13 failed. All failures accounted for (section 8.1); the affected specs then passed: 65 passed, 4 skipped |
| Production mode (isolated build) for the showreel, homepage, motion, responsive, media and provider specs, 3 engines | **340 passed, 20 skipped, 0 failed** |
| Full visual suite | **225 passed, 27 skipped** (unchanged from 7D.3; tolerances unchanged) |
| Homepage visual specs (`home-phase-4b`, `home-phase-4e`), nine widths | 18 passed, tolerances unchanged |
| Measuring proxy against the production build, 3 engines | Section 6 |
| Protected references | 1,799 match, 0 changed, 0 missing; none tracked by Git |
| Master archive | 418 entries, 0 mismatches; master and all five candidates unchanged |
| Dependencies | None added. No video player, HLS, Mux or Framer packages. No Framer or Mux requests at runtime. |

The new spec covers:
- **Loading:** no source and `NETWORK_EMPTY` before approach; the right rendition at 1440, 810, 809 and 390; only one file requested (Chromium, Firefox).
- **Playback:** muted, inline, loop; pause off-screen and resume without restarting; hidden-tab pause and resume; loop wrap without stopping; 16:9 at the recorded duration.
- **Reduced motion:** poster, Tab focus with a visible outline, Enter and Space, an explicit pause held across scrolling, an explicit play paused off-screen and resumed.
- **Failure:** a corrupt response keeps the poster with no control. WebKit is covered by the proxy check, because Playwright cannot route WebKit media.
- **Resizing:** upgrade from 720p to 1080p at 810px without restarting; no downgrade; phone rotation (390 × 844 to 844 × 390).
- **Navigation:** playback after navigating away and back.
- **Layout:** no layout shift; the video fills the frame with `contain` on a transparent background.
- **Dependencies:** no player, Framer or Mux packages or requests.

Physical-device validation stays deferred to the Phase 9 gate: iOS Safari autoplay and Low Power Mode, Android Chrome data saver, and real rotation.

### 8.1 Full suite

The full development run (741 tests, 52.6 min) had 13 failures:

- **12 were outdated checks** that this phase changes by design, updated narrowly:
  - `home-phase-4b`, `home-phase-4c` and `phase-6c-work` asserted there was no `<video>` on the homepage. That placeholder rule predates delivered video. The selector now excludes only `.showreel-video`, so any other video, including the 28 pending project videos, is still caught. `home-phase-4b` also now asserts exactly one showreel video.
  - `phase-7d3` asserted exactly 673 published files. It is now 678 (the two renditions and three poster widths). Its check that every file on disk is recorded in provenance, and every file is served complete, is unchanged and passed.
- **1 was unrelated:** `phase-7a2` in Firefox, where an Inter font download was cancelled (`NS_BINDING_ABORTED`) during a resize and navigation on `/work`. This is the pre-existing font race class from Phase 7D.3. It passed on re-run, and the shared test helper was not widened.

The five affected specs were then re-run in all three engines: 65 passed, 4 skipped, 0 failed. The browser-error fixture stayed active throughout. No Firefox media-abort or other new console or network errors appeared, so no helper exception was needed.

## 9. Backup

A supplemental verified snapshot is recorded in section 9.1:
- the showreel renditions, poster files and manifests;
- the new archive entries;
- the updated reports, inventory and code;
- the measurement records.

Earlier snapshots are re-verified, not modified.

### 9.1 Snapshot

`C:\Users\Pearzel\Documents\Portfolio Audit Backups\create-with-kate\2026-12-30-7d4b-supplement\` (same disk, new dated folder, read-only files):

- **Contents:** 66 files, 102.5 MB, all verified (0 mismatches):
  - the 25 archive files new since the earlier snapshots (the 22 Phase 7D.4A candidates and records, the poster frame and the two icons), plus `00-manifests`;
  - the showreel renditions, poster files and manifests;
  - the reports, inventory, decision log and code;
  - the measurement records (comparison sheet, byte logs, proxy and measurement scripts).
- **Coverage:** every archive file is now covered by at least one snapshot.
- **Restore test:** 43 files copied out to an empty folder, 0 mismatches.
- **Earlier snapshots:** `2026-12-29` (1,931 files), `2026-12-29-7d2-supplement` (202) and `2026-12-30-7d3-supplement` (37) were re-verified line by line: 0 mismatches.
- **Caveat:** this snapshot holds the report as it was before this paragraph was added.

## 10. Production media size (after closure)

| | Bytes |
| --- | --- |
| `public/media` before (Phase 7D.3) | 40,812,254 |
| Showreel video (1080p + 720p) | 21,760,650 |
| Showreel poster, frame 72 (3 widths: 16,054 + 29,282 + 40,578) | 85,914 |
| Provenance growth | 3,426 |
| **`public/media` now** | **62,662,244 (62.66 MB, 679 files)** |
| All derivatives including `src/app/icon.png` | 62,410,017 (679 provenance files) |

**File counts reconciled:**
- **679 provenance files** = 678 under `public/media` + `src/app/icon.png`. The favicon is a Next.js metadata file outside `public/media`.
- **679 files in `public/media` on disk** = those 678 + `provenance.json`.
- **678 in the media test** (`phase-7d3`): it counts the recorded files under `public/media`. It deliberately excludes `provenance.json` (the record itself, not a derivative) and `src/app/icon.png` (outside `public/media`, covered by the favicon test).

There are no licence files under `public/media`. The audio file (hover sound) and the PDF (CV) are counted as media. All 678 are non-image or image media, and the test checks each one is served complete.

A visitor downloads only one rendition, and only when reaching the reel: 14.12 MB on desktop and tablet, 7.64 MB on phones or when reduced data is requested, 0 otherwise. The source sent 50.13 MB to every visitor. The 28 project videos (estimated 134–199 MB before optimization, Phase 7D.4A) remain outside this total.

## 11. Owner decisions (resolved under D095)

1. **Poster:** a representative frame with the complete text (section 12.1).
2. **Universal pause control:** a required Phase 8 accessibility task (section 12.4).
3. **Hosting:** Cloudflare Pages + R2 preferred, subject to verification; Vercel Pro as fallback (section 12.5).
4. **Reduced data:** 720p when the browser explicitly reports the preference (section 12.2).
5. **The 28 project videos:** Phase 7D.4C (Mux recovery) is authorized and waits for its detailed instruction (section 12.8).

## 12. Closure corrections (D095)

### 12.1 Representative poster

- **Frame chosen:** a frame-difference scan of frames 44–86 of the master shows the text entrance settling at frame 62. From frame 62 to frame 84 the picture is still (mean absolute difference ≤ 0.01), then it cuts to the next scene at frame 85. **Frame 72 (1.200 s)**, the middle of that still span, was extracted losslessly with the same conversion as before (BT.601 limited-to-full RGB). A second extraction was byte-identical.
- **Archive:** the frame is archived append-only as `09-production-optimized/showreel/poster/asset-052-frame-0072.png` (296,720 B, `cd607efd…14aba`). The frame-0 source stays archived.
- **Production files:** `showreel-poster-frame72-{640,1280,1920}.webp` (WebP q90; 16,054 / 29,282 / 40,578 B), 1920 × 1080, 16:9.
  - The new file names keep cached copies of the old poster from being served.
  - The three superseded frame-0 WebPs were removed from `public/media`; nothing references them.
- **Quality:** against the archived frame, PSNR is 50.0 dB. At 3× nearest-neighbour zoom the letter edges are indistinguishable. The typography, composition and colours are unchanged from the master frame.
- **Poster-to-video transition:** **there is a visible discontinuity, by design of the original timeline.**
  - Playback starts at 0 s, where the frame is plain yellow and the text has not yet entered.
  - So when the video replaces the poster, the full text disappears and slides back in over about one second (settled by 1.03 s), holds until 1.4 s and cuts to the next scene.
  - The colour step is the same as before: at most 5 levels on one channel.
  - The video timeline was not changed, as instructed.
  - A transition strip (poster, then 0, 0.5, 1.03 and 1.2 s) was captured in Chromium for review.

### 12.2 Reduced-data playback

- **Selection:** the component picks the 720p rendition at every width when the browser explicitly reports a reduced-data preference. That means either `matchMedia("(prefers-reduced-data: reduce)")` matches, or `navigator.connection.saveData === true` (the Save-Data client preference, Chromium).
- **What is not used:** network speed, connection type and device class.
- **Browsers without either signal** (currently Firefox and Safari, and Chromium with Save-Data off) keep the width-based choice.
- **No downgrade:** the preference is read when loading starts and when the viewport crosses 810px upwards. With reduced data, the upgrade to 1080p does not happen. A 1080p file already loaded is never replaced.
- **Reduced motion still wins:** reduced-motion visitors download nothing until they press play. With Save-Data they then get 720p.
- **No third rendition.** A lower-bandwidth rendition (for links below about 2 Mb/s, where 720p stalls, section 6) is recorded as a **Phase 8 performance evaluation item**.

### 12.3 Unsupported browsers and the loop workaround

- **Unsupported browsers:** a browser without MP4 support (`canPlayType("video/mp4")` empty) or without IntersectionObserver keeps the poster, loads no video and shows no control (`data-showreel-state="unsupported"`).
  - The MP4 case is tested in all three engines.
  - The IntersectionObserver case is guarded in code but not simulated: removing IntersectionObserver also breaks Next.js and the site's motion code, so it is not a meaningful scenario.
- **Loop workaround narrowed:** closure testing found that the D094 WebKit workaround resumed after *any* pause the component had not requested. That included a pause chosen from the browser's video context menu or by the system.
  - It now resumes only a pause at the clip's loop point (within 0.1 s of the start or end, or `ended`). Other external pauses are left alone.
  - The WebKit loop probe still wraps and keeps playing ("pause@0.00, seeking, playing").

### 12.4 Universal playback control: required Phase 8 task

This is recorded under D095 as **required, not optional**. The control must:
- address WCAG 2.2.2 (Pause, Stop, Hide);
- work with mouse, touch and keyboard;
- have an accessible name and a visible focus state;
- preserve explicit pauses;
- stay discoverable;
- cause no layout shift;
- leave the GSAP expansion untouched;
- match the design system.

The existing reduced-motion control (section 5) is the natural basis. Phase 8 also audits every other automatically moving or looping element: the Hero colour field, marquee or loop motion, Playground, and the project videos once integrated. It was not implemented in this batch.

### 12.5 Hosting direction and static-export assessment

The direction is **Cloudflare Pages + Cloudflare R2**, subject to verification; Vercel Pro is the fallback. Media configuration stays hosting-independent (`MEDIA_ORIGIN`). No deployment configuration was changed permanently. Next.js was not upgraded, OpenNext was not installed, and no resource, billing, upload or DNS change was made.

**Static-export trial.** In the scratch copy, `next.config.ts` was temporarily given `output: "export"`, then restored and rebuilt normally afterwards:

| Check | Result |
| --- | --- |
| Build | **Pass.** All 24 routes are prerendered as static content: 20 public routes, `/_not-found`, `/icon.png`, `/dev/components`, `/` |
| Unsupported features (Next 16 docs `guides/static-exports.md`) | None used: no dynamic routes, route handlers, cookies, rewrites, redirects, headers, proxy, ISR, `next/image` default loader, draft mode, server actions or intercepting routes |
| Output | 816 files, 66.8 MB. Largest file 14,124,475 B (`showreel-1080p.mp4`), under the 25 MiB per-file limit. Far below the 20,000-file limit. |
| Metadata | Titles, Open Graph and Twitter tags (absolute `https://katepearzel.com/media/social/*.jpg`) and the favicon are generated into static HTML |
| Pages-like static server (clean URLs, `404.html` with 404, byte ranges) | Route matrix, media, showreel and homepage specs: **37 passed, 0 failed** (Chromium). `/missing` returns 404. |
| **Finding** | `/dev/components` returns 404 under `next start`. In an export it becomes a static file containing the 404 page, served **with status 200**. Before deployment, exclude the development route from export builds (or delete `out/dev/` in the deploy step). |

**Still to verify before final hosting approval.** Each needs live resources, or confirmation against official documentation at decision time:
- **Commercial use, free-tier allowances, build and deployment limits:** Pages Free and R2 Free tiers, documented on 2026-12-30 (section 7).
- **Video-serving terms:** Cloudflare's service-specific terms are ambiguous (section 7). Owner or legal reading needed.
- **Range requests and seeking:** R2 through a proxied custom domain is documented to return 206 from the cache. Pages static assets are undocumented. Test `curl -H "Range: bytes=0-1"` and in-browser seeking on a preview deployment once resources are approved.
- **Caching and content types:** confirm `video/mp4`, `image/webp` and `font/woff2` content types and cache headers on Pages and R2. MP4 is in Cloudflare's default cached extensions.
- **R2 request and storage charges:** 10 GB storage and 10M Class B reads per month are free; the showreel is about 22 MB. Estimate overage only if traffic exceeds roughly 10M video range requests a month.
- **Custom domain:** the apex domain requires moving nameservers to Cloudflare. R2 needs the domain in the same account.
- **Static-export follow-ups:** the `/dev/components` exclusion above; the `trailingSlash` and clean-URL behaviour on Pages; and a full-suite run against a preview deployment.

### 12.6 Validation (closure)

| Check | Result |
| --- | --- |
| TypeScript, ESLint (whole repository) | Pass |
| Isolated production build | Pass (normal config, after the export trial) |
| Showreel spec, Chromium, Firefox, WebKit, development | **46 passed, 5 skipped** (engine-specific), 0 failed. Adds: frame-72 poster; Save-Data and `prefers-reduced-data` at 1440px with no upgrade on resize; reduced motion with Save-Data (no download until play, then 720p); MP4-unsupported fallback. The earlier checks (failure fallback, rendition selection, reduced motion, keyboard, off-screen pause, visibility, loop, requests, resize, rotation, navigation, layout) still run. |
| Production mode (isolated build): showreel, homepage, motion, responsive, media, provider and helper-guard specs, 3 engines | 374 passed, 22 skipped, 0 failed (section 12.9) |
| Homepage visual comparisons | 27 passed (section 12.9) |
| Static export (Pages-like server) | 37 passed (section 12.5) |
| Protected references, master archive | 1,799 match; 419 entries, 0 mismatches |

**Required validation item:** the full development suite was last run at the D094 review (702 passed; 13 failures, all explained and fixed, then re-run per spec). A **complete full-suite re-run (all specs, three engines, development and production) is a required Phase 7D.7 and Phase 9 validation item** under D095. This closure batch ran the targeted specs above.

### 12.7 Backup

The closure snapshot is described at the end of section 12.9.

### 12.8 Phase 7D.4C (Mux recovery): authorization recorded, not started

D095 records the owner's authorization to recover all 28 portfolio videos from their publicly accessible Mux streams without bypassing access restrictions, and to validate the Mux-derived masters. Bulk production encoding and integration are not authorized.

The closure instruction refers to "previously supplied Authorized Mux Video Recovery instructions". That text is not in this session's record, so Phase 7D.4C has **not** started: no Mux request, segment download or stream assembly has been made. The AGENTS.md stream restriction will be updated when the detailed instruction is provided.

### 12.9 Final results

| Check | Result |
| --- | --- |
| TypeScript, ESLint (whole repository) | Pass |
| Isolated production build (normal config) | Pass, 24 static routes |
| Showreel spec, development, 3 engines (after the loop-workaround narrowing) | Pass (with the helper-guard spec: 64 passed, 7 skipped, 1 pre-existing guard failure, see below) |
| **Production mode** (isolated build): showreel, homepage 4a–4e, 6a motion, 6b/6c/6d home, 6h, 7a, 7b, 7d3, provider contract, helper guards; 3 engines | **374 passed, 22 skipped, 0 failed** |
| Homepage visual comparisons (`home-phase-4a`, `4b`, `4e`), nine widths | **27 passed**, tolerances unchanged |
| Static export on a Pages-like server | 37 passed (section 12.5) |
| Protected references | 1,799 match, 0 changed, 0 missing; none tracked by Git |
| Master archive | 419 entries, 0 mismatches. The master, all five candidates and both poster frames are unchanged. |

**Test-helper change (D095).** The first closure production run had one failure, in Firefox `phase-7b` (toolbar and landscape resizing): `showreel-1080p.mp4 NS_BINDING_ABORTED`. A resize or navigation had superseded a showreel download, which is how Firefox reports a cancelled media request. Chromium's equivalent (`net::ERR_ABORTED`) was already tolerated for all resources. `tests/helpers/browser.ts` now sets aside **only** Firefox `NS_BINDING_ABORTED` failures of same-origin `/media/video/*.mp4` media requests. After the test it fetches each one again and requires HTTP 200, `video/mp4` and the full `content-length`. All other failures are reported as before.

**Pre-existing intermittent guard failure (not caused by this phase).** In development mode only, Firefox `test-helper-guards` "the exact warning is reported when no navigation interrupted the image" (an expected-fail test) sometimes passes unexpectedly. It failed 2 of 3 times with this phase's helper, and also with the committed (HEAD) helper restored temporarily. It passed in the production run.
- **Probable cause:** a development-mode same-document navigation (which Playwright reports as `framenavigated`) makes the helper treat the image as interrupted.
- **Why not fixed now:** narrowing navigation detection to full page loads would remove the legitimate tolerance for client-side route changes, so it was left unchanged.
- **Next step:** investigate in the Phase 7D.7 full-suite re-run.

**Backup.** See the closure snapshot below.

**Closure snapshot:** `C:\Users\Pearzel\Documents\Portfolio Audit Backups\create-with-kate\2026-12-30-7d4b-closure\`
- **Contents:** 46 files, 24.6 MB, all verified (0 mismatches):
  - the new frame-72 archive entry and `00-manifests`;
  - the frame-72 poster files, the video files and the manifests;
  - the reports, inventory, decision log, code, test helper and specs;
  - the closure records: transition strip, poster zoom, frame scan, static-export log and server, production log.
- **Coverage:** every archive file is covered by a snapshot.
- **Restore test:** 40 files, 0 mismatches.
- **Earlier snapshots re-verified line by line, all with 0 mismatches:** `2026-12-29` (1,931 files), `2026-12-29-7d2-supplement` (202), `2026-12-30-7d3-supplement` (37), `2026-12-30-7d4b-supplement` (66).
- **Caveat:** the snapshot holds this report as it was before this paragraph was added.
