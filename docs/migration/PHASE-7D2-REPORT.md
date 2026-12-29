# Phase 7D.2 — Missing asset recovery and master asset preparation

Status: completed on 2026-12-29 under **D089**; **approved and closed under D090** after the closure corrections in section 11. Committed with Phase 7D.1 as "feat: recover portfolio assets and restore original iconography" and pushed to `migration/framer-to-nextjs` only.

Base: Phase 7 closure `cf3158b` on `migration/framer-to-nextjs`. The preview is running at http://127.0.0.1:3000/.

**Not done, as instructed:**
- no Mux stream reconstruction, video segment download or video encoding;
- no bulk image optimization;
- no integration of images, logos, audio or documents;
- no hosting change or deployment;
- Phase 8 has not started.

## 1. Owner decisions recorded (D089)

**Approved:**
- the reconciled 404-record inventory and the verified D088 backup;
- deferral of the external-disk copy;
- the master archive outside the repository;
- archival-only recovery of the nine Framer assets;
- recovery and integration of the eleven MIT Phosphor icons, including the exact Resume work-card arrow;
- portable FFmpeg/FFprobe and SVGO, an isolated FontTools environment, and reuse of the project's Sharp.

The hover sound is recovered but **not integrated or activated** until publication rights are confirmed. Recovery is not publication approval.

## 2. Master asset archive

**Location:** `C:\Users\Pearzel\Documents\Portfolio Assets\create-with-kate\`, outside the repository and `public/`.

**Contents:**
- **388 files, 187,593,168 bytes**, plus a `README.txt` in every top folder.
- Every file was copied write-once, verified against its SHA-256 and marked read-only.
- No file content appears twice. The repository's protected sources were only read: 0 changed. The D088 snapshot is untouched; all 1,931 files were re-verified (section 7).

| Folder | Files | Contents |
| --- | --- | --- |
| `00-manifests` | 4 | `master-manifest.json` (asset ID, source URL, repository reference, quality class, role, bytes and SHA-256 per file), `SHA256SUMS.txt`, `recovery-log-7d2.json`, copies of the three `public/` provenance records |
| `01-masters` | 233 | Untouched original uploads named by asset ID: `images` (200 plus 7 recovered logos), `playground` (20), `social-images` (10), `favicon` (1), `svg` (7 plus the recovered spinner), `backgrounds` (2) |
| `02-framer-derivatives` | 129 | `fonts` (54 Framer-served WOFF2), `mux-posters` (28 Mux thumbnails, named by video ID), `inline-svg` (47 snapshots) |
| `03-video-originals` | 1 | Showreel original upload `asset-052.mp4` (H.264, 1920×1080, 60 fps, 31.58s). Owner exports of the 28 project videos go here |
| `04-video-renditions` | 0 | Empty by design: only usable under a decision superseding the AGENTS.md stream rule |
| `05-fonts` | 0 | For official release packages (OFL families, the General Sans ITF kit) |
| `06-icons` | 15 | `phosphor-core-2.1.1/{regular,bold,fill}`: 13 SVGs, plus `LICENSE` (MIT) and `package.json` |
| `07-audio` | 1 | `asset-7d-08.wav`, archived only |
| `08-documents` | 1 | `asset-294.pdf` (CV, publication pending) |
| `09-production-optimized` | 0 | Index of future approved derivatives (generated into `public/`) |
| `10-licenses` | 4 | OFL notices for the cleared fonts, plus `LICENSE-INDEX.txt` |
| `_tools` | — | Portable tools (section 6). Not part of the asset set |

## 3. Recovered assets

Each asset was fetched with a single HTTPS GET of the verified original URL (no resize parameters, no access restriction bypassed). Each was saved to a quarantine folder, validated, then copied into the archive. None is in `public/` or the application.

| ID | Asset | Page and interaction | HTTP | Type | Dimensions or duration | Bytes | SHA-256 | Quality | Rights |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| asset-7d-01 | React logo | Home › Technology stack, tile hover | 200 | PNG (RGBA) | 96 × 96 | 1,425 | `db7b46f3…c3c6b19b` | Original upload (Framer stores it at 96px) | Third-party trademark, pending |
| asset-7d-02 | Tailwind CSS logo | same | 200 | PNG (RGBA) | 96 × 96 | 357 | `88817ea3…ec6ec044` | Original | pending |
| asset-7d-03 | Bootstrap logo | same | 200 | PNG (RGBA) | 96 × 96 | 574 | `18ecae20…a24645b540` | Original | pending |
| asset-7d-04 | Framer logo | same | 200 | PNG (RGBA) | 96 × 96 | 409 | `e33fae10…c5b50c78` | Original | pending |
| asset-7d-05 | WordPress logo | same | 200 | PNG (RGBA) | 96 × 96 | 1,361 | `8ce71567…9852970` | Original | pending |
| asset-7d-06 | GitHub logo | same | 200 | PNG (RGBA) | 96 × 96 | 582 | `4b6ab9d8…ee36b760b` | Original | pending |
| asset-7d-07 | GSAP logo | same | 200 | PNG (RGBA) | 96 × 96 | 796 | `d3a4ad59…e627d5956d` | Original | pending |
| asset-7d-08 | Hover sound | Home › Recent works › "See all works", on hover | 200 | WAV, PCM s16le stereo, 96 kHz | 0.047s | 18,344 | `3313a67d…9ab5ac54` | Original | Unknown origin, pending; **not activated** |
| asset-7d-09 | Loading spinner | /work › load-more, CSS `mask-image` | 200 | SVG (no script) | 20 × 20 | 199 | `2a310a70…7f92d69a` | Original | pending |

**Validation:**
- Every response was HTTP 200 with a media content type.
- The PNG and RIFF/WAVE signatures and the `<svg>` root were checked; none was an HTML error page.
- Dimensions were read with Sharp; the WAV duration was read from its header and confirmed with FFprobe.
- Full hashes, retrieval times and headers are in `00-manifests/recovery-log-7d2.json` and the inventory.

**Missing or inaccessible:** none of the nine. The only assets still missing are the **28 Mux video records**, as expected.

## 4. Phosphor icons

**Source:** the official `@phosphor-icons/core` **2.1.1** npm release. The repository has no `v2.1.1` Git tag; the npm tarball is the published 2.1.1 artefact.
- The tarball's SHA-512 integrity (`sha512-v4ARvrip…eZilxQ==`) and SHA-1 shasum match the registry.
- I extracted only the needed files.
- **Licence:** MIT, Copyright (c) 2023 Phosphor Icons. It is kept in the archive and in `src/components/icons/PHOSPHOR-LICENSE.txt`.

All 13 drawings match the path data rendered on the live Framer site **exactly**, character for character. No icon library was installed.

| Icon (weight) | Where | Box, tint and orientation (source = local) | Replaced |
| --- | --- | --- | --- |
| ArrowUpRight (regular) | Resume › View all; Stack rows (×9) | 16px, #595959 (View all), #7C7C7C (rows) → blue on hover. The row icon sits in an 18px slot | In-house stroke arrow (rows were 14px) |
| ArrowUpRight (regular) | Resume › work cards (×4) | 18px, turned 45° at rest, upright on hover or focus | In-house arrow (D085) |
| ArrowUpRight (bold) | Home › Recent works live-site link | 16px; fades in from −16px to 0 on hover | Absent before (hover arrow missing) |
| ArrowUp (bold) | Home › Recent works "VIEW PROJECT" | 16px, turned 90°; fades in from −16px to −8px | Absent before |
| ArrowUp (regular) | Resume › contact cards (×5) | 20px, turned 45°, static on hover | Shared in-house arrow (Resume only; Contact page unchanged) |
| X (regular) | Resume › section menu toggle | 16px, existing 45° turn (reads as +) | In-house stroked X |
| SealCheck (fill) | Home › Testimonials badge (×6) | 20px, #0099FF | Empty 20px placeholder |
| MapPin (regular) | Resume › "Philippines" and 6 timeline locations | 14px, #595959 profile, #7C7C7C timeline | Empty 14px pseudo-element |
| LinkSimple (regular) | Resume › Visit my portfolio | 16px | In-house arrow (source uses LinkSimple) |
| DownloadSimple (regular) | Resume › Download my CV (control stays inert; CV publication pending) | 16px | "?" placeholder |
| Copy (regular) | Resume › copy email | 16px, #595959 | Two-square CSS drawing |
| DribbbleLogo, LinkedinLogo (regular) | Resume › social links | 16px, #595959 → blue on hover | Empty 16px placeholders |
| ArrowRight (regular) | Resume › Stack rows, clipped and never visible in the source | — | Archived; not rendered |

**Implementation:**
- [src/components/icons/phosphor.tsx](../../src/components/icons/phosphor.tsx): server-rendered inline SVG, `viewBox="0 0 256 256"`, `fill="currentColor"`, `aria-hidden`, generated from the verified files.
- `ActionLink` gained an optional `icon` prop, so only Resume uses ArrowUp.
- Accessible names and roles are unchanged.
- No new external request: the spec asserts that no Framer or Phosphor URL is requested.

**Resume work-card arrow:**
- Only the drawing changed. The resting 45° turn (pointing right), the upright position on hover (fine pointers) and `:focus-visible`, and the counter-clockwise 0.3s `cubic-bezier(.45,0,.55,1)` turn are all unchanged.
- The 18px box, alignment and colours are unchanged, and so are touch behaviour (no sticky hover) and reduced motion (switches without a turn).
- Source and local positions match at 1440px and 390px: box 25.5px at (302.3, 267.9).

**Homepage hover arrows.** The source shows them at every width: 16px at 1920px, 11px from 1727px down, with the text shifting by the arrow's width. This batch first added them at ≥1728px only (rest −16px and hidden; hover 0 or −8px and shown, with the same `.35s` curve as the text). The closure corrections (D090, section 11) extend the 11px behaviour below 1728px for mouse-capable devices.

### Before and after

The gallery `docs/migration/evidence/phase-7d2/gallery-7d2.png` shows the source and after crops side by side (25 pairs, at rest and on hover). Individual crops are in the same folder (Git-ignored). Measured against the source at the same viewport:

| Slot | Result |
| --- | --- |
| Resume: location (profile and timeline), Visit my portfolio, Download, Dribbble, LinkedIn, View all, Stack row (rest and hover), work card (1440 and 390, rest and hover), homepage badge | **Identical** box, offset and colour |
| Resume contact card | Identical rotated 28.3px box; 0.1px vertical subpixel difference |
| Resume menu toggle | Identical 16px icon (22.6px rotated box); the crops are framed differently only |
| Resume copy email | Icon identical, at the same page position as the source. The 4px offset first reported was measured from the button's padded edge (`padding-inline: 4px`), not from the icon; see section 11 |
| Homepage hover arrows (1920px) | Identical size and positions at rest and hover. Colour follows the link, which **already turned orange on hover** locally (`.text-link:hover`), while the source stays ink. This text-colour difference predates this batch and is reported, not changed |

Other differences that predated this batch were noticed while comparing; all are resolved in section 11:
- Dribbble and LinkedIn hover colours (first reported as "text stays grey in the source"; the full width sweep in section 11 corrects that observation).
- The profile "Philippines" text colour (`rgb(138,138,145)` in the source; `#7C7C7C` locally).

## 5. Licence records

| Item | Licence | Record |
| --- | --- | --- |
| Phosphor core 2.1.1 (13 SVGs) | MIT | `06-icons/phosphor-core-2.1.1/LICENSE`, `src/components/icons/PHOSPHOR-LICENSE.txt`, inventory `licenseReference` |
| OFL fonts (D042) | OFL-1.1 | `10-licenses/fonts/*`, `public/fonts/licenses/*` |
| FFmpeg 9.1 (gyan.dev build) | GPL-3.0 build (`--enable-gpl --enable-version3`) | `_tools\ffmpeg-9.1-essentials_build\LICENSE`; local use only, not distributed |
| SVGO 4.1.0 | MIT | `_tools\svgo\package-lock.json` |
| FontTools 4.69.1, Brotli 1.2.1 | MIT | `_tools\TOOLS.txt` |
| Sharp 0.35.6 (project) | Apache-2.0; libvips LGPL-3.0 | `node_modules/sharp` |
| Recovered logos, sound, spinner | Third-party or unknown | Pending (section 9) |

## 6. Portable tools

All tools are in `C:\Users\Pearzel\Documents\Portfolio Assets\create-with-kate\_tools\`, called by absolute path. There was no global install, no PATH or execution-policy change, and no application dependency. Details are in `_tools\TOOLS.txt`.

| Tool | Version | Verification | Check run |
| --- | --- | --- | --- |
| FFmpeg / FFprobe | 9.1 (gyan.dev essentials, official FFmpeg Windows build listing) | ZIP SHA-256 `b9bbbb3a…24d658fd` matches the published `.sha256` | FFprobe read the archived WAV and showreel (metadata only) |
| SVGO | 4.1.0, isolated npm folder (19 packages) | Lockfile integrity matches the npm registry | Read the spinner SVG to stdout (no file written) |
| FontTools (+ Brotli for WOFF2) | 4.69.1 (+ 1.2.1), Python 3.14.5 virtual environment | Wheel SHA-256 values match PyPI | Read the name table of a Framer WOFF2 (Inter Display SemiBold, 771 glyphs) |
| Sharp | 0.35.6, reused from the project | Installed with `next@16.5.1` | Read the recovered PNG dimensions |

No video was encoded and no image was optimized.

## 7. Inventory and backup

**Updated inventory** ([asset-inventory-7d.json](asset-inventory-7d.json)). All 404 records are accounted for, and each field still sums to 404:

| Field | Values |
| --- | --- |
| Availability | **376 local** (367 also in the repository references or source, 9 in the master archive only); **28 missing** (Mux videos only) |
| Integration | **32 integrated** (22 plus 10 Phosphor icons); 222 placeholder-backed; **103 saved, not placed** (93 plus the 9 recoveries plus ArrowRight); 47 reference only |
| Quality | 236 original uploads (local); 11 upstream vector originals; 157 derivatives |
| Rights | **33 cleared** (22 plus the 11 MIT Phosphor icons, D089); **371 pending**. No recovered asset was marked cleared |

New fields: `masterArchivePath` (376 records), `archiveRole`, `licenseReference`, and recovery data (`httpStatus`, `retrievedAt`, `contentType`, dimensions, duration, bytes, SHA-256).

**Supplemental backup** (the D088 snapshot is untouched):

| Item | Result |
| --- | --- |
| Location | `C:\Users\Pearzel\Documents\Portfolio Audit Backups\create-with-kate\2026-12-29-7d2-supplement\` (new folder; the copy refuses to overwrite) |
| Contents | **202 files, 11,390,020 bytes**:<ul><li>the 25 master-archive files not already in D088 (9 recovered assets, 13 Phosphor SVGs with LICENSE and package.json, the recovery log);</li><li>the archive manifests and READMEs;</li><li>the tool manifests;</li><li>all `docs/migration` reports and manifests, including the updated inventory and this report's pre-backup draft;</li><li>`docs/*.md`, AGENTS/CLAUDE/README;</li><li>the provenance JSON;</li><li>the icon component, its licence and the new spec;</li><li>the Phase 7D.2 comparison evidence.</li></ul> |
| Coverage | The other 363 archive files are byte-identical to files in the D088 snapshot (matched by SHA-256), so they are not copied twice. 0 archive files are left uncovered |
| SHA-256 | 202/202 verified; `sha256sum -c`: all OK |
| Restore test | 45 files restored to a separate scratch folder: 0 mismatches |
| Source unchanged | 0 source files changed |
| D088 snapshot | All 1,931 files re-verified against its manifest: 0 mismatches |
| Protection | Files are read-only. No other drive was accessed |

## 8. Validation

| Check | Result |
| --- | --- |
| TypeScript, ESLint | Pass (0 warnings) |
| Isolated production build (scratch copy; source and tests hash-identical to the repository) | BUILD_ID `A4p3mmHABj6iwnkP26R2N`, 0 warnings, all routes static |
| New icon spec `tests/e2e/phase-7d2.spec.ts` (Chromium, Firefox, WebKit) | 18/18 passed in development, also included below |
| Affected specs, development: Phase 7D.2, 5D Contact/Resume, 7B (Resume arrow, touch, reduced motion), 7A, 7A.1 (Resume navigation), 6F, 6G, homepage 4B/4C/4E, 6C Work, 6D homepage, 6H, components, 5F route matrix | **377 passed, 7 skipped, 0 failed** (384) |
| Affected specs, production: Phase 7D.2, 5D, 7B, 7A.1, homepage 4B/4C/4E, 6D, 5F route matrix | **160 passed, 2 skipped, 0 failed** (162) |
| Visual comparisons: Contact/Resume, homepage 4B/4C/4E (existing tolerances unchanged) | **45/45 passed** |
| Protected and supplementary references | 567/567 and 54/54 intact; 0 tracked in Git |
| External runtime dependencies | None added: no Framer, Phosphor or CDN reference in the production output; `package.json` and the lockfile are unchanged |

The full regression suites were not re-run, as instructed; the three documented Firefox risks were not exercised outside these specs and are unchanged.

## 9. Remaining publication permissions

Recovery and archiving do not grant publication. Still pending:
- client project images (109) and videos and showreel (57);
- Playground (20);
- the remaining hero and decorative artwork (6);
- testimonial and Work history portraits (6);
- third-party logos (25, including the 7 recovered logos and the spinner);
- unknown-licence assets (35) and other third-party photographs (13);
- General Sans;
- the hover sound (rights and an owner decision on audio behaviour);
- favicon and social images (11);
- the CV PDF.

The Phosphor icons are the only group cleared by this batch.

## 10. Recommended next batch

**Phase 7D.3: first rights-cleared integration.** Owner rights decisions come first.
1. Favicon and social images, through Next.js metadata files (also fixing `og:url` to the production domain is a Phase 8 item).
2. Playground artwork.
3. Project posters and marks, then the galleries.
4. The Technology stack hover logos, if approved.

Each uses Sharp-generated AVIF/WebP derivatives from the untouched masters, recorded in `09-production-optimized` and the `public/` provenance files, with visual parity checks per group.

**Separately:**
- the owner's original video exports (the mandatory 15 first) → FFprobe verification → hosting decision;
- the 810–1727px homepage hover-arrow decision (section 4);
- the existing hover-colour differences on links;
- the external-disk backup when a drive is available.

## 11. Closure corrections (D090)

The owner approved Phase 7D.2 subject to final visual corrections, recorded under D090. Each was measured on the original Framer site before and after the change, with the same probe scripts used for the source and the local preview.

### Homepage Recent works hover

Source measurements (Chromium, mouse, at 1440, 1200, 1000, 810, 809, 600 and 390px; the same at every width):

| Item | Rest | Hover |
| --- | --- | --- |
| Arrow (bold ArrowUpRight before the live-site link; bold ArrowUp turned 90° before VIEW PROJECT) | 11px, x −11px, opacity 0, 2.2px below the text top | x 0, opacity 1 |
| Text | x 0 | x 11px |
| Colour (text and arrow) | `rgb(23,23,23)` | `rgb(23,23,23)` (no orange) |

Implementation ([home-work.css](../../src/app/home-work.css)):
- Below 1728px, under `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`, the arrow and text slide use the existing `.35s cubic-bezier(.2,.9,.25,1)`. That covers mouse-capable devices below 810px too, because the source behaves the same there.
- Touch devices never match the query, so no state sticks after a tap. Reduced motion keeps the static links, as at ≥1728px. Keyboard focus (`:focus-visible`) shows the same state as hover.
- The ≥1728px implementation (16px arrow; VIEW PROJECT ends at −8px) is unchanged.
- The two Recent works links stay ink on hover and focus at every width. The global `.text-link:hover` orange still applies to all other links.

After: the local probe returns the source values at all seven widths: arrow −11 → 0, opacity 0 → 1, text 0 → 11, ink colour. The vertical offset from the text matches to within 0.1px.

### Resume

| Item | Source measurement | Result |
| --- | --- | --- |
| Dribbble and LinkedIn hover | **From 810px: text and icon both turn `#1d64ff`. Below 810px: no hover change** (text `rgb(124,124,124)`, icon `rgb(89,89,89)`), measured at 1920, 1200, 1000, 810, 809, 600 and 390px | The instruction said only the icon turns blue; the source sweep shows that is true of no width. The source is implemented: blue text and icon from 810px, unchanged below 810px. Keyboard focus stays blue at every width (accessibility). **Owner confirmation requested.** The "text stays grey" note in section 4 came from a 390px comparison |
| "Philippines" (profile location) | `rgb(138,138,145)` at 1440 and 390px | Now `rgb(138,138,145)`. Timeline locations keep `#7C7C7C` |
| Copy-email icon | Page position x 374 (1440px) and x 108 (390px); identical offset from the email text at every width | **Already identical.** The 4px in section 4 was measured from the button's padded edge (`padding-inline: 4px`) rather than from the icon. Moving the icon would break a match, so the icon, hit area, alignment, clipboard behaviour and feedback are unchanged |

The approved Resume arrow, touch handling and reduced-motion behaviour are unchanged.

### Asset preservation

- The nine recovered assets stay in the master archive and are not integrated.
- ArrowRight stays archived and unrendered. No master file was modified.
- Both backup snapshots are preserved; the D088 snapshot was not written to.

### Closure validation

| Check | Result |
| --- | --- |
| TypeScript, ESLint | Pass (0 warnings) |
| Phase 7D.2 spec (now 13 tests per engine: homepage hover at 1920, 1440, 1000, 810, 600 and 390px with a mouse; keyboard focus; touch never sticks; reduced motion; Resume social hover, location tint and copy-icon position; Phosphor paths, sizes and tints; Resume arrow; menu toggle; badges; Contact arrow) | 39/39 in development (Chromium, Firefox, WebKit) |
| Affected specs, development: Phase 7D.2, 5D Contact/Resume (copy email and clipboard feedback), 7B (Resume arrow, touch, reduced motion), 7A (responsive), 7A.1 (Resume navigation), 6F, 6G, homepage 4B/4C/4E, 6C Work, 6D homepage, 6H, components, 5F route matrix | **398 passed, 7 skipped, 0 failed** (405) |
| Isolated production build (scratch copy, `src` identical to the repository) | BUILD_ID `xSk-U_b01jfa_-P-9ftH_`, 0 warnings, all routes static |
| Affected specs, production: Phase 7D.2, 5D, 7B, 7A.1, homepage 4B/4C/4E, 6D, 5F route matrix | **181 passed, 2 skipped, 0 failed** (183) on build `WnxkFqj2NFHldHiGgzp3N`. That build also contained the test harness's temporary `/foundation-validation` route, copied while the development run was active. The route was removed and the copy rebuilt as `xSk-U_b01jfa_-P-9ftH_`; Phase 7D.2, 5D and 7B were re-run on it: **70 passed, 2 skipped, 0 failed** |
| Visual comparisons: Contact/Resume, homepage 4B/4C/4E (existing tolerances unchanged) | **45/45 passed** |
| Protected references | All 1,799 files under `references/` (357), `screenshots/` (620) and `evidence/` (822) match their D088 SHA-256 values; 0 tracked in Git |
| External runtime dependencies | None. The production output's only Framer mentions are the original outbound `https://www.framer.com/` links in the Technology stack and Resume Stack lists. `package.json` and the lockfile are unchanged |
