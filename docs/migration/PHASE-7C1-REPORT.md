# Phase 7C.1 — Playground and automated responsive QA

Status: implemented on 2026-12-28 and approved under D086 (section 12). Committed as "fix: refine playground gestures and dynamic viewport behavior" on `migration/framer-to-nextjs`. Phase 7 is not closed; Phase 7C.2 (device results, fixes and the final Phase 7 regression suite) awaits physical-device testing.

Base: `cc551b58729c8e1c8f8d0d8d4153d86d8807730d` (Phase 7B, D085) on `migration/framer-to-nextjs`.

All results are browser emulation: Playwright Chromium, Firefox and WebKit on Windows, with emulated viewport size, device scale, touch and media settings. **No physical device was tested.** Desktop engines resolve `vh`, `svh`, `lvh` and `dvh` to the same height and have no mobile toolbar, so toolbar behavior is reasoned from the CSS specification and left to the device checklist (section 8).

## Summary

| Area | Finding | Change |
| --- | --- | --- |
| Playground viewport | Local geometry equals the original at all 23 tested sizes, from 320 × 480 to 3440 × 1440, including short and landscape windows. Both use `100vh`, which phones resolve to the *large* viewport: with the toolbar shown, the canvas runs under it and the page can scroll by the toolbar height | `100dvh` with a `100vh` fallback, scoped to the Playground. Identical on desktop (0 of 23 sizes changed) |
| Pinch zoom | The original and local canvas both use `touch-action: none`, so a two-finger pinch over the canvas (everything below the 75px header strip) never zooms the page | `touch-action: pinch-zoom`. One finger still pans; two fingers zoom and cancel the drag |
| Gestures and inertia | Mouse, touch, wheel, trackpad, keyboard, buttons, capture, cancellation, orientation and cleanup audited. Release inertia matches the Phase 6F calibration | None (6F preserved) |
| Text selection | WebKit selects text when a mouse drag leaves the canvas (the original selects its header text the same way). Chromium and Firefox never select | Selection is blocked only while a field drag is active |
| Menu rotation shift (7B) | Root cause found: Chromium's mobile rotation anchor hit-tests the open menu panel and moves the locked page | The scroll lock restores the locked position after resizes |
| Book a call, toolbar, safe areas, hybrid pointers, first menu frame | Not reproducible in emulation, or unchanged | None; carried to 7C.2 |

## 1. Original versus local Playground

Sources: the original (https://katepearzel.framer.website/playground), the [Phase 5E](PHASE-5E-REPORT.md) structure, the [Phase 6F](PHASE-6F-REPORT.md) motion calibration and the [animation guidelines](../ANIMATION-GUIDELINES.md).

| Behavior | Original | Local before | Local now |
| --- | --- | --- | --- |
| Page height | `main` `height: 100vh`, `overflow: hidden` | `100vh`, `overflow: clip` | `100vh`, then `100dvh` where supported |
| Canvas | Starts 75px down, `100vh` tall, clipped by the page | Same | Same, `100dvh` |
| Field semantics | `role="region"`, `tabindex="0"`, no links | Same, plus an accessible name, instructions and a focus outline (5E) | Unchanged |
| `touch-action` | `none` | `none` | `pinch-zoom` |
| `user-select` | `none` | `none` | `none`, plus no selection during a drag |
| Mouse drag | Left button only, 1:1 target, 18% per frame toward it | Same (6F) | Unchanged |
| Middle or right button | No pan | No pan | Unchanged |
| Wheel (100, −500) | (−39.6, +47.5) | (−40, +48) | Unchanged |
| Shift+wheel, small trackpad deltas | (0, −40); (−23.8, −47.9) | (0, −40); (−24, −48) | Unchanged |
| Ctrl+wheel (trackpad pinch) | Pans the canvas *and* is not prevented, so the browser zooms too | Not handled: the browser zooms, the canvas stays | Unchanged |
| Arrow keys | Field is focusable but arrows do nothing | One tile pitch per press (5E enhancement) | Unchanged |
| Release over a header link | No navigation | No navigation | Unchanged |
| Two fingers | Ignored; no zoom | Second finger ignored; no zoom | Browser pinch zoom; the drag is cancelled |
| Edges | Endless in both directions, no bounce | Same | Unchanged |

## 2. Viewport findings

**Measured geometry.** Title box, page height, canvas box and document size were recorded on both sites at 1920 × 1080, 2560 × 1080, 3440 × 1440, 1440 × 900, 1440 × 600, 1366 × 500, 1280 × 720, 1024 × 768, 1024 × 1366, 1366 × 1024, 768 × 1024, 1024 × 600, 810 × 1080, 844 × 390, 932 × 430, 667 × 375, 390 × 844, 390 × 664, 430 × 932, 375 × 667, 360 × 640, 320 × 568 and 390 × 500. Every value matched within 0.1px. The title keeps its fixed 401px (≥ 810px) or 355px top on both sites, so in phone landscape it sits below the fold on the original too; it is decorative and behind the tiles, and is preserved.

**Units considered.**

| Option | Behavior on phones | Verdict |
| --- | --- | --- |
| `100vh` (original) | Resolves to the large viewport. With the toolbar shown, the bottom of the canvas (roughly the toolbar height) is hidden under it, and a drag on the header strip can scroll the page by that amount. The bottom blur sits at the visible edge, above canvas that continues underneath | Works, but the canvas and page do not match what is visible |
| `100svh` | Always the smallest viewport. When the toolbar collapses, a strip with no tiles appears below the canvas | Rejected |
| `100dvh` | Follows the visible viewport, so the page never exceeds it and cannot scroll. The canvas, blur and page edge stay together. Changes only when the visible viewport does (rotation or a toolbar change), which the existing ResizeObserver already handles | **Chosen**, with `100vh` declared first for older browsers |
| Script measurement (`visualViewport`) | Also follows pinch zoom, which would resize the canvas while zooming | Rejected |

**Dynamic resizing.** After panning two tiles, the window was resized through 390 × 764 (toolbar-sized), 390 × 844, 844 × 390, 932 × 430, 1024 × 1366, 1366 × 1024, 320 × 480 and 1920 × 1080 in Chromium, Firefox and WebKit. At every size the page equalled the viewport, the canvas stayed at 75px, the tiles covered the visible canvas, the pan offset was unchanged (−264, −264) and the document did not scroll. Firefox reports a fractional page height at some sizes (844.17px), identically with `vh`; it is pre-existing.

**Zoom.** Browser zoom changes the CSS viewport size, which the 23-size table covers. Pinch zoom is section 3. Neither site sets `viewport-fit=cover`, so the safe-area insets stay outside the layout (unchanged from 7B).

**Intentional deviation.** On phones, the canvas now ends at the visible bottom edge instead of continuing under the browser toolbar, and the page no longer scrolls by the toolbar height. Desktop is unchanged. Recorded for owner approval.

## 3. Gesture and inertia measurements

**Release inertia** (release travel ÷ velocity of the last pointer move, Chromium with GPU at 60 fps; the original's input pacing is slower because its page is heavier, so the ratio is the fair comparison):

| Input | Original | Local |
| --- | --- | --- |
| Mouse, 4 and 8px steps, hold 0 / 100 / 300 / 800ms before release | 326–394ms (mean ≈ 352) | 350ms in every case |
| Touch, horizontal, vertical and diagonal | 303–334ms | 350ms |

Holding still before release does not reduce the travel on either site; the last movement predicts the release, as 6F recorded. During a drag both close 18% of the remaining gap per frame (the original's samples show 0.82, with intermediate values from frame-phase alignment). Under frame starvation (two browsers in parallel, about 15 fps) the original lags much further, because its 18% is per rendered frame while the local version is time-based (6F, intentional). **No genuine discrepancy; the 6F calibration is preserved.**

**Other inputs** (local unless noted):

| Check | Result |
| --- | --- |
| Pointer capture | Held through the whole drag, including a 390 × 844 → 844 × 390 orientation change mid-drag; released on lift |
| Cancellation | `pointercancel`, lost capture, window blur, page hide and visibility change stop pending travel (6F tests) |
| Two fingers | With `pinch-zoom`, Chromium fires `pointercancel` on both pointers, the canvas moved only 8px before the browser took the gesture and the page zoomed to about 4×. With `none` (original and before) the page never zooms |
| One finger after the change | Unchanged 1:1 drag and 350ms release ratio |
| Text selection | None in Chromium and Firefox. WebKit selected the title and instructions when a drag left the canvas (the original selects header text); fixed |
| Links | The field has none; releasing a drag over a header link does not navigate (both sites) |
| Keyboard | Arrow keys pan one pitch; Tab reaches the field after the header controls; focus outline visible |
| Reduced motion | Direct drag, wheel and keys without easing (6F tests) |
| Route cleanup | Listeners, observers and tweens are released on exit; Lenis resumes on the next route (5E and 6F tests) |
| Other routes | Field listeners are scoped to the field; no global gesture handling was added |

## 4. Confirmed defects and corrections

1. **Playground height on phones** (`src/app/playground/playground.css`). `height: 100vh; height: 100dvh;` on the page and the canvas. Desktop rendering is unchanged.
2. **Pinch zoom over the canvas** (`playground.css`). `touch-action: pinch-zoom` instead of `none`. A non-visual native-touch accessibility improvement under the approved principle, and a deviation from the source's `none`.
3. **WebKit text selection during a drag** (`src/app/playground/field-motion.ts`). A `selectstart` listener on the document, registered with the field's other listeners and removed with them, cancels selection only while a field drag is active. Selection elsewhere is unaffected.
4. **Reading position after rotating with the menu open** (`src/components/providers/smooth-scroll-provider.tsx`). Root cause: with mobile emulation, Chromium treats a width change as an orientation change and keeps a "rotation anchor": it hit-tests the viewport and restores that node's position after layout. With the menu open, the hit is inside the scrolled dialog panel, so the restoration moved the locked page (485 → 651px on /work). Disabling CSS scroll anchoring had no effect, and the shift disappears without mobile emulation, which confirms the cause. While the menu lock is held, nothing may move the page, so the lock records its position and restores it after a resize. The listener exists only while locked. Menu navigation still starts the next page at the top (new test). Whether iOS Safari has the same behavior is on the checklist.

Lenis (lerp .0775), the single GSAP ticker, native touch scrolling, the 7B keyboard and scrollbar corrections, reduced motion, cleanup and route transitions are unchanged. No dependency, animation library or loop was added.

## 5. Device-related investigation

| 7B finding | Emulation result | Status |
| --- | --- | --- |
| Book a call may need two taps on iPhone | Safari's "hover content changed" heuristic is not emulated by any desktop engine | Unchanged (D084); device check 1 |
| ~250px reading shift after rotation with the menu open | Reproduced and root-caused in Chromium (section 4) | **Fixed**; confirm on device |
| First menu open drops a frame at 4× CPU | Still one long task: 103–110ms on the development server (homepage and Playground), consistent with 7B | Accepted (D084); device check |
| Toolbar expansion and collapse | Not emulated; Playground now follows the visible viewport, other routes use `svh` (7B) | Device check |
| Landscape safe areas | No `viewport-fit=cover`, so content stays inside the safe area | Device check |
| Hybrid pointers | Unchanged: dot on any fine hover pointer, hidden by touch or pen; Resume hover keyed to the primary pointer | Device check |

## 6. Before and after evidence

Open `docs/migration/evidence/phase-7c1/index.html` (Git-ignored, local only).

- **Menu rotation** on /work at 390 × 844: the reading position after open → landscape → panel scroll (185px) → portrait → close. Before: 651px (moved 166px). After: 485px (unchanged).
- **WebKit drag leaving the canvas**: before, the title and instructions are selected; after, nothing.
- **Two-finger pinch on the canvas**: before, scale 1 and the first finger dragged the canvas by (−99, −99)px; after, the page zooms to 3.29× and the canvas moves (−3, −3)px before the drag is cancelled.
- The viewport change has no desktop-visible effect; the measurement tables above are the evidence.

## 7. Validation

The production results use an isolated copy of the repository with the four changed source and test files synced in (build `v9iL2ymZ8zms1wkYekimG`, no warnings). No root build was run. The development preview was used for the development runs.

| Check | Result |
| --- | --- |
| TypeScript, ESLint | Pass |
| Phase 7C.1, 7B, 5E Playground and 6F specs, development, three engines | 66 passed, 12 skipped, 0 failed |
| Phase 7A, 6A, 6G, 5F route matrix, 7A.1, components and 6B home specs, development, three engines | 255 passed, 3 skipped, 0 failed |
| Phase 7C.1, 7B, 5E, 6F and 7A specs, production build, three engines | 168 passed, 15 skipped, 0 failed |
| Visual comparison (Chromium, immutable references, including the 9 Playground widths) | 225 passed, 27 skipped (same as Phase 7B) |
| Playground geometry against the original, 23 sizes | All equal; local before and after identical |
| Dynamic resize matrix, Chromium, Firefox, WebKit | Covered, offset preserved, no document scroll, no errors |
| Protected references | 567 of 567 screenshot-manifest and 54 of 54 supplementary references match their recorded size and SHA-256; none tracked |

Skips are the existing ones plus the three new Chromium-only CDP tests (multi-touch, mid-drag rotation and rotation anchoring) in Firefox and WebKit. No retries, tolerances or assertions were relaxed. The 7B menu test is stricter: it now asserts the full rotation round trip that 7B had to leave out. Mouse, touch, keyboard and reduced-motion conditions are all represented. The comprehensive Phase 7 regression suite is left for Phase 7C.2, after any device corrections.

**Changed files:**
- `src/app/playground/playground.css`
- `src/app/playground/field-motion.ts`
- `src/components/providers/smooth-scroll-provider.tsx`
- `tests/e2e/phase-7c1.spec.ts` (new)
- `tests/e2e/phase-7b.spec.ts`
- this report, PROGRESS, ROADMAP, ANIMATION-GUIDELINES, TESTING-GUIDELINES, the handover and CLAUDE.md

Evidence and the gallery stay Git-ignored.

## 8. Physical-device testing (owner checklist)

No device was tested in this phase. Record each item as **Pass**, **Fail** (with a short note or screen recording) or **Not tested**, and send the results for Phase 7C.2. Do not book a call or submit anything: when a link opens the booking page, an email app or another site, that counts as a pass; go back without continuing.

### 8.1 Reaching the preview from a phone (owner action; nothing was changed)

The development preview listens on `127.0.0.1` only, so phones cannot reach it. For device testing, serve the isolated production build (closer to real performance than the development server) on the PC's Wi-Fi address, for the test only. Use a trusted home or office Wi-Fi network whose Windows profile is **Private**, never public Wi-Fi.

In PowerShell on the PC:

```powershell
# 1. Check the Wi-Fi profile is Private, and find the PC's address (for example 192.168.1.20).
Get-NetConnectionProfile | Select-Object InterfaceAlias, NetworkCategory
Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias "Wi-Fi" | Select-Object IPAddress

# 2. Serve the scratch production build on that address only (replace the address).
Set-Location "C:\Users\Pearzel\AppData\Local\Temp\claude\s\079170495627\scratchpad\6h\qa-build"
npx.cmd next start --hostname 192.168.1.20 --port 3200
```

On the phone, open `http://192.168.1.20:3200/` (same address and port). If Windows asks whether Node.js may communicate on networks, tick **Private networks** only. If it does not ask and the phone cannot connect, an administrator PowerShell can add a temporary rule limited to private networks and this port:

```powershell
New-NetFirewallRule -DisplayName "Create with Kate device test" -Direction Inbound -Protocol TCP -LocalPort 3200 -Action Allow -Profile Private
```

**Restore localhost-only access afterwards:**

```powershell
# Stop the device server: press Ctrl+C in its window. Then, only if you added the rule above (administrator):
Remove-NetFirewallRule -DisplayName "Create with Kate device test"
# Confirm nothing listens on port 3200 any more (no output expected).
Get-NetTCPConnection -LocalPort 3200 -State Listen -ErrorAction SilentlyContinue
# If Windows created "Node.js" rules from its prompt, review them in
# Windows Security > Firewall & network protection > Allow an app through firewall.
```

The scratch build lives in a temporary folder that a reboot or cleanup can remove. If it is missing, ask for it to be rebuilt in a fresh scratch copy (a root build needs separate approval). The development preview at http://127.0.0.1:3000/ stays on localhost throughout. Do not use tunnels or port forwarding on the router.

### 8.2 iPhone Safari (highest priority; a notched or Dynamic Island model preferred)

| # | Check | How | Expected (pass) |
| --- | --- | --- | --- |
| 1 | Book a call activates with one tap | Home → scroll to the Contact section → tap **Book a call** once | The button animates **and** the booking page opens after that single tap. **Fail** if a second tap is needed |
| 2 | Menu, scrolling and rotation | On /work, scroll about a third of the way down. Open the menu, rotate to landscape, scroll the menu panel, rotate back to portrait, close the menu | The page behind the menu never moves; after closing you see the same project cards as before opening; the close button is reachable in landscape |
| 3 | Native touch scrolling | Flick up and down on Home, /work, a project page, /contact and /resume | Scrolling follows the finger and coasts naturally (not the desktop smooth glide); no jumps or stalls |
| 4 | Browser toolbar | On Home and /work, scroll down slowly (toolbar collapses), then up (toolbar returns) | The Hero does not jump; the header stays put; the soft blur stays on the bottom edge with no gap under it |
| 5 | Landscape safe areas | Rotate to landscape on Home, /work and /playground, with the notch on the left, then on the right | No text, button or header item sits under the notch or the home indicator |
| 6 | Pinch zoom | Pinch to zoom on Home, /work, /contact and **on the Playground artwork** | Every page zooms in and back out. On Playground, two fingers zoom and do not fling the artwork |
| 7 | Playground dragging and inertia | On /playground, drag the artwork slowly, then flick it in different directions | The artwork follows the finger exactly and coasts briefly after a flick, then stops smoothly; it never ends at an edge |
| 8 | Playground viewport | On /playground with the toolbar shown, look at the bottom edge; then rotate both ways | The artwork reaches the visible bottom edge with the blur just above it; the page itself cannot be scrolled; after rotation the artwork fills the screen again |
| 9 | No cursor dot on touch | Tap and scroll around Home | No grey dot appears anywhere |
| 10 | Navigation, anchors, history | Open the menu and go to Work, then a project, then back with the browser's back button; use Resume section links; reload a page partway down | Each page opens at the top; back returns to the previous position; Resume links jump to their sections; the menu closes after each choice |

### 8.3 Android Chrome (a mid-range phone, about 360px wide, preferred)

| # | Check | Expected (pass) |
| --- | --- | --- |
| A1 | Items 2–10 above | As for iPhone |
| A2 | Book a call | One tap animates and opens the booking page |
| A3 | Smoothness | Home (Hero, Showreel, Recent works, Services, Testimonials, the CTA ticker), /work and /playground scroll and animate without visible stutter |
| A4 | First menu opening | No visible hitch when the menu fades in for the first time |
| A5 | Text scaling (Settings → Accessibility → Font size, larger) | Header and menu stay usable (clipping of a few small labels is a known Phase 8 item) |

### 8.4 Tablet (iPad or Android, portrait and landscape)

| # | Check | Expected (pass) |
| --- | --- | --- |
| T1 | Header | Portrait shows the tablet header (about 810–1199px wide); landscape at 1200px or wider shows the desktop header |
| T2 | Touch | Tapping cards leaves no stuck hover colours; the menu and anchors work as on the phone |
| T3 | Playground | Dragging, flicking and pinch zoom work as on the phone, in both orientations |
| T4 | With a trackpad or mouse (iPad) | The grey dot follows the pointer on Home; touching the screen hides it; the Playground shows a grab cursor |

### 8.5 Hybrid touchscreen laptop (if available)

| # | Check | Expected (pass) |
| --- | --- | --- |
| H1 | Dot | Moving the mouse shows the dot on Home; touching the screen hides it; using the mouse again brings it back |
| H2 | Playground | Mouse dragging, touch dragging and two-finger pinch all work; a touch-screen pinch zooms the page |
| H3 | Hover after taps | Note whether tapping Resume cards or footer tiles leaves a hover state (browsers cannot tell taps from the mouse on these devices) |

## 9. Remaining device-specific risks

- **Nothing here is device-verified.** Toolbars, safe areas, Safari's tap heuristics, real touch momentum, hybrid laptops and mid-range Android performance remain unverified.
- **Book a call on iPhone** may still need two taps (D084: unchanged until a device shows it).
- **Rotation with the menu open** is fixed for Chromium's mechanism. iOS Safari uses its own rotation logic; the lock now restores the page after any resize, which should also cover it, but this is unverified.
- **Playground `dvh`** relies on the browser's dynamic viewport; on iOS, where the page can no longer scroll, the toolbar stays shown, as on other non-scrolling pages.
- **Pinch zoom on the canvas** depends on the browser cancelling the drag pointer when the second finger lands. Chromium does; iOS Safari and Android Firefox need confirming (check 6). The first finger can move the canvas a few pixels before the browser claims the gesture.
- **First menu open** still costs one long task under 4× throttling (accepted, D084).
- **Hybrid laptops** apply CSS hover after touch taps (7B, unchanged).
- **Carried forward:**
  - enlarged-text clipping (Phase 8);
  - the two intermittent Firefox risks: the D082 phase-5c font request, and the 1px resize read in home-phase-4e (Phase 9);
  - exact Phosphor icon matching (asset and licensing review);
  - media, rights, fonts and the 15 original videos.

## 10. Recommended Phase 7C.2 scope

1. The owner's device results from section 8, in priority order, with fixes only for confirmed defects. Book a call on iPhone comes first.
2. Re-check on devices the 7C.1 changes: the Playground bottom edge and rotation, two-finger pinch on the canvas, and the menu rotation round trip.
3. A lighter first menu open, only if a device shows the hitch.
4. The comprehensive Phase 7 regression suite (development and production, all three engines, visual), then documentation and the Phase 7 closure report for approval.

**Decisions requested from the owner** (approved under D086, section 12):
- the Playground's visible-viewport height on phones (section 2);
- pinch zoom over the canvas (deviations from the source's `100vh` and `touch-action: none`);
- the WebKit selection guard;
- the locked-position restore during rotation.

## 11. External reference backup

Not created. No destination has been approved, and no backup was made anywhere else.

## 12. Owner approval (D086)

The owner approved Phase 7C.1 on 2026-12-28. Approved and retained as intentional usability and accessibility improvements over the original:
- the Playground's `100dvh` height with the `100vh` fallback;
- two-finger pinch zoom over the artwork;
- text selection blocked only during an active drag;
- the reading position preserved through resizes and rotation while the menu is open;
- the Phase 6F inertia calibration;
- Ctrl+wheel zoom without artwork panning;
- arrow-key panning;
- the existing Lenis and GSAP architecture.

D079–D085 are preserved. Book a call activation, real-device rotation, mobile toolbars, safe areas and device performance stay pending for Phase 7C.2.

**Validation reuse:** at checkpoint time the implementation and test files were byte-identical to the validated isolated build (`v9iL2ymZ8zms1wkYekimG`), so the section 7 results were reused. Protected (567 of 567) and supplementary (54 of 54) references were re-verified.
