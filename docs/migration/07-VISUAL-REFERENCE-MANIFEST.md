# Visual Reference Manifest

> Owner final approval - 2026-12-10: Phase 1 audit approved and closed; documentation checkpoint/push authorized. Video delivery is explicitly resequenced for initialization and non-video work. Mandatory originals, rights, endpoint confirmation and exact motion remain later dependent gates. Phase 2 awaits a separate start instruction. See [closure decisions](PHASE-1-CLOSURE.md).

The machine-readable [screenshot manifest](screenshot-manifest.json) records URL/route, viewport, DPR, browser/version, capture time, state, file path, bytes and SHA-256. Counts were validated against files.

## Matrix and capture conditions

21 discovered URLs × 9 widths × 3 states = **567 expected and 567 captured screenshots**. This includes the discovered 404. There are zero matrix capture failures and zero reported incomplete visible images after reveal. In addition, **53 interaction screenshots**, a completed focused-interaction WebM and a discovery preview are retained.

Widths: 1920, 1440, 1280, 1024, 768, 430, 390, 375, 320 CSS px. Heights: 1000px above 768px width; 900px at 768px and below. DPR 1; locale en-US; timezone Asia/Manila; normal motion for the main matrix. Browser Chromium 159.0.8154.6 through existing Playwright 1.65.2. No tooling or application dependency was installed.

Each route has initial-above-fold, settled-above-fold and revealed-full-page states. Fonts and relevant images were awaited; long pages were progressively scrolled to reveal content, then reset to top before settled captures. Source animation was not globally disabled. Initial snapshots intentionally include loading/transitional states. Fresh context per width, reused cache across routes at that width; this is not a cold-load performance matrix.

Files follow screenshots/{route-slug}/{width}x{height}/{state}.png. The malformed route filename is sanitized for Windows. The route inventory maps route names and evidence.

## Additional states

Interaction screenshots cover entrance before/after, desktop/mobile/reduced-motion menu states, project hover and sampled intro/history/works/services/technology/testimonial/CTA states. Focused checks add playground wheel/drag, resume anchor, menu and detail-navigation screenshots. Hashes, dimensions and capture metadata are consolidated in [supplementary reference manifest](supplementary-reference-manifest.json). Their paths and conditions are also in [interactions](evidence/interactions.json) and [focused interactions](evidence/focused-interactions.json). The latter references the completed 1280×888 WebM recorded from a 1440×1000 viewport.

Boundary pairs 809/810, 1199/1200, 1727/1728 have computed snapshots on three representative templates (18 cases), rather than another full screenshot matrix. Same-page resizing is also recorded. Desktop/mobile home, project, menu and playground reference images were visually inspected during audit.

## Limits and missing references

No matrix screenshots are missing. That does not mean every transient animation frame or browser/input combination is captured. Full-page captures can distort fixed/sticky compositions; use viewport/section references and computed scroll-state data for those regions. Some section-scroll attempts overlapped source inertia; their bounding rectangles are state evidence, not exact trigger thresholds.

Clocks, videos, tickers, cursor and playground image positions remain dynamic. Source content sometimes appears only after delayed rendering; settled references take precedence over early snapshots. Exact original video frames, all per-effect reduced-motion states, full page-exit/hero sequences, every hover on every route, real mobile hardware and Firefox/WebKit references are not complete.

## Future comparison controls

Pin browser/OS/DPR, viewport, font bytes, content, locale, timezone and load/scroll state. Freeze the clock, pause/seek media to a reproducible poster/frame, set ticker/playground positions and hide only cursor variability through temporary test controls. Maintain narrow documented masks for unavoidable dynamic content. Compare stable geometry and content separately from timed motion. Never mask meaningful layout or hide a failed interaction.

Use heatmaps, bounding boxes, wrapping, source asset identity and manual review alongside pixel differences. Proposed tolerances are in [implementation plan](05-IMPLEMENTATION-PLAN.md). No implementation parity has been claimed.

## Storage

[Storage inventory](storage-inventory.md) records screenshot, asset and recording bytes and largest files. The screenshot directory is 543,770,972 bytes; all binary references total 741,823,337 bytes at audit completion. The initial capture session did not stage/commit/push. Final closure commits reviewed metadata only; screenshots remain local and ignored. Keep local files available; choose Git LFS or external storage only with separate approval.

## Confirmed responsive overflow - repair approved

The complete matrix identifies an Upcountry case-study defect outside the three-template boundary sample. At viewport widths 768/430/390/375/320, the document/full-page image widths are respectively 1500/824/744/714/604px. Computed core-facts Content nodes exceed available width. Above-fold captures retain the requested viewport; full-page captures preserve the overflow, so their bitmap widths legitimately differ.

See [overflow evidence](evidence/responsive-overflow.json). Propose constraining the facts layout with correct flex/grid minimum widths and wrapping while retaining content and design. Do not hide overflow globally. The repair principle is approved for a later development phase; no source or implementation was changed.
