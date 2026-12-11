# Animation Guidelines

Phase 2 establishes lifecycle infrastructure only. Final motion, Lenis feel and exact visual parity remain Phase 6 work.

## Registration and React

The provider owns non-GSAP Lenis resources with an explicit React effect; useGSAP owns scoped GSAP work. Keep context/hook exports separate from the provider component for Fast Refresh. Import the scrolling hook from src/hooks/use-smooth-scroll.ts.

Import gsap, ScrollTrigger and useGSAP from src/lib/animation/gsap.ts in Client Components. Browser-only registration is centralized; SSR must not construct Lenis, touch document/window, or create timelines. ScrollTrigger is part of GSAP, not a separate npm package. @gsap/react is installed and used by the provider.

For section effects, useGSAP with a ref scope owns animations created inside the callback. Use dependencies and revertOnUpdate for changing geometry/data. Wrap later event-created animations in contextSafe. Return explicit cleanup for native listeners, observers and non-GSAP resources. Context reversion handles owned timelines/ScrollTriggers; never kill all application triggers from one section.

## Scrolling ownership

One root provider owns one Lenis instance and one GSAP ticker callback; autoRaf is false. GSAP supplies seconds and Lenis receives milliseconds. Lenis scroll events invoke ScrollTrigger.update. Cleanup removes the ticker and listener, destroys the instance, and removes preference/history listeners. No module-scoped Lenis singleton survives remounts. React Strict Mode/Fast Refresh must leave one active instance.

Provisional options: lerp 0.1, wheelMultiplier 1, smoothWheel true, syncTouch false, vertical orientation/gesture orientation, autoResize true, anchors true, stopInertiaOnNavigate true, respectReducedMotion true. Automatic nested Lenis adoption is disabled. GSAP lag smoothing is disabled as a deliberate app-wide timing policy; this is not source calibration.

Reduced motion destroys smoothing and leaves native scrolling. Changes are observed live. Native touch and keyboard input are preserved. Essential content is visible before hydration and stays visible if animation initialization fails.

## Integration contracts

Use useSmoothScroll().scrollTo for future coordinated programmatic scrolling; it falls back to instant native scrolling. Native anchors work without JavaScript, while Lenis anchors handle enhanced same-page travel. Fixed-header offsets and focus ownership must be added/tested with the actual navigation; do not assume final anchor accessibility is complete.

Next/browser retain route and history scroll ownership. The provider resets stale Lenis inertia and refreshes geometry on pathname changes, pageshow and popstate; it does not force every route to top or set manual history restoration. Exact multi-route restoration remains a later integration test once those pages exist.

Use data-native-scroll or data-lenis-prevent for nested controls, overlays and playground gesture regions. Horizontal interactions stay native; do not add another global smooth scrolling library. lock() returns an idempotent release function with reference-counted ownership for overlapping overlays. Release on component cleanup. Overlay focus containment/Escape/inert behavior belongs to the future accessible overlay component.

Keep the native window scroll root; avoid transformed wrapper ancestors that break sticky/fixed elements. CSS sticky is preferred when evidence supports it; do not turn every sticky element into ScrollTrigger pinning. refresh() coordinates resize and ScrollTrigger recalculation after fonts/media change.

## Responsive, performance and calibration

Use gsap.matchMedia and measured 810/1200/1728 boundaries for later effects; revert responsive contexts. Prefer transform/opacity, reserve media dimensions, batch refreshes, and avoid independent section RAF loops. Do not hide required text with permanent opacity:0 CSS. Progressive enhancement should fail to readable static content.

The 16 motion families have zero fully exact authored specifications. Phase 6 compares controlled wheel/scroll samples, timings, keyframes, viewport states and reference recordings, then documents accepted tolerances and approved deviations. Real touch, sticky/pinning, overlays and final responsive/browser performance remain Phases 7/9 gates.

API sources reviewed against installed versions: [Lenis](https://github.com/darkroomengineering/lenis), [GSAP React](https://gsap.com/resources/React/) and [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/). Implementation choices above are project decisions; no exact source parity is claimed.

Fast Refresh was verified through page edits and provider enabled-configuration changes without a document reload or duplicate window wheel listeners. Imperative option edits still need an explicit dependency/remount or a reload when verifying new settings; do not infer that every callback-only edit reapplies an existing engine configuration.

## Final review evidence and limits
Phase 2 final smoke tests passed with Strict Mode enabled. Single-instance ownership, autoRaf=false, seconds-to-milliseconds conversion and cleanup are confirmed by code review; repeated preference cycling and the earlier same-document Fast Refresh probe show no duplicate wheel listeners. This is scoped evidence, not exhaustive instrumentation of every lifecycle or animation frame. Keyboard/reduced-motion/anchors/nested scrolling and no-JavaScript content passed in all three engines. syncTouch=false preserves native touch by configuration; physical-device touch is not yet tested. The initialization catch path keeps content visible by construction, but constructor-failure injection has not been executed. No hydration errors were observed. Full restoration, horizontal/sticky/pinned interactions, overlay focus and exact parity/calibration remain later work. See [closure](migration/PHASE-2-CLOSURE.md).

The Phase 3 menu uses a native dialog and the provider's reference-counted lock. The panel uses native nested scrolling. Escape and the close button release the lock and restore focus. The basic menu uses CSS states. Source transitions, footer tile motion, ticker, custom cursor and scrolling calibration remain future motion work.
