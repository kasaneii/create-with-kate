# Animation Guidelines

## Phase 6A shared behavior

Use the [motion map and comparison evidence](migration/PHASE-6A-REPORT.md) before implementing a family. Keep the root provider and plugin registration centralized. The single Lenis wheel response uses lerp 0.0775 with no wheel duration or added easing. The provider handles eligible same-page fragment activations once, preserving existing scroll margins, focus and history. The 670ms sampled easing applies only to these activations. Keep fragment targets focusable with tabIndex={-1} where needed. Preserve browser and App Router ownership of initial fragments, navigation and history.

The header entrance uses CSS from first paint to avoid a second reveal after hydration. Keyboard focus or a motion preference change settles the header. Work and Contact use absolute positioning. Home and Case Studies retain fixed positioning. Preserve the standalone Resume exception. A scoped useGSAP timeline owns the dialog layers and a separate paused tween handles pointer dismissal. Cleanup reverts the context, removes the media listener, releases the lock and restores focus. Keep the close button outside moving layers. Escape, navigation, keyboard activation and reduced motion never wait for an exit. Wait for settled transforms before geometry assertions. Use the development fixture for trigger and timeline count checks.

## Phase 6B homepage motion

Keep [Hero and Introduction](migration/PHASE-6B-REPORT.md) scoped to HomeMotion. The field uses a paused GSAP tween resumed only in view with normal motion and a visible document. Keep the CSS fallback and independent loader timeout. Do not make entry depend on media. Preserve #intro and #introduction, one-shot pills and the reversible wide scale. Keep sticky positioning bounded by the homepage container independently of the scale tween. Preserve the two flow-position fragment targets and opaque section coverage. See [6B.1 measurements](migration/PHASE-6B-REFINEMENT.md) before changing stacking or the cached texture. Compare entry stages separately from settled geometry. Field phase and loader latency vary.

## Phase 6C homepage work sections

[Section measurements](migration/PHASE-6C-REPORT.md) cover A04, A05 and the A16 media gate. Keep the two heading triggers on stationary mask boxes and the two wide Showreel triggers on the existing track. Avoid a second pin or wrapper around the Introduction. Keep hover layers inside the clipped preview, with the project link and fallback label independent of playback. Do not treat empty media layer tests as playback verification.

## Phase 6E.1 listing motion

Scope [listing motion](migration/PHASE-6E1-REPORT.md) to ListingSurface. Keep the hero out of scroll anchoring and the full link stationary. At 1728px and above, Work rolls its title behind a mask and Case Studies moves a separate composition. Preserve the homepage's distinct 70% preview. Use the shared visible track utility with one accessible group, inert copies and cleanup. Within listings only Work runs role strips. Detail cards reuse them under the verified rules below. Keep reduced, script-free and media-unavailable states usable.

## Phase 6E.2 shared project details

Keep the text node intact and measure wrapping after font load. Remove decorative glyphs after the one-shot entrance, on resize, motion change or teardown. Scope [project detail motion](migration/PHASE-6E2-REPORT.md) to DetailMotion. Measure the stationary stage, scale only the body and the clipped art layers, and restore scrub progress on refresh. Keep #hero outside the retreating surface. The editorial template uses the primary related cards from 810px, Work from 1728px. Preserve the existing provider and active wraparound links. Verify container motion separately from playback.

## Phase 6F inner pages

Scope [Contact, Resume and Playground motion](migration/PHASE-6F-REPORT.md) to each route. Contact scrolls the preview layer and reuses the visible track. The bottom blur is used on the homepage (Phase 6H.1), Contact and Playground. Other routes have not been compared for it. Keep it away from keyboard focus. Fade Resume groups once, with immediate focus and fragment access. Preserve the standalone ending. Keep Playground gestures local to the field. Update its transform directly and recycle at grid crossings. Use the existing GSAP clock, direct reduced-motion input and capture cleanup. Never freeze the clock while measuring GSAP settlement.

## Phase 6D remaining homepage motion

[Observed states and fits](migration/PHASE-6D-REPORT.md) cover the reversible wide columns, Services masks, technology letters, sticky review heading, static CTA field and shared Footer. Measure stationary flow boxes. Keep moving column contents out of scroll anchoring and leave both automatic tracks paused offscreen, when hidden or under reduced motion. The Footer release uses the preceding CTA or strip where verified. Case Studies keeps its static overlap. Never add a wrapper around the Introduction or animate testimonial cards as a carousel.

The full motion matrix, physical touch, hardware wheel and trackpad work remain open. The following sections describe historical foundation checks.

## Registration and React

The provider owns non-GSAP Lenis resources with an explicit React effect; useGSAP owns scoped GSAP work. Keep context/hook exports separate from the provider component for Fast Refresh. Import the scrolling hook from src/hooks/use-smooth-scroll.ts.

Import gsap, ScrollTrigger and useGSAP from src/lib/animation/gsap.ts in Client Components. Browser-only registration is centralized; SSR must not construct Lenis, touch document/window, or create timelines. ScrollTrigger is part of GSAP, not a separate npm package. @gsap/react is installed and used by the provider.

For section effects, useGSAP with a ref scope owns animations created inside the callback. Use dependencies and revertOnUpdate for changing geometry/data. Wrap later event-created animations in contextSafe. Return explicit cleanup for native listeners, observers and non-GSAP resources. Context reversion handles owned timelines/ScrollTriggers; never kill all application triggers from one section.

## Scrolling ownership

One root provider owns one Lenis instance and one GSAP ticker callback; autoRaf is false. GSAP supplies seconds and Lenis receives milliseconds. Lenis scroll events invoke ScrollTrigger.update. Cleanup removes the ticker and listener, destroys the instance, and removes preference/history listeners. No module-scoped Lenis singleton survives remounts. React Strict Mode/Fast Refresh must leave one active instance.

Historical Phase 2 options, superseded above: lerp 0.1, wheelMultiplier 1, smoothWheel true, syncTouch false, vertical orientation/gesture orientation, autoResize true, anchors true, stopInertiaOnNavigate true, respectReducedMotion true. Automatic nested Lenis adoption is disabled. GSAP lag smoothing is disabled as a deliberate app-wide timing policy; this is not source calibration.

Reduced motion destroys smoothing and leaves native scrolling. Changes are observed live. Native touch and keyboard input are preserved. Essential content is visible before hydration and stays visible if animation initialization fails.

## Original Phase 2 integration contracts

Use useSmoothScroll().scrollTo for future coordinated programmatic scrolling; it falls back to instant native scrolling. Native anchors work without JavaScript, while Lenis anchors handle enhanced same-page travel. Fixed-header offsets and focus ownership must be added/tested with the actual navigation; do not assume final anchor accessibility is complete.

Next/browser retain route and history scroll ownership. The provider resets stale Lenis inertia and refreshes geometry on pathname changes, pageshow and popstate; it does not force every route to top or set manual history restoration. Exact multi-route restoration remains a later integration test once those pages exist.

Use data-native-scroll or data-lenis-prevent for nested controls, overlays and playground gesture regions. Horizontal interactions stay native; do not add another global smooth scrolling library. lock() returns an idempotent release function with reference-counted ownership for overlapping overlays. Release on component cleanup. The native dialog now owns focus, Escape and background isolation.

Keep the native window scroll root; avoid transformed wrapper ancestors that break sticky/fixed elements. CSS sticky is preferred when evidence supports it; do not turn every sticky element into ScrollTrigger pinning. refresh() coordinates resize and ScrollTrigger recalculation after fonts/media change.

## Responsive, performance and calibration

Use gsap.matchMedia and measured 810/1200/1728 boundaries for later effects; revert responsive contexts. Prefer transform/opacity, reserve media dimensions, batch refreshes, and avoid independent section RAF loops. Do not hide required text with permanent opacity:0 CSS. Progressive enhancement should fail to readable static content.

The 16 motion families have zero fully exact authored specifications. Phase 6 compares controlled wheel/scroll samples, timings, keyframes, viewport states and reference recordings, then documents accepted tolerances and approved deviations. Real touch, sticky/pinning, overlays and final responsive/browser performance remain Phases 7/9 gates.

API sources reviewed against installed versions: [Lenis](https://github.com/darkroomengineering/lenis), [GSAP React](https://gsap.com/resources/React/) and [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). Implementation choices above are project decisions; no exact source parity is claimed.

Fast Refresh was verified through page edits and provider enabled-configuration changes without a document reload or duplicate window wheel listeners. Imperative option edits still need an explicit dependency/remount or a reload when verifying new settings; do not infer that every callback-only edit reapplies an existing engine configuration.

## Final review evidence and limits
Phase 2 final smoke tests passed with Strict Mode enabled. Single-instance ownership, autoRaf=false, seconds-to-milliseconds conversion and cleanup are confirmed by code review; repeated preference cycling and the earlier same-document Fast Refresh probe show no duplicate wheel listeners. This is scoped evidence, not exhaustive instrumentation of every lifecycle or animation frame. Keyboard/reduced-motion/anchors/nested scrolling and no-JavaScript content passed in all three engines. syncTouch=false preserves native touch by configuration; physical-device touch is not yet tested. The initialization catch path keeps content visible by construction, but constructor-failure injection has not been executed. No hydration errors were observed. Full restoration, horizontal/sticky/pinned interactions, overlay focus and exact parity/calibration remain later work. See [closure](migration/PHASE-2-CLOSURE.md).

The Phase 3 menu uses a native dialog and the provider's reference-counted lock. The panel uses native nested scrolling. Escape and the close button release the lock and restore focus. The basic menu uses CSS states. Source transitions, footer tile motion, ticker, custom cursor and scrolling calibration remain future motion work.

## Phase 7B pointer and scrolling input

The source pointer dot is `PointerDot` (`src/components/ui/pointer-dot.tsx`), mounted on the homepage only. It is a manual popover in the top layer, positioned with `gsap.quickSetter` on passive window pointer events (mouse only), and faded with `pointerFade` over `.24s`. It has no animation loop, no React updates and no hover variants. It is disabled without a fine, hover-capable pointer and under reduced motion. Touch or pen input, leaving the document, window blur and hidden tabs hide it. Opening a dialog re-raises it above the menu.

During a Lenis glide only, the provider calls `lenis.reset()` when a native scrolling key (PageUp, PageDown, Home, End, Space, ArrowUp, ArrowDown), Tab or a scrollbar press arrives, so the browser's own scroll is not reverted. Do not change lerp or add a second loop to fix input conflicts.

## Phase 7C.1 Playground viewport, gestures and menu lock (D086)

The Playground page and canvas use `height: 100vh; height: 100dvh;` so phones size them to the visible viewport; desktop engines resolve both to the same height. The canvas uses `touch-action: pinch-zoom`: one finger pans through pointer events, two fingers stay with the browser, which cancels the drag pointer (`pointercancel` → `stop()`, no release travel). Do not return to `none`. While a field drag is active, a document `selectstart` listener (registered and aborted with the field's other listeners) blocks WebKit's text selection. The 6F drag, release (350ms velocity multiplier, ±420px) and wheel calibration is unchanged.

While the scroll lock is held (the menu), the provider records `scrollY` and restores it after any `resize`, because Chromium's mobile rotation anchor otherwise moves the locked page by hit-testing the open dialog. The listener exists only while locked. Do not restore on lock release: menu navigation must keep the next page's own scroll position.

## Phase 6G interaction constraints

Keep Resume link rectangles stable while the backdrop scales. Contain temporary doubled glyphs at the full case hero boundary. Center narrow booking buttons in layout and allow the title to reflow on font failure. Measure sticky release from layout height before transforms. Compare Playground velocities using actual event intervals and record frame cadence separately. See [motion evidence and limits](migration/PHASE-6G-REPORT.md).
