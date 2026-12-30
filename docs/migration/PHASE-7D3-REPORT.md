# Phase 7D.3 — Image and artwork optimization and integration

Status: completed on 2026-12-29 under **D091**; **approved and closed under D092 on 2026-12-30** (section 8) and committed as "feat: integrate original portfolio imagery and media assets" on `migration/framer-to-nextjs`.

Base: Phase 7D.2 closure `72fdcb7` on `migration/framer-to-nextjs`. Preview: http://127.0.0.1:3000/.

**Not done, as instructed:**
- no Mux stream reconstruction, video download or encoding; the 28 project videos and the showreel stay in their provisional slots;
- no paid service, hosting change, deployment or change to `main`;
- the master files were not modified;
- no commit or push before the D092 authorization.

## 1. Summary

232 original assets were integrated at review (236 at closure, section 8). They render from local, optimized files: 653 in `public/media/` plus `src/app/icon.png` at review, which the review text called "654 files in `public/media`". At closure there are 673 plus the icon, 40.56 MB. Each file is generated from its untouched master in the archive by `scripts/media/build-media.mjs`, which checks every master's SHA-256 against the inventory first. No page loads anything from Framer or Mux, and every route is still static.

Images use plain responsive `<img srcset sizes>` built from pre-generated widths, not a runtime image optimizer. The site therefore needs no image-optimization quota and stays independent of the hosting provider. Images load lazily and decode asynchronously; only the Contact preview (and, at closure, the Hero gradient) loads eagerly. At review, nine images from earlier phases still went through `next/image`; the closure moved them too (section 8).

## 2. Integration by group (the established order)

| # | Group | Assets | Placement | Checked against the source |
| --- | --- | --- | --- | --- |
| 1 | Favicon and sharing images | 1 + 9 | `src/app/icon.png`; Open Graph and Twitter images per route (`metadataBase` https://katepearzel.com) | Tags in HTML; mapping as on the source |
| 2 | Playground artwork | 20 | The 20 tiles on /playground | 1920 and 390 screenshots match |
| 3 | Homepage artwork | 9 + 6 + 9 + 6 + 2 + 4 | Services art, Recent works ticker, Contact ticker portraits, footer icons, grain and noise textures, Recent works posters and marks | 1920 and 390 slot pairs match |
| 4 | Listings | 5 posters + 10 marks + 6 case-study artworks + 4 Resume work images | /work posters and marks, /case-study marks, primary and side artwork, Resume work cards | 1920 pairs match |
| 5 | Project details | 92 + 1 tool icon + Contact preview | Detail covers, wide and square gallery images, the Pruvia tool icon, the Contact page preview | 1920 and 390 match |
| 6 | Portraits | 6 avatars + 1 mark + 4 photos + 5 employer marks | Testimonial avatars and Cairo mark, Work history note photos, Resume employer marks | Same masters and slots as the source |
| 7 | Technology logos | 10 tiles + 10 hover logos + 9 Resume stack icons | Homepage Technology stack (with hover swap), Resume stack | 1920 pairs match; hover behaviour probed |
| — | Résumé PDF | 1 | Resume "Download my cv" | Same link attributes as the source |
| — | Hover sound | 1 | Homepage "See all works" link | Behaviour probed on the source |

### Behaviour matched to the source

- **Technology stack hover.** On the source, hovering a tile turns it blue and *instantly* swaps the dark logo for a light one (sampled per frame: no crossfade). Implemented with both images in place and a CSS switch under the existing fine-pointer, ≥810px hover rule, so keyboard focus also swaps and touch never leaves a sticky state.
- **Recovered during this phase.** Probing all ten tiles showed three hover logos that the 7D.1 crawl missed: Next.js, Figma and Shopify. They were downloaded once each without resize parameters, validated, and added to the master archive as `asset-7d-10` to `asset-7d-12`. The archive was updated append-only: two read-only manifest files were briefly unlocked, the existing contents were checked byte for byte, and both were locked again. All listed hashes re-verified, with no mismatches. These three files are not in the D088/D089 backups.
- **Hover sound.** "See all works" plays the original 47 ms click at volume .5, only for a mouse at 1728px and wider, on every hover, never on keyboard focus and never by autoplay. The `<audio>` uses `preload="none"`, as on the source.
- **CV download.** The source link has `download` and `target="_blank"`; the local link matches, serves the unmodified PDF, and turns blue with the extending underline on hover, like "Visit my portfolio".
- **Detail tool icon.** The source shows a 36px icon centred on a white 48px tile with radius 8. The local placeholder was a bare 48px slot, so it was corrected.
- **Case-study primary artwork.** The source mockup is a transparent PNG without a backing surface. The provisional surface colour behind it was removed.

### Deliberately not placed

| Asset | Reason |
| --- | --- |
| asset-7d-09 spinner | Framer's CMS pagination spinner. The source keeps it at opacity 0 because all 11 projects load at once, and the local listing has no loading state. Archived only. |
| asset-002 | Palette-quantized copy of asset-053 that the source serves on the 11 Work detail pages. Those pages inherit the asset-053 sharing image from the root layout (visually identical). |
| asset-025 | At review: still served through `next/image` from `public/images/home/` (Phase 4C/7A.1). Moved to static derivatives at closure (section 8). |
| 15 Mux thumbnails (asset-080 to 083, 103, 111, 112, 121, 130, 138, 146, 155, 164, 172, 180) and 13 `poster-*` records | Video posters derived by Mux. They belong to the video integration gate. |
| 43 font files, General Sans | Separate font item: OFL families keep D042; General Sans needs the official ITF package. |
| ArrowRight | Kept unrendered under D090. |

## 3. Optimization settings

`scripts/media/media-plan.json` holds one entry per placed asset. The widest derivative is about twice the largest width the asset renders at on the source (three times for elements of 100px or less), capped at the master's width and at 2560px. Smaller `srcset` candidates come from the ladder 320, 640, 960, 1280 and 1920; the 320px rung is dropped for detail images, which render at about 290px or more even on a 390px phone.

| Group | Assets | Files | Size | Settings |
| --- | --- | --- | --- | --- |
| projects (posters, marks, detail media) | 117 | 465 | 28.48 MB | WebP q82; marks lossless |
| home (Services art, ticker) | 9 | 34 | 0.83 MB | WebP q82 |
| playground | 20 | 40 | 1.01 MB | WebP q82 |
| case-study | 6 | 21 | 0.53 MB | WebP q82 |
| contact (portraits, preview) | 10 | 16 | 0.48 MB | WebP q80 to q82 |
| people (avatars, mark, photos) | 11 | 15 | 0.15 MB | WebP q88 avatars, lossless mark, q82 photos |
| resume | 9 | 13 | 0.16 MB | WebP q82; employer marks lossless |
| tools | 30 | 30 | 0.05 MB | WebP lossless; one SVG |
| social | 9 | 9 | 1.64 MB | JPEG q90 4:4:4 at master size (about 40 dB PSNR) |
| textures | 2 | 2 | 0.09 MB | WebP lossless |
| footer | 6 | 6 | <0.01 MB | Original SVG |
| audio, documents, favicon | 3 | 3 | 0.14 MB | Unmodified copies |
| **Total** | **232** | **654** (653 in `public/media` + the favicon) | **33.57 MB** | |

At closure: 236 assets, 674 files, 40.56 MB (section 8).

The largest single file is 585 KB (a 2560px detail image, served only to wide high-density screens). `public/media/provenance.json` records each file's master, master hash, source URL, settings and placement.

## 4. Inventory and records

- `docs/migration/asset-inventory-7d.json`: 407 records (3 added). 232 records are marked "integrated (Phase 7D.3)", with `productionPaths`, `productionSettings` and `productionPlacement`. 2 are "archived, not placed", with reasons. The video and font records are unchanged apart from the D091 rights fields.
- D091 rights: 316 records cleared for publication; 40 OFL-governed; General Sans needs its official package; 47 reference-only (see the summary fields `byRightsClearance` and `byPublicationPermission`).
- Master archive: 392 files, all hashes verified, plus the 7D.3 amendment entry in `master-manifest.json`.

## 5. Code changes

- New: `scripts/media/build-media.mjs`, `scripts/media/media-plan.json`, `src/components/media/source-image.tsx` (with `media-manifest.json`), `src/app/social-images.ts`, `src/app/playground/playground-artwork.ts`, `src/components/home/see-all-works-link.tsx`, `src/app/icon.png`, `public/media/`.
- The generated grain and noise (canvas and data URI) were replaced by the original texture files; `hero-field.ts`, `home-motion.tsx` and `lower-home-motion.ts` lost the generator code. The visibility observers are unchanged.
- Placeholder attributes (`data-media-state="provisional"`) and development-only "pending" labels were removed wherever an image now renders. They remain only on the video slots.
- Duplicate `data-source-asset` attributes on wrappers were removed where the image carries it.
- Tests: new `tests/e2e/phase-7d3.spec.ts`, covering every image and srcset width resolving locally and decoding in the browser, the sharing tags, the technology hover for mouse, keyboard and touch, the hover-sound conditions, the CV download and the detail tool tile. Assertions in phase-5d, phase-6b, phase-6f and phase-7a1 that expected placeholders were updated. The phase-5f route matrix now knows the CV file as a valid internal destination.
- Test helper: Firefox logs "Image corrupt or truncated" when a navigation interrupts a local image download (the companion of the already-tolerated `NS_BINDING_ABORTED` request). `tests/helpers/browser.ts` ignored that message for `/media/` files (narrowed at closure, section 8.3). The file in question (`poster-004-2060.webp`) and all 635 WebP derivatives have intact RIFF headers and decode, and the new decode check covers every file.
- Found during validation and fixed: at 320px the testimonial company mark, now an image, could not shrink to its `min(65px, 16vw)` flex basis as the empty placeholder had. That narrowed the name column by about 14px and pushed the CTA and footer 8px down. `min-width: 0` restores the approved geometry.

## 6. Validation

| Check | Result |
| --- | --- |
| TypeScript, ESLint (src, tests, scripts) | Pass |
| Isolated production build (scratch copy, no root build) | Pass; all 24 routes static. Rebuilt after the last fixes. |
| External runtime dependencies in the build output | None: no Framer or Mux URL; only outbound links and the `katepearzel.com` metadata base |
| Dev e2e, full suite, Chromium, Firefox and WebKit | 659 passed, 19 skipped, 3 failed. Re-run after the fixes: 119 passed, 4 skipped (5C details, 7D.2, 7D.3, 6E.1 listings). The 3 failures were a dev hot-reload during a test (Chromium), the Firefox interrupted-image message above, and one Firefox Resume hover that passed on re-run. |
| Production e2e (11 specs, three engines) | 221 passed, 22 skipped, 27 failed. All 27 were the route-matrix CV destination, now allowed; re-run 33/33. After the final rebuild: 7D.3, 6E.1, 5F, 4C and 5D re-run, 80 passed, 7 skipped. |
| Visual (Chromium, immutable references) | 224 passed, 27 skipped, 1 failed (the 320px testimonial reflow above). After the fix, the 4E and 4C visual specs pass, 18/18. Tolerances unchanged. |
| Source comparisons | Side-by-side captures against the live site for each group at 1920 and 390 (section 2) |
| Protected references | 1,799 files match the D088 hashes (references 357, screenshots 620, evidence 822); none tracked |
| Master archive | 392 files verified against SHA256SUMS; 0 mismatches; masters unmodified |
| Media output | 654 files; none orphaned or missing against `provenance.json` |
| Package files | Unchanged |

## 7. Known differences and notes for review

1. Videos: every project preview, detail video and the showreel are still provisional (mandatory video gate). On /case-study the rotated secondary card is one of these previews, so it stays empty.
2. On the homepage, the Recent works poster still shows the development-only "Original project media pending" label from the video box above it. It is accurate (the video is missing) and never ships to production.
3. ~~The local footer icons render slightly darker than the source at 390px.~~ Corrected at closure: an implementation difference, not browser rendering (section 8.1).
4. The 11 Work detail pages use the asset-053 sharing image (the source uses its quantized copy asset-002). The pages also emit no `og:title`, and the alex-carter title shows an encoding error; both predate this phase and are noted for Phase 8.
5. ~~The three hover logos are not in the D088/D089 backups.~~ Covered by the D092 supplemental backup (section 8.6).
6. Repository size: approved under D092 after the checks in section 8.7.

## 8. Closure (D092, 2026-12-30)

### 8.1 Darker mobile footer icons: corrected

Probed on the source at 1920, 1440, 1000, 810 and 390px:
- each footer icon (Instagram, Behance, Dribbble, LinkedIn, X, Threads) sits in a wrapper at `opacity: .7`, at every width;
- hover does not change it;
- the review's explanation (the source bottom blur over the icons) was wrong: the pixel match below shows the wrapper opacity alone accounts for the difference.

The local icons were drawn at opacity 1, so they looked darker (the SVG strokes are dark grey on white). `.footer-icon-image` now has `opacity: .7`, the source value, at every width. The SVG masters, footer geometry and desktop layout are unchanged.

Pixel comparison of the icon row after the fix:

| Width | Local darkest | Source darkest | Local mean | Source mean |
| --- | --- | --- | --- | --- |
| 390 | 72 | 73 | 203.1 | 203.3 |
| 1920 | 72 | 73 | 203.1 | 203.4 |

### 8.2 Remaining runtime-optimized images moved to static derivatives

The final repository check found nine images from earlier phases still rendered by `next/image`, i.e. Next's runtime optimizer at `/_next/image`. That optimizer is hosting-specific and conflicts with "no hosting-specific image optimization service".

| Asset | Placement | Derivatives |
| --- | --- | --- |
| asset-003 | Hero gradient, 100vw, eager | `home/hero-gradient` 640–3840 (6) |
| assets 006, 054, 057, 055, 056 | Five Hero thumbnails, 140px (≥1728px) | Reuse the existing poster derivatives (same masters, byte-identical to the old `hero-project-0x.png`) |
| asset-025 | Testimonials transition and Contact graphic, 100vw | `home/testimonials-transition` 640–3840 (6) |
| asset-033 | Get in Touch CTA gradient on the homepage and the 16 project routes, 100vw | `home/contact-gradient` 640–2440 (5) |
| asset-034 | Booking portrait (64px link, 96px card, 155px Resume) | `people/kate-booking-portrait` 128, 192, 310 |

How the conversion was done:
- **asset-033 source.** Its production source since Phase 6H is the smooth-alpha AVIF that Framer delivers, not the archived palette PNG (whose quantized alpha shows a patch; D078). The AVIF, byte-identical to the former `public/images/home/contact-gradient.avif`, was added append-only to the archive as `02-framer-derivatives/delivered-images/asset-033-delivered.avif`. Existing manifest content was verified unchanged, and 393 entries re-verified with 0 mismatches. `build-media.mjs` gained a per-entry `source` override (archive path plus SHA-256), recorded in the provenance (`master`, `inventoryMaster`, `sourceNote`).
- **Booking link.** `BookingLink` moved to `src/components/ui/booking-link.tsx`, so client components that import `TextLink` do not bundle the media manifest. The client `BookingContactLink` receives plain `src`/`srcSet` attributes.
- **Retired files.** `public/images/` was retired (nine images and two provenance JSONs). Every image there is byte-identical to an archived file and stays in Git history. `src/types/assets.ts` now expects `/media/` paths.
- **Build check.** The production build contains no `/_next/image` URL, and the media manifest is not in any client chunk.

### 8.3 Firefox console exclusion: narrowed and verified

The review version ignored "Image corrupt or truncated" for any `/media/` file. The shared fixture (`tests/helpers/browser.ts`) now applies all of these conditions together:

- **Exact signature:** `[JavaScript Error: "Image corrupt or truncated." {file: "<url>" line: 0}]`, as a whole-line match. A warning-level line, another line number, another message (for example "Image decode failed") or any extra text is not matched.
- **Engine:** Firefox only. In Chromium and WebKit the line is always reported.
- **URL:** same origin as the test server; path `/media/…` ending in `.webp`, `.jpg`, `.png` or `.svg`; no query string. Framer, Mux, other origins, `/images/…`, the PDF and the WAV are never matched.
- **Timing:** the image was requested before a later main-frame navigation in the same test. Without a subsequent navigation the line is an error.
- **Re-verification:** after the test body, every set-aside URL is fetched again with `cache: "no-store"` in the same engine and checked:
  - HTTP 200 and an `image/*` content type;
  - container integrity: the WebP RIFF length equals the byte count, JPEG FFD8…FFD9, PNG IEND, an SVG root element;
  - a successful `decode()` with non-zero width.

  Any failure is reported as `console: interrupted image failed verification (<reason>): <url>`, and verified URLs are listed in the test's `browser-errors` attachment.

**Reason.** When a navigation cancels an image download, Firefox logs the cancelled request as `NS_BINDING_ABORTED` (already tolerated for images) and sometimes also this console line for the half-received bytes. The file itself is intact; the warning describes the cancelled transfer. Everything else is still reported:
- missing images (HTTP ≥ 400 handler);
- failed requests other than browser cancellations;
- corrupt or undecodable media (re-verification and the decode checks below);
- every other console error and page error.

**Proof that genuine failures are still detected** (`tests/e2e/test-helper-guards.spec.ts`, all three engines; `test.fail` cases must fail for the stated reason):
- the matcher accepts only the exact signature, and rejects 9 variants;
- re-verification rejects a truncated WebP ("incomplete WebP"), a truncated JPEG ("incomplete JPEG") and an HTML body ("content type text/html");
- a missing `/media/` image fails the test (HTTP 404);
- the exact warning without a later navigation fails the test;
- the exact warning after a navigation, for a corrupt file, fails the test with "interrupted image failed verification (incomplete WebP)";
- an unrelated `console.error` still fails the test;
- the allowed case (an intact file after a navigation) passes, and is listed as verified.

Firefox does not log the warning for route-fulfilled truncated bodies. The tests therefore emit the exact line themselves, so the fixture logic is exercised deterministically.

**Every production image is accessible and decodable.** Two checks cover this:
- A new test in `phase-7d3.spec.ts` fetches all 673 files in `public/media` (asserting the list equals the files on disk) in Chromium, Firefox and WebKit. It checks each image with the same verifier, and the PDF and WAV by status and byte length.
- The route test decodes every `src`/`srcset` candidate on all 20 routes. It also fails on any `/_next/image`, Framer or Mux request, or any `<img>` outside `/media/`.

### 8.4 Test breakdown

**Initial failures at closure, root causes and corrections.**

| Run | Failure | Root cause | Correction |
| --- | --- | --- | --- |
| Dev full suite, 3 engines (705 tests) | Firefox: phase-7d2 "Resume icons…" hover (also seen once at review) | **Test pollution.** phase-7c1 "Playground keeps browser zoom" presses Ctrl and scrolls the wheel; Firefox zooms 127.0.0.1 to 90% and keeps that site zoom for later pages in the same browser. At 90% zoom, Playwright's pointer landed one stack row below the target (the trace shows the WordPress row turning blue, and 1000px screencast frames from a 900px viewport: 900 / 0.9). Reproduced deterministically by running the two tests in order on one worker. | phase-7c1 now reverses the zoom with the opposite Ctrl+wheel step and asserts `innerWidth` is back to 1440. (Ctrl+0 does not reach the browser.) phase-7d2 is unchanged from its committed version. Two intermediate test changes based on wrong hypotheses were reverted. |
| Production full suite, 3 engines | The same Firefox hover | As above | As above |
| Production full suite | Firefox: guard "set aside only for a sound production file" | The guard spec hard-coded port 3000, so on the production port the emitted URL was cross-origin and the fixture (correctly) reported it | Page-driven guard checks use the server-under-test origin; the pure matcher checks keep a fixed origin |
| Production Firefox rerun | phase-7a tablet header: `inter-500-normal.woff2 NS_BINDING_ABORTED` + "downloadable font: download failed" | The test resizes the still-open page (starting a width-specific font) and immediately navigates, aborting the download | The test forces layout and awaits `document.fonts.ready` after each resize. The helper's exclusions were **not** widened. |

Implementation corrections at closure: the footer icon opacity (8.1) and the `next/image` conversion (8.2). No runtime defect was found by these failures.

**Tests updated because placeholders or paths were replaced** (each still asserts real rendering):
- phase-6h: transition, contact gradient and the smooth-alpha check now expect `/media/home/…-<w>.webp`. The alpha test still draws the loaded image and measures the largest step.
- phase-7a1: CTA gradient and Contact transition paths on all 16 routes and the Contact page.
- home-phase-4d: the booking portrait path.
- phase-7d3:
  - counts every published file against the disk listing (673);
  - decodes every image in all three engines;
  - fails on any `/_next/image`, Framer or Mux request, or any `<img>` outside `/media/`.
- From the review: phase-5d, phase-6b, phase-6f, phase-7a1 and phase-5f (listed in section 5).

**Final results.**

| Suite | Result |
| --- | --- |
| TypeScript, ESLint (src, tests, scripts) | Pass |
| Isolated production build (scratch copy) | Pass; 24 static routes; no `/_next/image`, Framer or Mux URL |
| Dev e2e, full, Chromium + Firefox + WebKit | 683 passed, 21 skipped, 1 failed (the zoom-pollution hover above) |
| Production e2e, full, 3 engines | 655 passed, 48 skipped, 2 failed (the hover and the guard port above) |
| Production e2e, Firefox full reruns | Before the zoom fix, twice 216 passed / 18 skipped / 1 failed (the hover). After the fix, 216 passed / 18 skipped / 1 failed (the phase-7a font abort, then fixed). |
| Production e2e, the four changed spec files (7a, 7c1, 7d2, guards), 3 engines | **172 passed, 8 skipped, 0 failed** |
| Dev e2e, phase-7c1 + phase-7d2, 3 engines | 48 passed, 6 skipped |
| Chromium e2e, affected specs after the conversion (6h, 7a1, 4d, 6d, 7d3) | 47 passed |
| Visual (Chromium, immutable references, unchanged tolerances): homepage, footer, listings, details, Contact/Resume, Playground | **225 passed, 27 skipped, 0 failed**. The 27 skips are the Phase 2 `reference-comparison` spec, disabled by design. |
| Protected references | 1,799 files match the D088 hashes (references 357, screenshots 620, evidence 822); none tracked |
| Master archive | 393 entries verified, 0 mismatches |

**Skipped tests and reasons:**
- *Dev, 21:*
  - 12 Firefox/WebKit touch, multi-touch and rotation tests that use Chromium CDP or Chromium mobile emulation;
  - 3 production-only route-isolation checks;
  - 4 phase-7d3 server-response checks run in Chromium only (engine-independent);
  - 2 guard cases that apply to Firefox only.
- *Production, 48:*
  - the same CDP/emulation cases;
  - 9 component-gallery tests (development fixture);
  - 6 development probes;
  - 12 tests needing the development-only motion counter;
  - 3 temporary provider fixtures (never in production);
  - the Chromium-only 7d3 checks;
  - the Firefox-only guard cases.

No visual tolerance was changed, no unrelated error was suppressed and no retries were added.

### 8.5 Inventory reconciliation

`docs/migration/asset-inventory-7d.json` was recomputed from its records (`summary`, with the new block `summary.phase7d3Closure`). The previous summary still showed the 7D.2 totals (404 records, 9 archive-only files).

| Measure | Count |
| --- | --- |
| Logical records | **407**: the 404 at the 7D.2 closure plus `asset-7d-10` to `asset-7d-12` (the three recovered hover logos). Responsive variants are never counted as records. |
| Unique physical local files (SHA-256) | 368 (187.5 MB) |
| Unique physical master files | 252 in the master archive (393 files in total: 252 masters, 130 Framer derivatives including the asset-033 AVIF, 11 licence, provenance and manifest files; 188.0 MB) |
| Integrated | **259**: 236 Phase 7D.3 derivatives (232 + assets 003, 025, 033, 034) + 13 OFL fonts + 10 Phosphor icon components |
| Reference only | 47 (inline-markup snapshots) |
| Intentionally not rendered | 73: 41 unused font files, 15 Mux thumbnails, 13 Mux video posters, the showreel MP4 (video gate), ArrowRight (D090), asset-002 and the spinner asset-7d-09 |
| Placeholder-backed | 28 (the Mux video records); no image placeholder remains |
| Missing videos | 28 (streaming renditions only; original exports required) |
| Pending fonts | 1: General Sans (asset-296), official ITF package required |
| Production derivatives | 674 files (673 in `public/media` + `src/app/icon.png`), 40.56 MB; 40.81 MB on disk with `provenance.json` |

Availability (`availability`: 367 local, 12 archive-only, 28 missing), integration (`integration`), quality (`qualityClass`) and licensing (`rightsClearance`, `publicationPermission`) remain separate fields.

The records for 003, 025, 033 and 034 now carry `productionPaths`, settings and an `integrationNote`; 033 also records `deliveredSourceArchivePath`. The five Hero-thumbnail masters list the Hero placement. Stale `productionPath` values pointing at `public/images` were replaced.

### 8.6 Supplemental backup

Created under D092 at `C:\Users\Pearzel\Documents\Portfolio Audit Backups\create-with-kate\2026-12-30-7d3-supplement\`, the existing approved directory (same disk, C:; no other drive accessed). It is a supplement to the D088 snapshot `2026-12-29` and the D089 supplement, following the same layout: `files/`, `backup-manifest.json`, `SHA256SUMS.txt`, `backup-verification.json`. All files are read-only.

| Item | Result |
| --- | --- |
| Contents | 37 files, 2,466,996 bytes |
| Master archive | `00-manifests` (SHA256SUMS, master manifest with the D092 amendment, recovery logs, repository provenance) and the 4 archive files not in any earlier snapshot: `asset-7d-10`, `asset-7d-11`, `asset-7d-12` and `asset-033-delivered.avif`. All 396 archive files (manifest-listed plus manifests) are now covered by hash by at least one snapshot. The portable tools in `_tools` are not archive content and were not copied. |
| Repository records | Updated inventory, `provenance.json`, `media-manifest.json`, `media-plan.json`, `build-media.mjs`, this report, the 7D.4 readiness document, `04-ASSET-INVENTORY.md`, decision log, progress, roadmap, handover, CLAUDE.md, AGENTS.md, README, the video inventories and the test helper |
| Phase 7D.3 records | The logo recovery log and the archive, reconciliation and recovery scripts |
| Verification | 37/37 SHA-256 match (script and `sha256sum -c`); sources unchanged during the copy |
| Restore test | All 37 files restored to an empty scratch folder and re-verified: 0 mismatches |
| Earlier snapshots | Untouched; re-verified: `2026-12-29` 1,931/1,931 and `2026-12-29-7d2-supplement` 202/202 |

The snapshot holds this report as it was just before this subsection was written; the final text is in the Git commit.

An earlier attempt at this snapshot walked the whole archive folder and also copied `_tools` (2,959 files, 513 MB). It was deleted before use and recreated from the manifest-listed files; the earlier snapshots were not affected.

### 8.7 Production media and repository checks

Checked on `public/media` before staging (no Git LFS, no paid storage):

| Check | Result |
| --- | --- |
| Files and size | 674 files, 40,812,254 bytes (655 WebP, 9 JPEG, 7 SVG, 1 PDF, 1 WAV, `provenance.json`) |
| Purpose | Every file is a recorded derivative in `provenance.json` and is referenced by `media-manifest.json` or the code; 0 unreferenced, 0 missing |
| Duplicates | 0 byte-identical files |
| Excluded material | No master archive files, tools, backups, evidence or references. Masters (up to 6000 px PNG) stay outside the repository. |
| GitHub limits | Largest file 1,576,232 bytes (`home/testimonials-transition-3840.webp`); none near the 50 MB warning or the 100 MB limit |
| Largest files | testimonials-transition-3840 (1.58 MB), hero-gradient-3840 (0.90 MB), testimonials-transition-2560 (0.59 MB), contact-gradient-2440 (0.46 MB), contact-gradient-1920 (0.41 MB), poster-055-1945 (0.39 MB), detail-154-1920 (0.36 MB) |
| By group | projects 29.87 MB (465 files), home 6.23 MB (51), social 1.72 MB (9), playground 1.06 MB (40), case-study 0.55 MB, contact 0.50 MB, people 0.17 MB, resume 0.17 MB, documents 0.12 MB, textures 0.09 MB, tools 0.05 MB, audio 0.02 MB, footer <0.01 MB |
| Licences | `public/fonts/licenses/*-OFL.txt` (4) and `src/components/icons/PHOSPHOR-LICENSE.txt` unchanged; General Sans not shipped |
| References | All `src`/`srcset` candidates on the 20 routes resolve and decode (section 8.3) |
| Runtime requests | Production build: no `framerusercontent`, `mux.com` or `/_next/image` URL. The only `framer.com` string is the outbound Technology stack link. |
| Image optimizer | None needed: plain `<img srcset sizes>` from static files; `next/image` is no longer imported anywhere |

The commit adds about 41 MB of binaries and removes the 9 retired `public/images` files from the working tree (they stay in Git history).

### 8.8 Phase 7D.4 preparation

The 28-record video table, the showreel's status and the recovery options are in [PHASE-7D4-VIDEO-READINESS.md](PHASE-7D4-VIDEO-READINESS.md). No stream was reconstructed, no segment downloaded, nothing encoded.
