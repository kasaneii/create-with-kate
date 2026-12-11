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

## Phase 4B Hero effects evidence

D047 assigns the settled blue canvas and grain look, responsive behavior, layering and motion to Phase 6. The Hero remains visually incomplete. The approved static layer is asset-003, the separate 4000x3107 transparent PNG. Phase 4A preserves the measured absolute placement of that image (top 500px wide desktop, 700px tablet and 800px phone in the reference states). The full settled screenshot includes more than this image.

Targeted live inspection at 1920x1000, 1440x1000 and 390x900, DPR 1, found a separate full-Hero canvas behind the visible text. Its CSS rectangle and backing resolution both matched the respective viewport. The positioned canvas host has z-index 1 within the Hero. The raster texture is a separate absolute, full-Hero background element. It uses normal blending, 0.05 opacity, 200px auto background sizing, repeat and a top-left origin at all three sizes. The grain file is asset-051, the retained 400x400 PNG at references/assets/images/a7723ec07acdbbcd.png. Its original URL, hash and local path are recorded in asset-manifest.json. Reuse rights still need clearance. Its placement is separate from both the canvas and asset-003.

The settled screenshots show the blue color field blending around the yellow artwork. The DOM confirms canvas rendering. The source algorithm, context type, shader or simulation parameters, motion timing and resize/reduced-motion behavior beyond these samples are unverified. Phase 6 should compare the existing initial and settled hero screenshots and preserved entrance recording, inspect frame-by-frame layering and timing, record touch and reduced-motion cases, and validate a licensed local grain treatment. The local supplemental measurement is .git/phase4b/hero-effects-source.json. No runtime, shader, texture or fallback has been added in Phase 4B.

## Phase 4E desktop ticker and Contact CTA evidence

The Framer Ticker-Section after Recent works is a separate relative, clipped layout block. Live measurements at 1727px and 1728px confirm its breakpoint. At 1728, 1920 and 2560px it contributes 1421.203125 CSS px to document flow. Its child has a 1221.203125px layout height and a sampled rendered width of 1.5 times the viewport width. The sampled stage contains three columns of 1050 x 590.6015625px frames with 30px gaps. At 1920px their x origins are -645, 435 and 1515px. Side columns start 44.69921875px below the block top and the center starts 375px higher. Phase 4E restores the static layout and retains the exact original asset IDs in the stage and asset inventory. Phase 6 should use the existing shared ticker and ScrollTrigger lifecycle to measure and reproduce the source column directions, progress windows, scaling, clipping and reversibility against live recordings. Preserve document flow and keep reduced-motion and touch states usable.

Technology stack has a sampled -570px visual transform relative to its normal-flow top. Keep the baseline layout and reproduce the transform and testimonial transition together in Phase 6 after verifying their start, end and stacking behavior.

Contact CTA uses the retained 2440 x 2851px PNG asset-033 under a responsive, absolutely positioned object-fit: cover image layer centered at 50% 50%. At 1920px the layer begins 607.39px above the CTA and spans 2243.41px. At 390px it begins 58.42px above and spans 950.58px. The settled crop is achievable as static CSS with the exact asset and measured responsive layer once rights are cleared. The sticky section, title transform and project ticker require separate Phase 6 calibration. The Hero canvas and grain remain unresolved.
