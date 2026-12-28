# Phase 7B — Cursor, touch and device interactions

Status: implemented on 2026-12-28, conditionally approved under D084 and finally approved under D085 with its closure batch (section 14). Committed as "feat: refine cursor and device interactions" on `migration/framer-to-nextjs`. Phase 7C has not started.

Base: `76fa324` (Phase 7A, D083) on `migration/framer-to-nextjs`.

All results are browser emulation: Playwright Chromium, Firefox and WebKit on Windows, with emulated viewport size, device scale, touch, CPU throttling and media settings. **No physical device was tested.** Every device check in section 8 is pending.

## Summary

- **Cursor.** The original's pointer dot covers the whole homepage. The local one, built in Phase 6B, only listened inside the Hero and sat under the header, the bottom blur, the loader and the menu. It is now a reusable `PointerDot` component that matches the original's scope, stacking and fades. Mouse only; no React updates and no animation loop of its own.
- **Keyboard scrolling after a wheel gesture.** For about 2.2–2.4 seconds after a mouse-wheel scroll, Lenis re-applied its smoothed position every frame. End, Home, PageDown, Space, the arrows, Tab focus scrolling and scrollbar drags were swallowed on every route that uses Lenis smooth scrolling. The provider now stops only that remaining glide when one of those inputs arrives. Lerp .0775, the single GSAP ticker and wheel smoothing are unchanged.
- **Touch.** Two Resume hover states (work cards and contact action cards) stuck after a tap; the original ignores taps on those. They now apply to fine pointers only. Every other audited touch interaction already matched the original, including the approved Book a call sequence.
- **Viewports and safe areas.** No confirmed defect. Hero, Showreel and listing heights already use `svh`; there is no `viewport-fit=cover`, so iOS keeps fixed elements inside the safe area; pinch zoom is unrestricted. Playground's `100vh` is deferred to 7C.
- **Resume work-card arrow (closure batch).** The arrow now rests pointing right and turns counter-clockwise to up-right on hover and focus over .3s, matching the source (section 14).
- **Performance.** No confirmed bottleneck. On a GPU desktop and an emulated phone at 4× CPU throttling, every scenario holds 16.7ms median frames. The only long task is the first menu open under throttling (one dropped frame). Recorded for device verification, not optimized.

## 1. Original cursor audit

Measured live on https://katepearzel.framer.website/ in Chromium at 1440 × 900 (plus 1024, 390 and touch contexts) on 2026-12-28.

| Property | Original | Local before (6B) | Local after |
| --- | --- | --- | --- |
| Element | Framer cursor component, `position: fixed`, `z-index: 13`, `pointer-events: none` | Fixed div, `z-index: 8` | Fixed `popover="manual"` element in the top layer (`z-index: 12` fallback), `pointer-events: none`, `aria-hidden` |
| Size, colour, opacity | 16 × 16px circle, `#7c7c7c`, opacity 1, normal blending | Same | Same |
| Position | Pointer minus (9, 11) | Same | Same |
| Tracking | Direct, no easing; Framer renders it 1–2 frames after the event | Direct, same frame | Direct, same frame (D079: don't reproduce Framer runtime latency) |
| Fade | In about .19–.24s, out about .24s, ease-out both ways | .2s in, the same curve reversed out | .24s each way, sampled ease-out (0, .44, .78, .98, 1) |
| Scope | Whole homepage: Hero, every lower section, header, footer | Hero only; hidden over the header and below the Hero | Whole homepage |
| Hover variants | None over links, buttons, Book a call, images, video, headings, text | None | None |
| Light and dark backgrounds | Same grey everywhere, no blend mode | Same | Same |
| Native cursor | Kept (`auto`, `pointer` over links, I-beam over text) | Kept | Kept |
| Header and bottom blur | Dot above both (z 13 over z 9) | Under both (z 8) | Above both |
| Loader | Above the loader (z 10) | Under it (z 11) | Above it |
| Open menu | Drawn above the menu panel | Under the modal dialog | Above it: the popover is re-raised when a dialog opens |
| Leaving the viewport, window blur | Fades out; returns on the next move | Fades out on Hero leave and window blur | Fades out on document leave, window blur or tab hide |
| Embedded iframes | Disappears over the Showreel video iframe (the player takes the pointer events) | No iframes locally | Hides when the pointer enters any iframe (same rule) |
| Scrolling with a still mouse | Stays at the same viewport position | Same | Same |
| Text inputs and selection | No inputs on the homepage; selection unaffected | — | Drag-selection verified through the dot |
| Other routes | Absent on all 19 other routes (checked /work, /contact, /resume, /playground, a case study and a work detail) | Absent | Absent |
| Route change | Stays during the ~0.7s page exit, then unmounts; back restores it | Unmounts at once | Unmounts at once (no artificial page transition) |
| Touch devices | Not rendered | Not shown | Not rendered (`display: none`; no listeners) |
| Hybrid devices | — | Mouse only, gated on a primary fine pointer | Enabled when any fine, hover-capable pointer exists; touch and pen input hide it |
| Reduced motion | Still shown | Hidden | Hidden (retained approved 6B behavior; see section 6) |

## 2. Cursor implementation

`src/components/ui/pointer-dot.tsx` is a small client component mounted once by the homepage (`src/app/page.tsx`), matching the original's homepage-only scope. It can be mounted on any route.

- **Lifecycle.** `useGSAP` with `gsap.matchMedia("(prefers-reduced-motion: no-preference) and (any-hover: hover) and (any-pointer: fine)")`. Leaving that media state, unmounting or navigating removes every listener, disconnects the dialog observer, closes the popover and kills its tweens.
- **Movement.** Passive `pointermove`/`pointerdown` listeners on `window` write `x`/`y` through `gsap.quickSetter`. No React state, no `requestAnimationFrame` loop of its own, no second ticker. Only the fade is a GSAP tween, and it runs only on show or hide.
- **Pointer types.** Only `pointerType === "mouse"` moves the dot. Touch or pen input hides it, so a hybrid laptop never leaves a dot stranded where the mouse last was.
- **Hiding.** `pointerout` with no related target (left the document or entered an iframe), window `blur` and `visibilitychange`.
- **Stacking.** The dot is a manual popover, so it renders in the top layer above the fixed header, blur, loader and menu. A `MutationObserver` on `open` attributes re-raises it when a dialog opens, since a dialog opened later would otherwise sit above it. Without popover support it is a fixed element at `z-index: 12`, above everything except the native modal menu.
- **Removed.** The Hero-only `follow()` in `home-motion.tsx` and the `.hero-pointer` styles in `home.css`. The fade curve is `pointerFade` in `motion-curves.ts`.

Verified locally against the original: same size, colour, offset, page-wide coverage at every scroll depth, header and blur stacking (pixel-identical crop over the header), leave/blur/re-entry and absence on other routes. Firefox and WebKit render the same top-layer behavior.

## 3. Touch and hover interactions

Each interaction was tapped in Chromium touch emulation (390 × 844, DPR 3, `isMobile`) on the original and locally, comparing computed styles before and after the tap. Emulated Chromium keeps `:hover` after a tap the way Android and iOS do, so a sticky state shows up in the comparison.

| Interaction | Original after one tap | Local before | Local after |
| --- | --- | --- | --- |
| Book a call (homepage Contact) | Phone Start State, then Phone End State | Start, then End | Unchanged: matches the source; approved sticky End state (D079) |
| Footer tiles (disc rotation, blur) | No rotation | No rotation (hover gated) | Unchanged |
| Rolling labels (header GET IN TOUCH, menu links) | — | Gated to fine pointers | Unchanged |
| Listing and case-study cards | — | Gated (`hover: hover` and `pointer: fine`) | Unchanged |
| Recent works previews, Work history notes, Services/Tech stack links | — | Gated, desktop widths only | Unchanged |
| Contact page actions | — | Gated | Unchanged |
| Resume copy email | Text turns dark | Text turns dark | Unchanged: matches |
| Resume Stack links, View all, Visit my portfolio | Turn blue | Turn blue (link hover) | Unchanged: matches |
| **Resume work cards** | **No change** | **Blue fill and rotated arrow stuck** | **No change on touch** |
| **Resume contact action cards** | **No change** | **Grey inset outline stuck** | **No change on touch** |
| Resume section menu | No change | No change | Unchanged |

The two corrected hovers now sit behind `@media (hover: hover) and (pointer: fine)` with unchanged specificity. Keyboard `:focus-visible` keeps the same states, and desktop mouse hover is identical.

**Second-tap risk.** iOS Safari can treat a first tap as hover when a `mouseover` handler visibly changes content. Book a call reacts to the emulated `mouseenter` and swaps its label and portrait layers, exactly like the source's tap variant. Emulation cannot reproduce Safari's content-change heuristic, so whether one tap navigates on a real iPhone is on the device checklist. It was not changed, to preserve the approved behavior.

## 4. Mobile navigation and scrolling

Existing coverage (Phases 4E–7A) already verifies menu focus trapping, Escape, focus restoration, reduced motion, same-page anchors, Resume anchors, cross-route history and scroll restoration, nested native scrolling and Lenis/ScrollTrigger synchronization. Phase 7B adds:

- **Touch scroll lock.** Swiping on the open menu leaves the page exactly where it was (`overflow: hidden` on the root, Lenis stopped). Closing restores the position, the root overflow and focus on the trigger.
- **Rotation.** Rotating to landscape with the menu open keeps the close control visible. The 500px panel scrolls natively (`overscroll-behavior: contain`) while the page stays put, with no horizontal overflow.
- **Rapid taps.** Seven taps 90ms apart on the overlapping trigger and close control always settle into a consistent state: an open dialog with the lock held and Lenis stopped, or a closed dialog with both released. Touch scrolling works afterwards.
- **Touch scrolling.** Lenis keeps `syncTouch: false`, so phones use native touch scrolling and momentum, with no desktop smoothing forced on them.

**Corrected: inputs swallowed after a wheel gesture.** With lerp .0775, Lenis keeps gliding for about 2.2–2.4 seconds after the last wheel event. While gliding, it re-applies its own position on every frame, so any other scroll was reverted:

| 2.4s after three wheel notches | Before | After |
| --- | --- | --- |
| End (on / and /work) | Stays at the glide target (1,440 of 19,739 / 7,539) | Reaches the bottom |
| Home | Stays (1,720) | Reaches the top |
| PageDown, Space | Stays (1,720) | Moves one page (about 2,447) |
| Tab to an off-screen link | Focus scrolled away again | Focused link stays in view |
| Scrollbar press | Fights the drag until the glide ends | Takes over at once |

The provider now calls Lenis's documented `reset()` ("stop the current scroll animation where it is and sync Lenis to the page") when, during a glide only, one of these happens: PageUp, PageDown, Home, End, Space, ArrowUp, ArrowDown or Tab is pressed outside an editable field, or the primary pointer goes down on the page scrollbar. Space on a button or `summary` is ignored, since it activates them instead of scrolling. Wheel smoothing, lerp, the ticker, anchors and reduced motion are unchanged. The original uses native scrolling, so this restores source behavior.

**Recorded, not changed.** In Chromium emulation, rotating to landscape with the menu open, scrolling the panel and rotating back moved the reading position underneath (485 → 731px) once the menu closed. Rotation alone, or panel scrolling alone, keeps it exact. Restoring the pre-lock position on release would overwrite the new page's position after menu navigation and undo legitimate scroll anchoring after rotation, so it is on the device checklist instead.

## 5. Dynamic viewports and safe areas

| Area | Finding | Action |
| --- | --- | --- |
| Hero | `height: 100svh; min-height: 630px` (D083). `svh` ignores toolbar expansion, so the Hero does not jump when the toolbar hides. Verified at 390 × 664/745/844, 844 × 390 and 1024 × 600 | None |
| Showreel, Work history, listing frames | `svh`-based (30, 50, 69.1, 100, 200svh) | None |
| Fixed header | `top: 20px` on the layout viewport; stays at 20 after scrolling at every tested height | None |
| Bottom-edge blur | `position: fixed; bottom: 0`; follows the visible bottom edge at every tested height | None |
| Mobile menu | `position: fixed; inset: 0` dialog; panel scrolls natively. `.menu-details` uses `calc(50vh − 430.8px)`, which only adds space above the details on viewports taller than about 860px; content stays reachable | None; check on a tall iPhone |
| Safe areas | No `viewport-fit=cover`, so iOS insets the layout viewport and fixed elements stay clear of the notch and home indicator. No `env(safe-area-inset-*)` is needed | None; verify in landscape on a notched iPhone |
| Pinch zoom | Viewport meta is `width=device-width, initial-scale=1`; no `maximum-scale` or `user-scalable` | None (asserted in the spec) |
| Landscape text inflation | Tailwind preflight sets `text-size-adjust: 100%` without blocking zoom | None |
| System text size | Browser zoom and text enlargement were covered in 7A; the enlarged-text clipping stays in Phase 8 | None |
| Playground | `height: 100vh` (= the large viewport on iOS), so its lower edge can sit under the toolbar | Deferred to 7C |

Desktop engines report `svh`, `lvh`, `dvh` and `vh` as the same value, so toolbar behavior was approximated by resizing the height. Real toolbar expansion and collapse is pending on devices.

## 6. Intentional deviations

- **Reduced motion hides the dot.** The original still shows it. Kept hidden by owner decision (D084), so reduced-motion visitors see only the native cursor.
- **No Framer latency.** The dot follows on the same frame as the pointer event; the original lags one or two frames (D079).
- **Route exit.** The original keeps the dot through its ~0.7s page exit. Local has no artificial page transition, so the dot leaves with the page.
- **Back navigation.** The original shows the dot immediately at its last position after Back. Locally it appears on the next pointer move.

## 7. Performance

Production build of this branch (isolated copy), Chromium headless. "GPU" runs use the host NVIDIA RTX 3070 Ti through ANGLE/D3D11. "Software" uses SwiftShader. The 4× profile is CPU throttling on this desktop, **not** a real mid-range Android. Frame times come from `requestAnimationFrame` intervals; long tasks from the Long Tasks API; script, layout and style from Chromium performance metrics, per second of wall time.

Values are the after build; "before" is the committed `76fa324` build profiled back to back in the same session.

| Scenario | Profile | Median / p95 / max frame (ms) | Frames > 50ms | Long tasks | Script ms/s after (before) | Style + layout ms/s |
| --- | --- | --- | --- | --- | --- | --- |
| Hero idle (canvas, grain, blur) | Desktop GPU | 16.7 / 16.7 / 16.8 | 0 | 0 | 23 (23) | 0 |
| Mouse moving 3s over the homepage | Desktop GPU | 16.7 / 16.7 / 16.8 | 0 | 0 | 29 (29) | 2 |
| Wheel scroll through the homepage, first pass | Desktop GPU | 16.7 / 16.8 / 183 | 7–8 | 0 | 12–13 (12–13) | 10 |
| CTA ticker and footer idle | Desktop GPU | 16.7 / 16.7 / 16.8 | 0 | 0 | 2 (2) | 2 |
| Menu open/close ×3 | Desktop GPU | 16.7 / 16.8 / 16.8 | 0 | 0 | 27 (25) | 6 |
| /case-study scroll | Desktop GPU | 16.7 / 16.7 / 16.8 | 0 | 0 | 6 (5) | 2 |
| Hero idle | Phone 390 × 844, DPR 3, 4× CPU | 16.7 / 16.8 / 16.8 | 0 | 0 | 65–66 (65–66) | 0 |
| Touch scroll through the homepage | Phone, 4× CPU | 16.7 / 16.8 / 16.8 | 0 | 0 | 68–71 (61) | 0 |
| CTA ticker idle | Phone, 4× CPU | 16.7 / 16.8 / 16.8 | 0 | 0 | 10 (6) | 7 |
| Menu open/close ×3 | Phone, 4× CPU | 16.7 / 16.8 / 83 | 1 | 1 (81–86ms) | 69–70 (68–80) | 31 |
| /case-study touch scroll | Phone, 4× CPU | 16.7 / 16.7 / 16.8 | 0 | 0 | 14 (7) | 0 |
| Hero idle | Desktop software (SwiftShader) | 50 / 50 / 67 | 9 | 0 | 8 | 0 |

Small differences between runs (a few ms/s of script) appeared across sessions on both builds; profiled back to back, before and after were the same within that noise.

- **No confirmed bottleneck.** Every GPU scenario holds 16.7ms median and p95 frames, including the Hero canvas, grain, bottom blur, CTA ticker, scroll-scrubbed sections, menu and cursor.
- **First wheel scroll on desktop.** A handful of frames over 50ms during the first pass only, with no long tasks; a second pass had none. This is first-paint and decode work, not script.
- **Menu open at 4×.** One long task (about 83–92ms) on the first open: native `showModal` style and layout (about 56ms) and the React render. That is one dropped frame at the start of the 0.8s fade. It is listed for the device check rather than optimized.
- **Hero canvas.** The field draw costs under 1ms per frame at 4× and keeps running under the open menu. Not a bottleneck.
- **Cursor.** Continuous mouse movement adds about 6ms of script per second over Hero idle, with no long tasks and identical cost before and after (now page-wide instead of Hero-only). Each event writes one transform; no layout. On touch-only profiles the dot attaches no listeners.
- **Software rendering.** SwiftShader runs the Hero and scrolling at about 20fps, the CPU `backdrop-filter` and canvas cost documented in 6H. The original slows the same way under the same renderer. Not representative of real hardware.

## 8. Physical-device checklist (all pending)

No device was available in this session. Every check below is **pending**; browser emulation does not count as device verification. Run them on the owner's devices and record the results in Phase 7C.

**Priority order (D084)**
1. iPhone Safari: Book a call activates and navigates with one tap.
2. Menu rotation: open the menu, rotate, scroll the panel, rotate back, close; record whether the reading position moved (about 250px in emulation).
3. Native touch scrolling and momentum on iPhone and Android.
4. Mobile toolbar expansion and collapse.
5. Landscape safe areas on a notched iPhone.
6. Pinch zoom on every route.
7. Mid-range Android animation performance (Hero canvas, scroll sections, menu opening).
8. Hybrid mouse and touchscreen cursor behavior.

**Access over the trusted local network (owner action; nothing here was changed).** On the Windows PC, find its private IPv4 address (`ipconfig`, for example 192.168.1.20). Start the isolated production build bound to that address only, for example `npm.cmd run start -- --hostname 192.168.1.20 --port 3200` in the build copy, and open `http://192.168.1.20:3200/` on a device on the same Wi-Fi. If Windows asks about network access for Node.js, allow **private networks only**. Stop the server afterwards. No tunnels, public exposure or firewall rule changes.

**iPhone Safari (notched model preferred)**
- [ ] Homepage loads; Hero statement visible in portrait and landscape; no horizontal scrolling on any route.
- [ ] Toolbar collapse and expansion while scrolling: no Hero jump, header stays at 20px, bottom blur follows the bottom edge, no gap under it.
- [ ] Landscape: header, menu close control and blur clear of the notch and home indicator.
- [ ] Menu: one tap opens, page does not scroll behind it, panel scrolls in landscape, close restores the position and focus.
- [ ] Rotate with the menu open, scroll the panel, rotate back, close: note whether the page position moved (section 4).
- [ ] Book a call: one tap shows the Start/End sequence **and** navigates (no second tap needed).
- [ ] Resume: tapping a work card or contact card leaves no blue fill or outline after returning.
- [ ] Pinch zoom works on every route; Settings → Safari text size changes do not break the header or menu.
- [ ] No dot appears anywhere.

**Android Chrome (mid-range, about 360px CSS width preferred)**
- [ ] The same checks as iPhone where applicable, plus Chrome's text scaling (Accessibility → Text scaling).
- [ ] Scrolling smoothness on the homepage (Hero canvas, Showreel, Recent works, Services, Testimonials, CTA ticker) and /work; note any visible stutter.
- [ ] Menu open: any visible hitch at the start of the fade (section 7).
- [ ] Back and forward between Home, Work and a project page restore the position.

**Tablet (iPad or Android, portrait and landscape)**
- [ ] Tablet header (810–1199px) and the 1200px desktop switch in landscape.
- [ ] Touch: no stuck hover states; menu and anchors as above.
- [ ] iPad with a trackpad or mouse: the dot appears and follows; touching the screen hides it.

**Desktop mouse and trackpad (Windows and macOS)**
- [ ] Dot follows the pointer on the whole homepage, above the header, blur and open menu; it disappears when the pointer leaves the window and returns on re-entry.
- [ ] Trackpad and wheel scrolling feel unchanged; End, Space, PageDown and Tab work right after a scroll.
- [ ] Dragging the scrollbar right after a wheel scroll follows the drag at once.
- [ ] Reduced motion (OS setting): no dot, native scrolling.

**Hybrid touchscreen laptop (if available)**
- [ ] Mouse shows the dot; touching the screen hides it; using the mouse again brings it back.
- [ ] Taps on Resume cards and footer tiles: whether hover states stick (media queries cannot tell a touch tap from a mouse on these devices).

## 9. Before and after evidence

Local comparison gallery (Git-ignored): `docs/migration/evidence/phase-7b/index.html`. It shows the original, the committed `76fa324` build and this branch side by side for the cursor over the header, a lower section and the open menu, and the two Resume cards after a tap, with the keyboard-glide measurements.

## 10. Validation (first pass, superseded by section 14)

| Check | Result |
| --- | --- |
| TypeScript, ESLint | Pass (exit 0) |
| Isolated production build | Pass (BUILD_ID `Bg73gGSZmlcgy_LOPWsuk`) |
| Phase 7B spec, development, 3 engines | 19 passed, 2 skipped (the Chromium-only CDP touch-menu test in Firefox and WebKit) |
| Phase 7B spec, production, 3 engines, repeated 3× | 57 passed, 6 skipped |
| Full development suite, 3 engines (606 tests) | 596 passed, 9 skipped, 1 failed: Firefox `home-phase-4e` "responsive transitions…" read the document as 1728px right after resizing to 1729px. It passed 12 of 12 repeats in isolation; recorded with the Phase 9 Firefox risk |
| Full production suite, 3 engines (606 tests) | 569 passed, 36 skipped, 1 failed: the new WebKit reduced-motion test moved the mouse before the media-change event arrived. The test now waits for the dot's popover to open (which happens as the listeners attach); it then passed 10 of 10 in WebKit development and every production repeat above |
| Phase 7A responsive spec | Included in both full suites: all pass in all engines |
| Visual suite (Chromium) | 225 passed, 27 skipped (opt-in pixel cases); unchanged from 7A |
| Original reference integrity | 567 of 567 screenshot-manifest and 54 of 54 supplementary references match their recorded size and SHA-256; none tracked or changed |
| Lenis contract | Lerp .0775, one provider, one GSAP ticker, `syncTouch: false`: unchanged (provider-contract spec passes in all engines) |

Housekeeping: the isolated build copy had lost most of its `node_modules` to a temp cleanup since Phase 7A; it was restored by copying the repository's installed packages (no network install) and rebuilt. A second scratch copy built from `76fa324` provided the before captures and back-to-back profiles. The root `.next` was not rebuilt.

Tolerances and existing assertions are unchanged except the Phase 6B pointer assertion, which encoded the Hero-only scope (section 2). No retries were added. The full suites were run once each; the two isolated failures are reported as found.

## 11. Files changed

- `src/components/ui/pointer-dot.tsx` (new): reusable pointer dot.
- `src/app/page.tsx`: mounts it on the homepage.
- `src/components/home/home-motion.tsx`, `src/app/home.css`: removed the Hero-only follower.
- `src/styles/components.css`: `.pointer-dot` styles.
- `src/lib/animation/motion-curves.ts`: `pointerFade`.
- `src/components/providers/smooth-scroll-provider.tsx`: glide interruption for keys, Tab and the scrollbar.
- `src/app/resume/resume.css`: fine-pointer gating for work and action card hovers; the work-card arrow's resting orientation, turn and timing (closure batch).
- `tests/e2e/phase-7b.spec.ts` (new); `tests/e2e/phase-6b-home.spec.ts` (page-wide dot: the dot now stays visible over the header, as in the source).
- Documentation: this report, the decision log (D084), progress, roadmap, animation guidelines, testing guidelines, component inventory and CLAUDE.md.

## 12. Remaining risks

- **All device behavior is unverified**: toolbars, safe areas, Safari's tap heuristics, real touch momentum, hybrid laptops and mid-range Android performance (section 8).
- **Book a call on iOS** may need two taps if Safari treats the variant change as hover content (same mechanism as the source).
- **Rotation with a scrolled menu panel** can move the reading position in Chromium emulation.
- **Hybrid laptops** apply CSS hover on touch taps, because media queries can't tell the input apart.
- **Reduced-motion dot**: an intentional deviation approved under D084.
- **Resume work-card arrow glyph**: orientation, turn, timing, box and alignment now match; the glyph shape differs slightly (the source uses the third-party Phosphor ArrowUpRight icon with rounded caps and a shorter head). Matching it needs an asset approval.
- **Carried forward**: enlarged-text clipping (Phase 8), the isolated Firefox failure (Phase 9; no new evidence on its cause, plus one new resize-timing failure in `home-phase-4e`, 1 in 13 runs), Playground viewport and gestures (7C), media, rights, fonts and the 15 original videos.
- **External reference backup**: still planned and not created. No destination has been approved, so none was used.

## 13. Recommended Phase 7C scope

1. Playground: `100vh` → a toolbar-safe height, touch drag and inertia, pinch, orientation and nested gesture conflicts with Lenis.
2. Results of the section 8 device checklist, with fixes for anything confirmed: Book a call on iOS (D084: unchanged until then) and the ~250px rotation shift.
3. If a device shows the menu-open hitch: lighter first-open work for the dialog (the emulated dropped frame is accepted under D084).
4. Optionally, an asset decision on the Phosphor arrow glyph.
5. Re-run the Phase 7A and 7B specs after any change.

## 14. Closure batch (D084)

### Owner decisions

Recorded under D084 (2026-12-28), preserving D079–D083:
- Retain the homepage-wide pointer dot, hidden under reduced motion.
- Approve the Lenis keyboard, Tab and scrollbar correction and the Resume touch-hover correction.
- Keep the Book a call tap animation until physical-device testing shows whether a correction is needed.
- Defer the ~250px rotation shift to device verification in Phase 7C.
- Accept the single dropped frame on the first menu opening under CPU throttling.
- Carry the Firefox 1px resize failure into Phase 9 with the existing Firefox risk.
- Keep Playground viewport and gestures in Phase 7C.

### Resume work-card arrow

Measured on the original and local `/resume` (first card, IEMOP) at 1440 × 900 in Chromium, with mouse, keyboard focus, touch taps and reduced motion.

| Property | Original | Local before | Local after |
| --- | --- | --- | --- |
| Icon | Phosphor ArrowUpRight (regular), 18 × 18px | In-house up-right arrow, 18 × 18px | Unchanged icon |
| Resting orientation | Rotated 45° clockwise: points right | 0°: points up-right | 45° clockwise: points right |
| Hover and focus orientation | 0°: up-right | −45°: straight up | 0°: up-right |
| Rotation direction | Counter-clockwise on enter, clockwise on leave | Counter-clockwise from up-right to up | Same as the original |
| Duration and easing | About .3s each way; fits cubic-bezier(.45, 0, .55, 1) within .5% of the turn | .45s ease-out | .3s cubic-bezier(.45, 0, .55, 1) |
| Box and alignment | 25.5px rotated box at (672.3, 535.9); centre on the title's centre line (548.6) | — | Identical box and centre |
| Colour | Grey (124) at rest, #0a0a0a on hover | Same | Same |
| Touch | A tap leaves it at rest | Hover gated in 7B | Stays at rest after a tap |
| Reduced motion | Same orientations | No turn at all | Same orientations, switched without animation |

Sampled turn on enter (ms after the first visible change): original 41.2°, 23.3°, 4.8° and 0° at about 47, 130, 213 and 280ms; local 40.8°, 22.5°, 4.2° and 0°. The leave turn mirrors it in both.

The fix reuses the existing icon and transition: the resting `rotate(45deg)` applies in every motion mode, hover (fine pointers only) and `:focus-visible` return it to `none`, and only the transition sits under `prefers-reduced-motion: no-preference`. No other icon or Resume layout changed. The remaining difference is the glyph drawing itself (rounded caps, shorter head in the source). Matching it would need the third-party Phosphor icon, which is not an approved asset, so it is reported instead of copied.

New test: "the Resume work-card arrow rests pointing right and turns up-right on hover and focus" (rest, hover, leave, transition value, focus outside WebKit, reduced motion), plus a resting-arrow assertion after the touch tap.

### WebKit reduced-motion timing correction

The production failure came from moving the mouse before WebKit delivered the reduced-motion media change. The test now waits with `expect.poll` until the dot is `:popover-open`, which `PointerDot` sets in the same call that attaches its pointer listeners. It is an observable readiness condition, not a fixed delay; no assertion or tolerance changed.

### Firefox risk

`home-phase-4e` "responsive transitions keep headings and media inside their intended layout" read `scrollWidth` as 1728 immediately after `setViewportSize(1729)` once in the earlier full development run, then passed 12 of 12 isolated repetitions. The page was narrower than the viewport, not wider: a layout read before the resize settled, not an overflow. It joins the D082 Firefox risk (one undiagnosed `phase-5c` font-request failure in 192 runs) for Phase 9. No retries or waits were added.

### Final regression validation

Run once each against the exact implementation and test files proposed for the checkpoint (isolated build verified file-for-file identical to the working tree). No retries, no added waits, no changed tolerances.

| Check | Result |
| --- | --- |
| TypeScript, ESLint | Pass (exit 0) |
| Isolated production build | Pass (BUILD_ID `2PPC4w1GAkw4-zVrUp7yH`) |
| Full development suite, Chromium, Firefox and WebKit (609 tests) | **600 passed, 9 skipped, 0 failed** |
| Full production suite, all three engines (609 tests) | **573 passed, 36 skipped, 0 failed** |
| Phase 7B spec (8 tests per engine), in both suites | 22 passed, 2 skipped (the Chromium-only CDP touch-menu test in Firefox and WebKit), 0 failed |
| Phase 7A responsive spec (35 tests per engine), in both suites | 105 passed, 0 failed |
| Visual suite, Chromium (including the Resume work cards) | 225 passed, 27 skipped (opt-in pixel cases), 0 failed |
| Protected reference integrity | 567 of 567 screenshot-manifest and 54 of 54 supplementary references match their recorded size and SHA-256; none tracked or changed |

Skips are the existing engine- and mode-specific cases (development-only and touch-only tests in production, Chromium CDP gestures in other engines). Neither intermittent failure recurred, so no failure artifacts needed retaining; the run outputs are in `test-results/7b-final-dev` and `test-results/7b-final-prod` (Git-ignored). The earlier results in section 10 are superseded by this table.

## 15. Final approval and checkpoint (D085)

- **Approved:** all Phase 7B implementations, the closure batch and the final validation results in section 14.
- **Arrow:** the corrected orientation, turn, timing and input behavior are approved. The in-house drawing stays for now; exact Phosphor matching is deferred to the asset and licensing review, with no new icon dependency.
- **Reduced motion:** the pointer dot stays hidden.
- **Pending:** every physical-device check in section 8, for Phase 7C.
- **Phase 9 risks:** both intermittent Firefox failures stay open (the D082 `phase-5c` font request and the `home-phase-4e` 1px resize read), although neither recurred in final validation.
- **Validation reuse:** the implementation and test files were byte-identical to the validated build (`2PPC4w1GAkw4-zVrUp7yH`) at checkpoint time, so the section 14 results were reused without rerunning the suites. Protected (567 of 567) and supplementary (54 of 54) references were re-verified.
- **External reference backup:** still planned and not created; no destination has been approved.
