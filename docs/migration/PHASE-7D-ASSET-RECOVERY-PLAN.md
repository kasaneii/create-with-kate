# Phase 7D — Asset recovery and integration plan

Status: proposal (2026-12-28). The archival recoveries were approved under D089 and carried out in [Phase 7D.2](PHASE-7D2-REPORT.md). See the [discovery report](PHASE-7D-ASSET-DISCOVERY-REPORT.md) and the [inventory](asset-inventory-7d.json).

## 1. Principles

- **Masters are immutable.** The preserved originals in `docs/migration/references/` (Git-ignored) are never edited, renamed, recompressed or overwritten. New recoveries go into a dated master folder with a SHA-256 manifest before anything else touches them.
- **Production files are derivatives.** Every file under `public/` is generated from a master by a recorded command and listed in a provenance JSON (source asset ID, master SHA-256, derivative SHA-256, tool and settings), following the existing `public/images/home/provenance.json` pattern.
- **Integrate only cleared assets.** Each group needs an owner rights decision first (discovery report section 6).
- **Parity first.** Derivatives must keep the approved crops, aspect ratios, layout geometry and animations (D079–D087). The visual suite must stay green after each group.
- **Free and open-source tools only; no paid services.** No new runtime dependency.

## 2. Tools

| Tool | Use | Status |
| --- | --- | --- |
| Playwright | Discovery, verification, visual regression | Installed (project) |
| Node.js | Scripts, manifests, hashing (`crypto`) | Installed |
| Sharp (libvips) | Image resizing and encoding (AVIF, WebP, PNG/JPEG fallbacks), metadata | Present as a Next.js dependency (0.35.6); call it from a dev-only script, or pin it as a devDependency with approval |
| Next.js `<Image>` | Responsive `srcset`, lazy loading, sizes | Available; static export compatibility to confirm for hosting |
| FFprobe | Video metadata (codec, duration, frame rate, audio) | **Not installed**; free download (FFmpeg builds), owner approval needed |
| FFmpeg | Encoding approved original videos into web derivatives and posters | **Not installed**; approval needed. Never used to rebuild streams without a superseding decision |
| SVGO | SVG optimization (keep `viewBox`, IDs used by CSS) | **Not installed**; `npx` on demand or a pinned devDependency with approval |
| FontTools (Python) | Font inspection (names, glyph coverage, licence fields). No subsetting or conversion of General Sans | **Not installed**; `pip install fonttools` with approval |

## 3. Folder structure

```
C:\Users\Pearzel\Documents\Portfolio Audit Backups\create-with-kate\   (approved backup, outside the repo)
docs/migration/references/            existing immutable masters (Git-ignored)
docs/migration/references/7d/         new targeted recoveries, dated, with manifest-7d.json
public/images/<route-or-section>/     approved derivatives (tracked after review)
public/images/playground/
public/icons/                         optimized SVGs (or inline components in src/components/icons/)
public/videos/  public/videos/posters/  approved video derivatives (or object storage)
public/audio/                         approved hover sound, if accepted
public/documents/                     approved CV PDF, if published
```

## 4. Per-category plan

| Category | Recovery | Production derivative | Notes |
| --- | --- | --- | --- |
| Project images, galleries and posters (200) | None: originals preserved | AVIF + WebP at widths matching the measured slots (e.g., 640, 1080, 1600, 2400 for large posters), plus intrinsic `width`/`height` | Keep the audited crops; no upscaling; lazy-load below the fold, eager or priority only for the Hero and the first listing cards |
| Playground artwork (20) | None | AVIF + WebP at 400/300/200px tiles × DPR 1–3 | The field recycles tiles: preload the 20 small derivatives once |
| Technology hover logos (7 new) | Targeted download of each original URL | PNG or WebP at 96px × DPR 2–3 | Third-party trademarks: owner confirmation |
| Resume and footer logos, marks | None | SVG via SVGO where vector, otherwise WebP | Some are 36–1024px PNGs |
| Social images (10) and favicon (1) | None | Next.js metadata files (`opengraph-image`, `icon`) per route, 1200 × 630 PNG/JPEG | Fix `og:url` to the production domain in Phase 8 |
| Backgrounds and gradients | None | AVIF/WebP at the measured sizes; CSS where a gradient is reproducible | asset-033 already done (AVIF) |
| SVG files (7 + spinner) | Spinner: targeted download | SVGO (keep `viewBox`); inline small icons | One foreignObject snapshot stays reference-only |
| Phosphor icons (11) | Copy exact paths from the official MIT release, matching the weight used | Inline SVG components | No icon-library dependency (D085); add the MIT notice |
| Fonts | OFL: official releases (verify that names and versions match the Framer files); General Sans: official ITF kit | WOFF2, `font-display` as approved | No conversion or subsetting of General Sans |
| CV PDF | None | Publish unchanged if approved | Personal data review |
| Hover sound | Targeted download | Keep WAV, or an approved lossless/AAC derivative; respect autoplay policy and reduced motion | Implementation needs approval as a new interaction |
| Videos | See the [video proposal](PHASE-7D-VIDEO-RECOVERY-PROPOSAL.md) | H.264 MP4 (and optionally AV1/WebM) at 1080p and preview sizes, posters from the first frame | Muted autoplay loops for previews; `preload="metadata"` |

## 5. Integration procedure (per approved group)

1. Verify each master's SHA-256 against the manifest.
2. Generate derivatives with a committed, reviewed script that writes to `public/` and to a provenance JSON. The run is idempotent and never writes outside `public/`.
3. Replace the provisional placeholders (`data-media-state="provisional"`) with the derivatives, keeping each element's audited geometry.
4. Run TypeScript, ESLint, the affected functional and visual specs, a production build in a scratch copy, a check that no request goes to `framerusercontent.com`, `mux.com` or `fonts.gstatic.com`, and image-size and lazy-loading checks.
5. Update `04-ASSET-INVENTORY.md`, `asset-inventory-7d.json` and the provenance file; write a report and wait for approval before committing.

## 6. Removing Framer dependencies

The local build already uses no Framer runtime. Remaining work is media only:
- replace every provisional slot;
- add the favicon and metadata images;
- host videos independently;
- add an automated test that fails if any production page requests a Framer, Mux or Google Fonts host.
