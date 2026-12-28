# Testing Guidelines

## Commands

Use npm.cmd on Windows: npm.cmd run dev, npm.cmd run build, npm.cmd run start, npm.cmd run lint, npm.cmd run typecheck and npm.cmd test. The lint command runs ESLint directly; no deprecated next lint. `npm.cmd run test:visual` runs the Chromium visual suite in tests/visual. Its per-phase geometry comparisons read the immutable Phase 1 audits; the 27 whole-page pixel cases in reference-comparison.spec.ts stay opt-in (see below).

Playwright starts its own development server at 127.0.0.1:3100. For production tests, build first and set PW_SERVER_MODE=production; the suite starts next start at 127.0.0.1:3101. PW_PORT overrides the test port. Servers are bound to localhost. An already running server is rejected, so the wrong application is not tested, except in development when PW_REUSE_PREVIEW=1. Use that with PW_PORT=3000 to test the running preview; Next 16 allows only one development server per project folder. To test a production build made in an isolated copy, so the root .next is not rebuilt, also set PW_APP_DIR to that copy's folder. Playwright then starts and stops next start there, and development-only tests are skipped as in any production run.

Browser binaries are stored at playwright/.browsers, ignored from Git. Set PLAYWRIGHT_BROWSERS_PATH to that absolute path when installing with npx.cmd playwright install chromium firefox webkit. Configuration sets the same path when running tests. No binaries or test outputs belong in production.

## Coverage and diagnostics

Chromium, Firefox and WebKit run foundation smoke tests. Tests check HTTP/root rendering, Tailwind application, console/page/hydration/resource failures, nine-width overflow, wheel/keyboard scrolling, reduced-motion preference changes, nested native scrolling, anchors and no-JavaScript content. Failure traces/screenshots and browser-errors attachments are local outputs.

Reference settings are read from the immutable Phase 1 manifest: widths 1920/1440/1280/1024/768/430/390/375/320, heights 1000 for widths above 768 and 900 otherwise, DPR 1, en-US and Asia/Manila. Chromium is primary for visual comparison. Emulated narrow desktop viewports are not real mobile-device coverage.

## Visual comparisons

tests/helpers/references.ts validates source SHA-256 and byte counts. The separate visual config reads existing Framer PNGs as expected snapshots; updateSnapshots is none and update-snapshots CLI flags are rejected. Actual/expected/diff outputs go under tests/visual/results. Never overwrite the Phase 1 captures.

PORTFOLIO_VISUAL_PARITY=1 is an explicit opt-in for whole-page pixel comparison; REFERENCE_ROUTE selects a route. It stays unset because artwork, fonts, media and motion are still provisional. The phase specs in tests/visual compare measured geometry with the immutable audits instead, at unchanged tolerances. Missing references are failures, never new baselines.

Before accepting comparisons, reproduce the recorded initial/settled/revealed state, font readiness, scroll position and DPR. Freeze/normalize clocks, cursor, video frames and looping motion with a documented capture policy. Preserve original captures, record approved overflow/accessibility deviations, and separate engine rendering differences. Exact acceptance thresholds and dynamic-state masks remain implementation-stage decisions, not a Phase 2 parity claim.

## Limits

All Playwright coverage is browser emulation: viewport sizes, device scale, touch flags and zoom are simulated in desktop engines, not real iOS or Android devices. Real touch, the browser toolbar and dynamic viewport behavior, safe areas, the custom cursor and device performance are a required Phase 9 gate (D087; checklist in [Phase 7 closure](migration/PHASE-7-CLOSURE.md)). Final assets, fonts and the 15 original videos are still outstanding, so no passing test clears those gates.

## Development-only provider fixture

A guarded global setup temporarily creates src/app/foundation-validation/page.tsx from a test fixture. It refuses existing paths and removes only its exact unchanged file and empty directory afterward. The fixture checks ScrollTrigger progress, scroll locking/release and coordinated scrollTo. It is never created in production mode; its three browser cases are intentionally skipped there. Production build validation rejects a leftover fixture. The separate listener-count test runs in both modes and checks repeated reduced-motion teardown/reinitialization.

Final results: development 21 passed; production 18 passed / 3 intentional fixture skips; Chromium visual parity 27 intentionally skipped. The original reference hashes are rechecked separately. Run node scripts/validate-foundation.mjs for Phase 2 integrity/output checks; --check-only avoids updating the validation report. It requires the locally preserved references and the installed foundation/build, and is a Phase 2 checkpoint check rather than a future all-phases validator.

## Final checkpoint skip review

| Exact production case | Why skipped / scope | Other coverage | Enablement |
| --- | --- | --- | --- |
| [chromium] provider-contract.spec.ts: ScrollTrigger follows Lenis and overlay locks release correctly | PW_SERVER_MODE=production: temporary /foundation-validation route is intentionally absent from production | Same engine development case passed; production listener/keyboard/reduced-motion checks passed | Keep this development-fixture case excluded; add equivalent production assertions when real animated/overlay components exist, or an explicitly isolated test build is approved |
| [firefox] provider-contract.spec.ts: ScrollTrigger follows Lenis and overlay locks release correctly | PW_SERVER_MODE=production: temporary /foundation-validation route is intentionally absent from production | Same engine development case passed; production listener/keyboard/reduced-motion checks passed | Keep this development-fixture case excluded; add equivalent production assertions when real animated/overlay components exist, or an explicitly isolated test build is approved |
| [webkit] provider-contract.spec.ts: ScrollTrigger follows Lenis and overlay locks release correctly | PW_SERVER_MODE=production: temporary /foundation-validation route is intentionally absent from production | Same engine development case passed; production listener/keyboard/reduced-motion checks passed | Keep this development-fixture case excluded; add equivalent production assertions when real animated/overlay components exist, or an explicitly isolated test build is approved |

All 27 Chromium visual cases (nine widths x three capture states) are intentionally skipped while PORTFOLIO_VISUAL_PARITY is unset. Enable meaningful comparisons after the corresponding portfolio page, assets, fonts and capture policy exist; never change originals to manufacture a pass.

Final review rerun: 21 development passes, 18 production passes + 3 skips, 27 visual skips; zero failed/flaky cases. No tests or skip conditions were changed during closure. Details and command results: [Phase 2 closure](migration/PHASE-2-CLOSURE.md).

The foundation validator is a pre-Phase-2-commit integrity snapshot: it intentionally requires the Phase 1 HEAD and an empty index. After the approved checkpoint, inspect its recorded results instead of treating that baseline guard as a future regression test.

Phase 3 checks the gallery at nine reference widths and at each boundary plus the adjacent widths. Chromium captures header, menu and footer crops with --config=playwright.visual.config.ts. Output under .git/phase3/visual includes measurements and screenshots. The 27 unrelated full-page cases stay disabled. To use the live dev server, set PW_REUSE_PREVIEW=1 and PW_PORT=3000 in the test process. Use PW_SERVER_MODE=production after building to exercise the gallery 404 guard.

## Phase 5 route matrix

Run the standard Playwright configuration for the three browser engines. The Phase 5F route checks load each of the 20 audited routes at all nine original viewport sizes in development and output checks for HTTP status, redirect behavior, document width, landmarks, footers, internal links, anchor targets and third-party requests. Repeat against the production build with PW_SERVER_MODE=production. To select just those checks, pass phase-5f-route-matrix to the Playwright runner. Detailed original geometry comparisons use the separate Chromium visual configuration. The untouched Phase 2 whole-page pixel suite remains opt-in because artwork, fonts and motion are still provisional.

## Motion regression coverage

Use the [6G report](migration/PHASE-6G-REPORT.md) to separate route smoke, settled geometry and timed state evidence. Check the menu at 810 and 1200px boundaries, press and release during Resume opening, and verify 320px width during glyph entry and after scrolling to the booking control. Exercise a failed display font with JavaScript disabled. Development instrumentation is excluded from production. Never replace the audited captures with generated output.

## Phase 7A responsive coverage

`tests/e2e/phase-7a.spec.ts` adds the extended widths (2560, 1728, 1600, 1536, 1366, 1200, 1023, 834, 820, 810, 809, 767, 600, 480, 414, 360) and both sides of the source breakpoints (1729/1727, 1201/1199, 811, 361/359) to the nine Phase 1 widths that phase-5f covers.

- **All 20 routes** in Chromium, and the eight templates in Firefox and WebKit, are checked for:
  - document width at the top and after scrolling to the end;
  - the fixed header;
  - the bottom-edge blur;
  - the CTA variant.
- **Targeted tests** cover each Phase 7A correction.
- **Landscape, short and zoomed viewports** cover menu reachability. Browser zoom is emulated as a smaller CSS viewport at a higher device scale (1280px at 200% is 640px at DPR 2).

This is emulation, not device coverage (see Limits). The source comparison sweeps behind the report are local scripts, not part of the suite.

## Phase 7B interaction coverage

`tests/e2e/phase-7b.spec.ts` covers:
- the pointer dot's size, colour, offset, page-wide scope, stacking above the open menu (a screenshot changes when the dot is hidden over the opaque panel), leave, blur and touch hiding, text selection, absence on other routes, touch-only and reduced-motion contexts;
- End, Home, PageDown, Space, Tab and scrollbar input during the Lenis glide;
- Resume card hovers for mouse versus touch taps;
- the touch menu lock, landscape panel scrolling, rotation and rapid taps (Chromium CDP);
- toolbar-sized heights, the Hero 630px minimum, the header, the blur and the unrestricted viewport meta.

`tests/e2e/phase-7c1.spec.ts` covers the Playground through toolbar-sized, rotated, tablet, short and desktop resizes (page equals the viewport, tile coverage, preserved pan, no document scroll), Ctrl+wheel left to the browser, secondary buttons, no selection or link activation after drags (including WebKit), and in Chromium CDP: two-finger pinch zoom with drag cancellation, a drag held through an orientation change, and menu navigation after a rotation. The 7B menu test now asserts the full rotation round trip. Raw `Input.dispatchTouchEvent` multi-touch produces pinch zoom in headless Chromium; `Input.synthesizePinchGesture` does not.

Intermittent Firefox risks for Phase 9: the `phase-5c` font request (D082), the `home-phase-4e` 1px resize read (D084) and a click interception in the development-only `provider-contract` harness (D087). Only one Playwright run may use the development server at a time: the temporary harness route refuses to be created twice.

Firefox cannot emulate a coarse-only pointer, so touch-only assertions run in Chromium and WebKit; WebKit does not tab to links by default, so it skips the Tab check. The manual device checklist is in the [7B report](migration/PHASE-7B-REPORT.md).
