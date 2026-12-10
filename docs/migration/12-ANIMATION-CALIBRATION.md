# Animation Calibration Readiness

> Final approval - 2026-12-10: Owner approves these references as sufficient for foundation/layout. Exact parity remains unverified and must be calibrated in Phase 6; Lenis remains mandatory.

The 16 inventory entries are motion/interaction **families**, not 16 fully measured authored timelines. No complete family has an exact end-to-end source specification; A08 contains exact sampled linear track timings/keyframes. Seven families have runtime measurements and nine are primarily visual/state references. Five need additional targeted investigation. All require implementation-stage calibration/verification.

| ID / family | Classification | Missing specifications | Mapping | Blocker |
| --- | --- | --- | --- | --- |
| A01 Global wheel smoothing | Runtime behavior measured; Requires implementation-stage calibration | Exact source Lenis version/config; response across real devices | Lenis single GSAP ticker | No foundation blocker; Phase 6 calibration and later QA required |
| A02 Entrance/loader layers | Visual reference available; Requires implementation-stage calibration; Requires additional investigation | Loader/hero start/end sequence, duration, delay, easing and split granularity | GSAP timeline only after timing follow-up | Does not block app foundation/static layout; blocks claiming calibrated motion parity until investigated |
| A03 Intro scale with sticky layout | Runtime behavior measured; Requires implementation-stage calibration | Exact scroll start/end and scale curve at each breakpoint | ScrollTrigger scrub with CSS sticky; measure endpoints | No foundation blocker; Phase 6 calibration and later QA required |
| A04 Showreel sticky/size composition | Visual reference available; Requires implementation-stage calibration; Requires additional investigation | Video expansion geometry, pin/sticky transitions and scrub curve | ScrollTrigger size/transform mapping; CSS sticky | Does not block app foundation/static layout; blocks claiming calibrated motion parity until investigated |
| A05 Project hover image and preview | Runtime behavior measured; Requires implementation-stage calibration | Authored easing/duration and preview playback/focus policy | GSAP tween or CSS transition with media play/pause | No foundation blocker; Phase 6 calibration and later QA required |
| A06 Menu transition | Visual reference available; Requires implementation-stage calibration | Overlay sequence/easing, keyboard/focus behavior for approved accessible version | Scoped GSAP timeline plus semantic dialog/focus handling | No foundation blocker; Phase 6 calibration and later QA required |
| A07 Navigation page transition | Visual reference available; Requires implementation-stage calibration; Requires additional investigation | Exit/entry curve and race-free navigation/history policy | Next navigation plus scoped exit/enter if confirmed; no arbitrary loader | Does not block app foundation/static layout; blocks claiming calibrated motion parity until investigated |
| A08 Horizontal repeating tickers | Runtime behavior measured; Requires implementation-stage calibration | All track lengths/speeds/repeat/resume at each layout | CSS/GSAP loop with duplicated visual track and one accessible copy | No foundation blocker; Phase 6 calibration and later QA required |
| A09 Custom cursor follow | Runtime behavior measured; Requires implementation-stage calibration | Pointer smoothing/easing and interaction variants | GSAP quickTo or pointer transform; disable coarse pointer | No foundation blocker; Phase 6 calibration and later QA required |
| A10 Technology letter composition | Visual reference available; Requires implementation-stage calibration; Requires additional investigation | Letter ordering, stagger, scrubbing and responsive timeline | GSAP scoped letters; assess SplitText only if needed | Does not block app foundation/static layout; blocks claiming calibrated motion parity until investigated |
| A11 Testimonial sticky composition | Visual reference available; Requires implementation-stage calibration | Sticky thresholds and any transform/reverse behavior | CSS sticky with ScrollTrigger only for measured transforms | No foundation blocker; Phase 6 calibration and later QA required |
| A12 Contact/footer sticky composition | Visual reference available; Requires implementation-stage calibration | Stacking thresholds and footer overlap behavior | CSS sticky; measure stacking and refresh | No foundation blocker; Phase 6 calibration and later QA required |
| A13 Link label hover | Visual reference available; Requires implementation-stage calibration; Requires additional investigation | Exact label transition direction/easing/duration across controls | CSS transition; preserve keyboard equivalent | Does not block app foundation/static layout; blocks claiming calibrated motion parity until investigated |
| A14 Playground image field pan | Runtime behavior measured; Requires implementation-stage calibration | Drag/wheel inertia, wrapping and touch/keyboard-equivalent behavior | Dedicated pointer/gesture controller, Lenis exclusion | No foundation blocker; Phase 6 calibration and later QA required |
| A15 Anchor scrolling | Runtime behavior measured; Requires implementation-stage calibration | Anchor offsets/focus/restoration policy across navigation | Single route/hash scroll coordinator with Lenis/native fallback | No foundation blocker; Phase 6 calibration and later QA required |
| A16 Video playback | Visual reference available; Requires implementation-stage calibration | Original files, exact clip identity, in-view triggers and all playback conditions | Native video after originals supplied; preserve source controls/autoplay | Blocks media-specific implementation until approved originals/mapping; does not technically block isolated app foundation |

## Per-family references and methods
### A01

Evidence: [evidence/interactions.json](evidence/interactions.json), [screenshots/interactions/section-Intro-1440-no-preference.png](screenshots/interactions/section-Intro-1440-no-preference.png).

Compare implementation with saved numeric/visual references at matched viewport/input; log state samples, adjust owned timeline/config, test reverse/repeat/reduced motion and navigation cleanup.

### A02

Evidence: [evidence/interactions.json](evidence/interactions.json), [screenshots/interactions/entrance-1440-no-preference-initial.png](screenshots/interactions/entrance-1440-no-preference-initial.png), [screenshots/interactions/entrance-1440-no-preference-settled.png](screenshots/interactions/entrance-1440-no-preference-settled.png).

Before Phase 6 acceptance, recapture isolated source at fixed scroll/time samples and slow/reverse input; log bounding boxes/transforms/opacity, fit timeline, compare side-by-side and approve deviation if source becomes unavailable.

### A03

Evidence: [evidence/interactions.json](evidence/interactions.json), [screenshots/interactions/section-Intro-1920-no-preference.png](screenshots/interactions/section-Intro-1920-no-preference.png).

Compare implementation with saved numeric/visual references at matched viewport/input; log state samples, adjust owned timeline/config, test reverse/repeat/reduced motion and navigation cleanup.

### A04

Evidence: [evidence/pages-wide/home.json](evidence/pages-wide/home.json).

Before Phase 6 acceptance, recapture isolated source at fixed scroll/time samples and slow/reverse input; log bounding boxes/transforms/opacity, fit timeline, compare side-by-side and approve deviation if source becomes unavailable.

### A05

Evidence: [evidence/interactions.json](evidence/interactions.json), [screenshots/interactions/project-hover-1440-no-preference.png](screenshots/interactions/project-hover-1440-no-preference.png).

Compare implementation with saved numeric/visual references at matched viewport/input; log state samples, adjust owned timeline/config, test reverse/repeat/reduced motion and navigation cleanup.

### A06

Evidence: [evidence/focused-interactions.json](evidence/focused-interactions.json), [screenshots/interactions/menu-open-1440-no-preference.png](screenshots/interactions/menu-open-1440-no-preference.png), [screenshots/interactions/menu-toggle-1440-no-preference.png](screenshots/interactions/menu-toggle-1440-no-preference.png), [references/motion/page@afc31f50471282e99360f919a31224be.webm](references/motion/page@afc31f50471282e99360f919a31224be.webm).

Compare implementation with saved numeric/visual references at matched viewport/input; log state samples, adjust owned timeline/config, test reverse/repeat/reduced motion and navigation cleanup.

### A07

Evidence: [evidence/focused-interactions.json](evidence/focused-interactions.json), [screenshots/interactions/route-transition-detail.png](screenshots/interactions/route-transition-detail.png), [references/motion/page@afc31f50471282e99360f919a31224be.webm](references/motion/page@afc31f50471282e99360f919a31224be.webm).

Before Phase 6 acceptance, recapture isolated source at fixed scroll/time samples and slow/reverse input; log bounding boxes/transforms/opacity, fit timeline, compare side-by-side and approve deviation if source becomes unavailable.

### A08

Evidence: [evidence/pages-wide/home.json](evidence/pages-wide/home.json), [screenshots/interactions/section-CTA-1440-no-preference.png](screenshots/interactions/section-CTA-1440-no-preference.png).

Compare implementation with saved numeric/visual references at matched viewport/input; log state samples, adjust owned timeline/config, test reverse/repeat/reduced motion and navigation cleanup.

### A09

Evidence: [evidence/focused-interactions.json](evidence/focused-interactions.json), [references/motion/page@afc31f50471282e99360f919a31224be.webm](references/motion/page@afc31f50471282e99360f919a31224be.webm).

Compare implementation with saved numeric/visual references at matched viewport/input; log state samples, adjust owned timeline/config, test reverse/repeat/reduced motion and navigation cleanup.

### A10

Evidence: [evidence/interactions.json](evidence/interactions.json), [screenshots/interactions/section-Tech_Stack-1920-no-preference.png](screenshots/interactions/section-Tech_Stack-1920-no-preference.png).

Before Phase 6 acceptance, recapture isolated source at fixed scroll/time samples and slow/reverse input; log bounding boxes/transforms/opacity, fit timeline, compare side-by-side and approve deviation if source becomes unavailable.

### A11

Evidence: [evidence/viewports/home/1920.json](evidence/viewports/home/1920.json), [screenshots/interactions/section-Testimonial-1920-no-preference.png](screenshots/interactions/section-Testimonial-1920-no-preference.png).

Compare implementation with saved numeric/visual references at matched viewport/input; log state samples, adjust owned timeline/config, test reverse/repeat/reduced motion and navigation cleanup.

### A12

Evidence: [evidence/viewports/home/1920.json](evidence/viewports/home/1920.json), [screenshots/interactions/section-CTA-1920-no-preference.png](screenshots/interactions/section-CTA-1920-no-preference.png).

Compare implementation with saved numeric/visual references at matched viewport/input; log state samples, adjust owned timeline/config, test reverse/repeat/reduced motion and navigation cleanup.

### A13

Evidence: [evidence/pages-wide/contact.json](evidence/pages-wide/contact.json).

Before Phase 6 acceptance, recapture isolated source at fixed scroll/time samples and slow/reverse input; log bounding boxes/transforms/opacity, fit timeline, compare side-by-side and approve deviation if source becomes unavailable.

### A14

Evidence: [evidence/focused-interactions.json](evidence/focused-interactions.json), [screenshots/interactions/playground-wheel.png](screenshots/interactions/playground-wheel.png), [screenshots/interactions/playground-drag.png](screenshots/interactions/playground-drag.png), [references/motion/page@afc31f50471282e99360f919a31224be.webm](references/motion/page@afc31f50471282e99360f919a31224be.webm).

Compare implementation with saved numeric/visual references at matched viewport/input; log state samples, adjust owned timeline/config, test reverse/repeat/reduced motion and navigation cleanup.

### A15

Evidence: [evidence/focused-interactions.json](evidence/focused-interactions.json), [screenshots/interactions/resume-anchor-experience.png](screenshots/interactions/resume-anchor-experience.png), [references/motion/page@afc31f50471282e99360f919a31224be.webm](references/motion/page@afc31f50471282e99360f919a31224be.webm).

Compare implementation with saved numeric/visual references at matched viewport/input; log state samples, adjust owned timeline/config, test reverse/repeat/reduced motion and navigation cleanup.

### A16

Evidence: [asset-manifest.json](asset-manifest.json).

Compare implementation with saved numeric/visual references at matched viewport/input; log state samples, adjust owned timeline/config, test reverse/repeat/reduced motion and navigation cleanup.

## Sufficiency decision

Existing 567 matrix images, 53 interaction images, one recording, numeric wheel/transform samples and computed geometry are sufficient for **application foundation and static layout development** after explicit authorization. They are not sufficient to assert exact entrance/hero, showreel, page-transition, letter or label-motion parity. The owner permits exact calibration in Phase 6; preserve the live source and perform targeted reference capture before accepting those effects. Do not retire Framer or invent missing motion.

Approved accessible behavior and mandatory Lenis may intentionally differ from source defects. Test native touch, reduced motion, focus, anchors/history, nested/horizontal gestures, sticky/pinned geometry, one ticker/instance and cleanup. Original-video delivery remains a separate media dependency. No animation was implemented in this review.
