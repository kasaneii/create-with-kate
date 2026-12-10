# Motion Family Inventory

Partial verification is explicit; null fields in the JSON mean unverified.

| ID | Family | Verification | Proposed implementation | Complexity |
| --- | --- | --- | --- | --- |
| A01 | Global wheel smoothing | Verified | Lenis single GSAP ticker | medium |
| A02 | Entrance/loader layers | Inferred sequence; layers and before/after captures verified | GSAP timeline only after timing follow-up | high |
| A03 | Intro scale with sticky layout | Verified sampled transform change | ScrollTrigger scrub with CSS sticky; measure endpoints | high |
| A04 | Showreel sticky/size composition | Verified sticky geometry; exact curve unverified | ScrollTrigger size/transform mapping; CSS sticky | high |
| A05 | Project hover image and preview | Verified | GSAP tween or CSS transition with media play/pause | medium |
| A06 | Menu transition | Verified states; exact timing unverified | Scoped GSAP timeline plus semantic dialog/focus handling | medium |
| A07 | Navigation page transition | Verified route change; exact transition curve unverified | Next navigation plus scoped exit/enter if confirmed; no arbitrary loader | high |
| A08 | Horizontal repeating tickers | Verified Web Animations keyframes | CSS/GSAP loop with duplicated visual track and one accessible copy | medium |
| A09 | Custom cursor follow | Verified | GSAP quickTo or pointer transform; disable coarse pointer | low |
| A10 | Technology letter composition | Verified composition; authored sequence unverified | GSAP scoped letters; assess SplitText only if needed | high |
| A11 | Testimonial sticky composition | Verified position; exact thresholds unverified | CSS sticky with ScrollTrigger only for measured transforms | medium |
| A12 | Contact/footer sticky composition | Verified | CSS sticky; measure stacking and refresh | medium |
| A13 | Link label hover | Verified duplicate layers; full timing unverified | CSS transition; preserve keyboard equivalent | low |
| A14 | Playground image field pan | Verified | Dedicated pointer/gesture controller, Lenis exclusion | high |
| A15 | Anchor scrolling | Verified keyboard; pointer interception observed | Single route/hash scroll coordinator with Lenis/native fallback | medium |
| A16 | Video playback | Verified resources; all playback states not exhaustively tested | Native video after originals supplied; preserve source controls/autoplay | medium |
