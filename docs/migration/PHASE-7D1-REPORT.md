# Phase 7D.1 — Verified reference backup and asset inventory reconciliation

Status: completed on 2026-12-29; **approved under D089**, committed with Phase 7D.2 (D090).

Base: Phase 7 closure `cf3158b` on `migration/framer-to-nextjs`.

**What was done:**
- reconciled the inventory;
- created and verified the approved local backup (D088);
- read the official Phosphor source and licence;
- checked which tools are installed.

**What was not done:**
- No application code changed.
- No Framer asset was downloaded and no video segment was fetched or encoded.
- Nothing was integrated, staged, committed or pushed.
- No hosting change; Phase 8 has not started.
- The preview is running at http://127.0.0.1:3000/. It had stopped when the previous session ended and was restarted.

Preserved: every approved design and motion decision (D041–D087), the GSAP/Lenis architecture, the protected and supplementary references, the Phase 9 device gate, the three Firefox risks and the stream-reconstruction prohibition.

## 1. Reconciled asset totals

The Phase 7D summary table was inconsistent. It counted the 15 Mux posters twice (they sit inside the image records) and reported an "available" total of 344 that did not add up. [asset-inventory-7d.json](asset-inventory-7d.json) now stores each concern as a separate field. Every field below covers all **404 logical records**: the 357 earlier records plus the 47 inline SVG snapshots, now included as records. Record IDs are unchanged.

| Dimension | Values (each sums to 404) |
| --- | --- |
| Record type | 318 physical files; 47 inline markup snapshots; 28 stream references (Mux playback IDs); 11 icon references (Framer component modules) |
| Availability | **356 local files**; 28 missing (streams only, original export required); 9 missing (original at the source URL, not downloaded); 11 missing (upstream Phosphor vector source available) |
| Integration | 22 integrated; 222 placeholder-backed (194 images and documents plus 28 videos); 93 saved, not placed; 11 approximated in-house; 9 not implemented; 47 reference only |
| Quality | 227 original uploads (local); 9 original uploads not yet downloaded; 11 upstream vector originals; 54 Framer-served font files; 28 Mux thumbnails; 28 streaming-only videos; 47 snapshots. That gives **247 originals and 157 derivatives** |
| Rights | **22 cleared** for publication (9 images under D043/D046/D078; 13 OFL fonts under D042); **382 pending** |

**How the earlier figures fit:**
- **The 222 placeholder-backed figure:** 194 provisional image and document slots plus 28 video placeholders (gate A16).
- **The 29 video records:** 28 Mux playback IDs plus one showreel MP4. The mandatory 15 are a subset of the 28; the 13 extra IDs were found during iframe review in Phase 1. The 28 IDs are 14 detail videos and 14 card previews, one of each for each of the 14 projects (section 7).
- **Posters:** 28 Mux thumbnails, one per playback ID: 15 sit inside the manifest images and 13 in `references/video-posters`.

**Other figures:**

| Measure | Value |
| --- | --- |
| Unique physical local files | 356, all byte-distinct (0 SHA-256 duplicate groups); 187,520,774 bytes |
| Responsive variant URLs | 633 URLs consolidated into the 296 Phase 1 originals; 150 originals had more than one size variant |
| Repeated references | 1,436 asset–route references; for example, the favicon appears on 20 routes |
| Inline SVGs | 47 snapshots, reference only, never published as files. One foreignObject snapshot is HTML-bearing |
| Hashes | Every local file's SHA-256 was recomputed and matches the manifest |

## 2. Verified local backup (D088)

| Item | Result |
| --- | --- |
| Location | `C:\Users\Pearzel\Documents\Portfolio Audit Backups\create-with-kate\2026-12-29\` |
| Contents | `snapshot\` (files at repository-relative paths), `backup-manifest.json`, `SHA256SUMS.txt`, `backup-verification.json`; `README.txt` (restore procedure) one level up |
| Source set | All of `docs/migration/`:<ul><li>references: 296 originals, 47 inline SVGs, 13 posters, 1 motion recording;</li><li>567 protected and 53 supplementary screenshots;</li><li>raw evidence, including the original-capture interaction references in the Phase 6H–7C.1 galleries;</li><li>manifests, tooling, video inventory and reports;</li><li>the five Phase 7D deliverables, with the reconciled inventory.</li></ul>Also `docs/*.md`, `AGENTS.md`, `CLAUDE.md`, `README.md`, the three `public/` provenance JSON files and the four OFL notices |
| Excluded | `node_modules`, `.next`, `test-results`, scratch builds, caches, and 1.61 GB of generated QA comparison sets under `.git/phase*` |
| Pre-checks | All sources present; 295,969,984,512 bytes free before copying; longest destination path 185 characters; snapshot folder absent (copy refuses to overwrite) |
| Copied | **1,931 files, 991,364,008 bytes**. With the three verification files: 1,934 files, 992,012,208 bytes |
| SHA-256 | **1,931/1,931 match** the pre-copy source hashes; 0 mismatched, 0 unexpected. A second independent `sha256sum -c` pass: all OK |
| Restore test | 139 files (100,980,357 bytes) restored from the backup to a separate folder (`…\scratchpad\7d1\restore-test`): the five largest files and a sample from every folder (including the MP4, WebM, PDF and fonts). 0 hash mismatches. All images decode in Sharp; PDF, MP4/WebM, WOFF2 and JSON signatures are valid |
| Source unchanged | Size, SHA-256 and modification time re-read for all 1,931 sources after copying: 0 changed |
| Protection | Snapshot files marked read-only |

**Restore procedure** (also in `README.txt`):
1. Copy the needed files from `snapshot\` to an empty folder with `robocopy … /E /COPY:DAT /DCOPY:T`. Never use `/MIR` or `/MOV`.
2. Verify against `SHA256SUMS.txt` or `backup-manifest.json`.
3. Only then copy verified files back into the repository, keeping their paths, and re-run the reference-integrity check.

This is a **same-disk backup**: it does not protect against disk failure. A second copy on an external disk remains an outstanding recommendation; I did not select or write to any other drive.

## 3. Master asset archive plan (recommended; not created)

Proposed root: `C:\Users\Pearzel\Documents\Portfolio Audit Backups\create-with-kate\masters\`. It sits outside the repository and outside `public/`, and is created only with the next approved recovery batch. Files are write-once and read-only, each listed with SHA-256, source URL, retrieval date and rights status.

```
masters\
  00-manifests\            master-manifest.json, provenance.json, rights-status.json
  01-framer-originals\     the existing original-quality downloads (copies of references\assets, keyed by asset ID)
  02-recovered-originals\  7D targeted recoveries: tech logos, spinner (after approval)
  03-framer-derivatives\   Framer-served WOFF2, Mux thumbnails, inline SVG snapshots (clearly labelled as derivatives)
  04-video-originals\      owner exports, one folder per video ID, plus FFprobe JSON
  05-video-renditions\     ONLY if a decision superseding AGENTS.md allows it; labelled as renditions, never as masters
  06-fonts\<family>\       official release packages and licence files (General Sans: official ITF kit only)
  07-vectors-icons\        phosphor\ (exact SVGs, MIT LICENSE), footer and brand vectors
  08-audio\                the hover sound (after approval)
  09-documents\            CV PDF (and any newer owner-supplied version)
```

Optimized production derivatives are generated into the repository's `public/` only for cleared assets, by a reviewed script. Each is recorded in `public/**/provenance.json` with its master SHA-256. Masters are never edited or overwritten; each addition to `masters\` is followed by a new verified backup snapshot.

## 4. Missing asset recovery plan (ready; not executed)

| ID | Asset | Source (exact original URL) | Type | Intended page and trigger | Available quality | Rights |
| --- | --- | --- | --- | --- | --- | --- |
| asset-7d-01 | React logo | `https://framerusercontent.com/images/bRyKpVq497Myy8hfknfEbw3ZPfo.png` | PNG | Home › Technology stack, tile hover (requested at 96 × 96) | Original upload at the URL without parameters; size unknown until downloaded | Third-party trademark |
| asset-7d-02 | Tailwind CSS logo | `…/images/LdCjyntgNR1gWqNi5LnuPrnHtE.png` | PNG | same | same | Third-party trademark |
| asset-7d-03 | Bootstrap logo | `…/images/pbxEDKk2sss3Cw8CDubn89hll8.png` | PNG | same | same | Third-party trademark |
| asset-7d-04 | Framer logo | `…/images/GpTadopY7ttkSP15Gqemioy0nU.png` | PNG | same | same | Third-party trademark |
| asset-7d-05 | WordPress logo | `…/images/oUWTlCEfwqHIrO8YokhAlXxYcU.png` | PNG | same | same | Third-party trademark |
| asset-7d-06 | GitHub logo | `…/images/ejg28ROpbiDIJU2JKP4x85zcOq8.png` | PNG | same | same | Third-party trademark |
| asset-7d-07 | GSAP logo | `…/images/XNi96d7ktDlEBL1nP8ONpUTGrX0.png` | PNG | same | same | Third-party trademark |
| asset-7d-08 | Hover sound | `https://framerusercontent.com/assets/y3dK7wLFb6PjytJ8XGZbFML2Ck.wav` | WAV, 18,344 bytes | Home › Recent works › "See all works", plays on hover | Original upload | Unknown origin |
| asset-7d-09 | Loading spinner | `https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg` | SVG, 20 × 20, used as a CSS `mask-image` | /work › load-more state | Original | Probably Framer UI art; unknown |

**Recovery procedure (next batch, after approval):**
1. One plain HTTPS GET per URL, without resize parameters, into a new empty folder: `masters\02-recovered-originals\` (logos and spinner) and `masters\08-audio\`.
2. Record SHA-256, bytes, content type and dimensions (Sharp for PNG; the WAV header for audio).
3. Make the files read-only, then take a new backup snapshot.
4. No page integration until rights are cleared. The hover sound would also need an owner decision to add audio behaviour: autoplay policy, a mute or reduced-motion stance and keyboard parity.

### Phosphor icons

Licence verified at `github.com/phosphor-icons/core`: **MIT License, Copyright (c) 2023 Phosphor Icons**, package version 2.1.1. The Framer modules (`framer.com/m/phosphor-icons/<Name>.js@0.0.57`) are runtime wrappers. The path data rendered on the live site **matches the official core SVGs exactly**, character for character, for all 12 icon-and-weight combinations below. I compared the live DOM with the upstream files in memory; nothing was saved.

| Icon | Weight | Rendered size and orientation | Where (live site) | Local today |
| --- | --- | --- | --- | --- |
| ArrowUpRight | **bold** | 16px; inner offset −8.4px (stacked roll on hover) | Home › Recent works "View project" and project URL links (×8) | in-house stroke arrow |
| ArrowUpRight | regular | 16px, upright | Resume › "View all" and Tech stack rows (×10) | in-house |
| ArrowUpRight | regular | **18px, rotated 45° clockwise at rest** (25px bounding box), upright on hover or focus | Resume › work cards (×4): **the D085 arrow** | in-house, rotation approved (D085) |
| ArrowRight | regular | 18px | Resume › Tech stack rows (×9, hover state) | in-house |
| ArrowUp | regular | about 20px, rotated 45° (28px box) | Resume › navigation social links (×5); module also loaded on / but not rendered in the sampled desktop state | in-house |
| X | regular | about 16px, rotated −45° (reads as "+") | Resume › menu button | in-house |
| SealCheck | **fill** | 20px, `#0099FF` | Home › Testimonials verification badge (×6) | in-house |
| MapPin | regular | 14px | Resume › "Based in" and location lines (×7) | in-house |
| LinkSimple | regular | 16px | Resume › "Visit my portfolio" (local uses the arrow instead: a known glyph difference) | in-house arrow |
| DownloadSimple | regular | 16px | Resume › "Download my CV" | in-house |
| Copy | regular | 16px | Resume › email copy action | in-house |
| DribbbleLogo, LinkedinLogo | regular | 16px | Resume › contact links | in-house |

**Approach:** copy the individual SVG path data into small inline React components (for example `src/components/icons/phosphor.tsx`), with `viewBox="0 0 256 256"` and `fill="currentColor"`. Add the MIT notice next to them (for example `src/components/icons/PHOSPHOR-LICENSE.txt`). **Do not add `@phosphor-icons/*` packages.** The exact SVG sources go into `masters\07-vectors-icons\phosphor\`.

**Resume arrow replacement (prepared, not applied).** In [src/app/resume/page.tsx:109](../../src/app/resume/page.tsx#L109), replace `<ArrowIcon />` inside the work card with:

```tsx
export function PhosphorArrowUpRight() {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" />
    </svg>
  );
}
```

No CSS change is needed. `.resume-work-content svg` already sets 18 × 18px, the muted colour and the resting `rotate(45deg)`. Hover (fine pointers) and `:focus-visible` return it to `none`, and the `.45s cubic-bezier(.2,.75,.25,1)` transition stays under `prefers-reduced-motion: no-preference`. Orientation, turn, timing and input behaviour (D085) are therefore unchanged.

Validation when applied:
- the 7B Resume specs;
- a pixel comparison of the card at rest, on hover and on focus against the source captures in `evidence/phase-7b`;
- the visual suite.

The shared `ArrowIcon` is left alone, because other pages use it with different source weights.

## 5. Owner rights-clearance checklist

Recovering and archiving a file locally is a separate permission from publishing it. Presence on the Framer site is **not** treated as proof of publication rights. Counts come from `rightsGroup` in the inventory (the groups sum to 404).

| # | Group | Records | Contents | Archive or recover | Publish |
| --- | --- | --- | --- | --- | --- |
| 1 | Client project images | 109 | Project posters, marks, galleries, listing cards (asset-006 already cleared, D046) | ☐ | ☐ per client |
| 2 | Client videos and showreel | 57 | 28 Mux videos, the showreel MP4, 28 Mux posters | ☐ owner exports | ☐ per client, including music |
| 3 | Playground artwork | 20 | asset-211–230 | ☐ | ☐ |
| 4 | Hero and decorative artwork | 14 | Hero thumbnails and gradient, wave and Contact artwork, booking portrait (8 cleared); Hero grain (asset-051), four Work history hover backgrounds (asset-058–061) and the unmapped background asset-050 pending | — | ☐ remaining 6 |
| 5 | Testimonial portraits | 6 | asset-026, 028–032 | ☐ | ☐ per person |
| 6 | Work history portraits | (the same 5 files) | asset-026, 028, 029, 031, 032 double as Work history hover portraits | ☐ | ☐ per person |
| 7 | Third-party technology and company logos | 25 | 10 Tech stack icons, 7 new hover logos, 6 footer and social icons, 2 other vectors (including the spinner) | ☐ recover the 7 new logos and the spinner | ☐ trademark (nominative) use |
| 8 | Unknown-licence assets | 35 | Employer and tool marks, listing artwork, misc. | ☐ | ☐ identify the source first |
| 8b | Other third-party photographs | 13 | Non-portrait photos (Recent works ticker, Contact imagery) | ☐ | ☐ |
| 9 | Phosphor icons | 11 | MIT; attribution notice only | ☐ copy SVGs | ☐ (MIT allows it) |
| 10 | Fonts | 54 | 13 OFL fonts cleared (D042); 40 declared but unused; General Sans needs the official ITF kit, with no conversion or subsetting | ☐ official packages | ☐ General Sans |
| 11 | Hover sound | 1 | WAV, unknown origin | ☐ | ☐ (and approval for the behaviour) |
| 12 | Favicon and social images | 11 | Favicon plus 10 per-route Open Graph images | — (local) | ☐ |
| 13 | Résumé PDF | 1 | Contains personal contact details | — (local) | ☐ publish from the new site |
| — | Inline SVG snapshots | 47 | Reference only | — | not published as files |

## 6. Required original video list

The stream-reconstruction prohibition stands. No segments were downloaded and nothing was encoded; no host was selected. Each of the 14 projects has **one detail video and one card preview**; no reference is an alternate rendition of another. The previews are short muted loops; whether a preview is a cut of its project's detail video is unverified and needs the owner to confirm.

| Project | Detail video (page) | Card preview (where shown) | Best stream; estimated size |
| --- | --- | --- | --- |
| LumenVoice | **06** /work/lumenvoice | **01** Home, /work, related cards on 10 work pages | 06: 2134×1152, 49.5s, ≈ 24.0 MB · 01: 1440×1080, 7s, ≈ 3.5 MB |
| The Builder Brand | **14** /work/the-builder-brand | **02** Home, /work | 14: 1280×720, 15.1s, ≈ 2.8 MB · 02: 1920×1080, 6s, ≈ 2.9 MB |
| Sevendollarsites | **12** /work/sevendollarsites | **03** Home, /work | 12: 1920×1080, 9.0s, ≈ 2.7 MB · 03: 1440×1080, 7s, ≈ 3.4 MB |
| Alex Carter | 22 /work/alex-carter | **04** Home, /work, related cards on 10 work pages | 22: 2134×1152, 57.5s, ≈ 39.4 MB · 04: 1920×1080, 6s, ≈ 2.7 MB |
| Jaruda Aesthetics | **05** /work/jaruda-aesthetics | 24 /work | 05: 2134×1152, 29.3s, ≈ 15.7 MB · 24: 1620×1080, 4s, ≈ 1.8 MB |
| Pruvia Marketing | **10** /work/pruvia-marketing | **07** /work, related cards on /work/alex-carter and /work/lumenvoice | 10: 2134×1152, 53.4s, ≈ 27.7 MB · 07: 1620×1080, 4s, ≈ 1.6 MB |
| Maxsupport | **08** /work/maxsupport | 27 /work | 08: 1920×1080, 9.0s, ≈ 2.0 MB · 27: 1440×1080, 7s, ≈ 1.6 MB |
| Pink Parlour | **09** /work/pink-parlour | 26 /work | 09: 2134×1152, 65.4s, ≈ 37.2 MB · 26: 1620×1080, 4s, ≈ 1.6 MB |
| Riceville Autobody | **11** /work/riceville-… | 23 /work | 11: 1920×1080, 11.6s, ≈ 2.7 MB · 23: 1440×1080, 7s, ≈ 1.6 MB |
| Techsourcify | **13** /work/techsourcify | 28 /work | 13: 1920×1080, 9.0s, ≈ 2.6 MB · 28: 1920×1080, 6s, ≈ 2.9 MB |
| TWLVONE | **15** /work/twlvone | 25 /work | 15: 1920×1080, 9.0s, ≈ 2.5 MB · 25: 1440×1080, 7s, ≈ 3.1 MB |
| Molly | 16 /case-study/molly | 20 /case-study/oh-japan, /upcountry… | 16: 1334×720, 8.4s, ≈ 1.6 MB · 20: 1280×720, 7.5s, ≈ 1.7 MB |
| Oh! Japan | 19 /case-study/oh-japan | 18 /case-study/molly, /upcountry… | 19: 2000×1080, 8.3s, ≈ 4.7 MB · 18: 1620×1080, 4s, ≈ 1.2 MB |
| Upcountry Manpower Agency | 21 /case-study/upcountry… | 17 /case-study/molly, /oh-japan | 21: 1334×720, 8.4s, ≈ 1.8 MB · 17: 1152×720, 9.1s, ≈ 2.0 MB |

**Bold** marks the mandatory original 15 (videos 01–15). Separately, the homepage showreel (video-direct-01) is already preserved: 1920×1080, 31.58s, 50,130,642 bytes.

**Exports to locate** (priority order):
1. The ten project detail exports and five card-preview cuts above (the mandatory 15).
2. Detail exports for Alex Carter and the three case studies (videos 16, 19, 21, 22).
3. The nine remaining preview cuts (videos 17, 18, 20, 23–28).
4. The showreel source, optionally, for a higher-quality master.

**Highest available quality:** H.264 HLS renditions, at most 2134×1152 (1280×720 to 2134×1152). Mux's static MP4 endpoints return 404.

**Storage estimate:** about 134 MB for the mandatory 15 and 65 MB for the other 13 (199 MB in total). These are best-rendition bitrate × duration estimates, not master sizes; original exports are likely 1–10 GB.

**Posters:**
- 28 Mux thumbnails, one generated from each playback ID: 15 in the manifest images and 13 in `references/video-posters`. So each poster matches its stream's frame by construction.
- They are derivatives. Final posters should be extracted from the approved originals, and a matching frame confirmed when masters arrive.

Full metadata: [video-inventory.json](video-inventory.json). The proposal stands as written: [PHASE-7D-VIDEO-RECOVERY-PROPOSAL.md](PHASE-7D-VIDEO-RECOVERY-PROPOSAL.md).

## 7. Free local tools

| Tool | Status | Licence | Recommended method (no global install, no PATH change, no app dependency) |
| --- | --- | --- | --- |
| Sharp | **Available**: 0.35.6, installed with `next@16.5.1` and resolvable from the project (`require("sharp")` works; prebuilt `@img/sharp-win32-x64`) | Apache-2.0; bundled libvips LGPL-3.0 | Use it from a dev-only script. Pin it as a devDependency only with approval |
| FFprobe and FFmpeg | **Not installed** | LGPL-2.1+ (GPL builds include GPL components) | Portable "essentials" ZIP from the FFmpeg project's listed Windows builds (gyan.dev or BtbN), extracted to a tools folder outside the repository and called by absolute path. `winget install Gyan.FFmpeg` also works but modifies PATH. FFprobe first; FFmpeg only for approved masters |
| SVGO | **Not installed**; latest 4.1.0 | MIT | `npx.cmd --yes svgo@4.1.0` on demand (npm cache only), or a pinned devDependency with approval |
| FontTools | **Not installed** (Python 3.14.5 and pip 26.1.1 are) | MIT | A dedicated virtual environment outside the repository: `python -m venv <tools>\fonttools` then `<tools>\fonttools\Scripts\pip install fonttools`. Inspection only; no General Sans conversion |
| Package managers | winget and Chocolatey are present; Node 24.16.0 | — | Not needed if the portable methods are used |

## 8. Documentation updated

- [asset-inventory-7d.json](asset-inventory-7d.json): reconciled; 404 records with a `summary` block.
- [PHASE-7D-BACKUP-PROPOSAL.md](PHASE-7D-BACKUP-PROPOSAL.md): the local backup is executed; the external copy is outstanding.
- [PHASE-7D-ASSET-DISCOVERY-REPORT.md](PHASE-7D-ASSET-DISCOVERY-REPORT.md): correction note pointing here.
- [DECISION-LOG.md](../DECISION-LOG.md): **D088** (approved backup destination and execution).
- PROGRESS, ROADMAP and CLAUDE.md orientation updated.

## 9. Recommended next implementation batch

**Phase 7D.2: targeted recovery and master archive.** Scope, after the owner approves the rights checklist decisions it needs:
1. create `masters\`;
2. copy the existing originals into it by asset ID;
3. download the 9 missing originals one URL at a time;
4. store the 12 Phosphor SVG sources with the MIT licence;
5. set up portable FFprobe, SVGO and FontTools outside the repository;
6. write the master manifest;
7. take a new verified backup snapshot.

No integration. Then **Phase 7D.3** integrates cleared groups in this order:
1. Phosphor icons, including the Resume arrow above;
2. favicon and social images;
3. Playground;
4. project images;
5. fonts;
6. videos, once exports exist.

Each group gets its own validation and report.

## 10. Decisions requested

1. Review the reconciled totals and the D088 backup.
2. Choose an external disk for the second copy (still outstanding).
3. Approve Phase 7D.2 (master archive, 9 targeted downloads, Phosphor SVG sources, portable tools).
4. Complete the rights checklist (section 5), separating archive and publish permissions.
5. Approve applying the Phosphor icons, starting with the prepared Resume arrow replacement.
6. Locate the original video exports (section 6), or give Mux dashboard access.
7. Decide whether to implement the hover sound.
