# Animation and Scrolling Audit

> Owner final approval - 2026-12-10: Phase 1 audit approved and closed; documentation checkpoint/push authorized. Video delivery is explicitly resequenced for initialization and non-video work. Mandatory originals, rights, endpoint confirmation and exact motion remain later dependent gates. Phase 2 awaits a separate start instruction. See [closure decisions](PHASE-1-CLOSURE.md).

[Animation table](animation-inventory.md) and [animation-manifest.json](animation-manifest.json) cover 16 motion/interaction families. The JSON includes target, trigger, states, duration, delay, easing, stagger, transform, opacity, masking, scroll bounds, scrub, repeat, reverse, desktop/mobile/reduced behavior, dependencies, mapping and uncertainty. Null means **unverified**, never zero. Several families are only partly specified; this is not 16 fully measured authored animations.

## Verified observations and timing limits

At 1440px, a 600px wheel input produced y=223 at about 107ms, y=490 at 374ms and y=600 at 1441ms. These are measured lab responses, not a configured duration. The 390px sequence is consistent with interpolation near .075 per frame, but that is **inferred**; exact source version/options are unverified.

The 1920px Web Animations snapshot exposes linear tracks lasting 42,320ms over -4232px and 77,350ms over -3094px. These depend on track length. JSON null values for non-finite iteration fields do not mean no repetition.

Desktop hover samples show project imagery scaling from 1.1 toward 1.0 while inner-preview opacity rises from 0 to about .95 at ~700ms. The emulated touch case did not change on hover. Intro scale was sampled from .967 to .8371 while sticky at 1920px. The intermediate layout uses different positioning. Exact authored easing, delays, scroll start/end and interpolation curves are unverified.

Initial/settled entrance screenshots and roughly 75ms sampling exist, but loader layers were sometimes static by observation. They do not prove specific word/character/line reveal timings. Technology letters are verified separate elements; their complete authored sequence remains unverified. SplitText is not justified solely by the presence of spans.

## Scrolling behavior and interaction results

The source HTML has the lenis class, wheel events are prevented, and position interpolates while computed CSS scroll-behavior is auto. Custom smooth scrolling is verified, with strong Lenis evidence. Exact package version/configuration is unverified. Observed CSS sticky elements must not automatically become GSAP pins; no independent pin implementation was established.

Forward/reverse/rapid wheel, mouse movement, hover, clicks, Tab/PageDown, touch emulation, repeated navigation, history and viewport resizing were exercised. Early keyboard/history checks overlapped inertia/transitions; supplemental settled checks supersede them. Settled PageDown moved y=1200 to 2075. Work→detail→back→forward changed routes, but sampled history positions returned to zero, so previous-position restoration is not established.

Menu opens on desktop/mobile and route links work. Escape did not close it. Resume's Experience anchor moved to #experience, y=1593, through keyboard activation; a pointer attempt was intercepted by the source Nav layer. This is a reproducible observation in one layout/test, not proof that every resume anchor is broken.

Playground wheel/drag changes the image field while document x/y remain zero. It owns nested gestures and must not compete with Lenis. Horizontal role tickers are animated tracks, not necessarily user-scrollable containers. Raw scrollables records identify overflow candidates; every nested pointer combination was not exhaustively tested. The source still smooths wheel under reduced motion.

## Approved Lenis integration plan

Lenis is mandatory and is the only approved global scrolling library. Phase 1 is audit/plan only. Phase 2 installs/configures the dependency; Phase 6 completes animation integration; Phase 7 validates touch/responsive behavior; Phase 9 performs final browser, accessibility and performance QA.

Use one client provider beneath the App Router root layout, one Lenis instance per mounted provider and one GSAP ticker callback. Set autoRaf false, pass ticker seconds converted to milliseconds, and notify ScrollTrigger on Lenis scroll. Remove callbacks/listeners, destroy Lenis and revert scoped GSAP contexts on cleanup. Avoid independent RAF loops in sections and persistent module singletons that survive hot reload incorrectly.

Proposed starting options, **not source measurements**: lerp 0.1, wheelMultiplier 1, smoothWheel true, orientation vertical, gestureOrientation vertical, syncTouch false, autoResize true. Tune against observed motion and owner review. Avoid combining duration-based smoothing with lerp without confirming precedence. Keep native touch momentum. Disable interpolation for reduced motion, react to preference changes and verify supported options against the selected package version.

Use one navigation/scroll coordinator. Same-page anchors need fixed-header offsets and focus handling; new routes need explicit top/hash policy; back/forward should restore recorded positions after layout stabilizes. Do not let browser restoration, Next scrolling and Lenis fight. Preserve functional native anchors and keyboard behavior without JavaScript. Test direct fragments and repeated navigation.

Exclude playground and nested gesture/scroll regions using a narrow prevent predicate or documented data attributes. Preserve horizontal gestures; avoid a blanket expensive nested-container observer. Stop background scrolling during overlays and restore on close/unmount. Propose focus trap, Escape, inert background and return-to-trigger focus as accessibility fixes. Sticky sections require a stable scroll root; transformed ancestors must not break fixed/sticky geometry.

Refresh ScrollTrigger after fonts, decoded media and layout changes; batch refreshes rather than refreshing every frame. Reserve media dimensions. Consider GSAP lagSmoothing(0) only as an application-wide timing decision. Do not add ScrollSmoother or Locomotive Scroll.

Reference: [official Lenis README](https://github.com/darkroomengineering/lenis). Verify API details against the pinned Phase 2 version; the configuration above is a project recommendation.

## Evidence and outstanding calibration

[evidence/interactions.json](evidence/interactions.json) contains entrance, wheel, hover, section and menu samples for 1920/1440 desktop, 390 touch and 1440 reduced motion. [Supplemental checks](evidence/supplemental.json) resolve early timing ambiguity. [Focused checks](evidence/focused-interactions.json) include navigation, cursor, playground, anchors and contact tests plus the completed WebM path. The recording uses a 1440×1000 viewport and 1280×888 video. Incomplete earlier recordings were discarded.

Precise entrance/hero/letter sequence timing, full reverse/reduced behavior per effect, real-device touch and all browser engines remain unverified. Carry these as calibration/QA dependencies, not completed parity claims.

## Final calibration disposition
The owner permits exact calibration in Phase 6. See [per-family calibration matrix](12-ANIMATION-CALIBRATION.md): seven measured families, nine primarily visual, five investigation needs, zero completely exact authored specifications. References suffice for isolated foundation/static layout after authorization, not exact motion acceptance.
