# Design System Audit

> Owner final approval - 2026-12-10: Phase 1 audit approved and closed; documentation checkpoint/push authorized. Video delivery is explicitly resequenced for initialization and non-video work. Mandatory originals, rights, endpoint confirmation and exact motion remain later dependent gates. Phase 2 awaits a separate start instruction. See [closure decisions](PHASE-1-CLOSURE.md).

Status: measured source snapshots; implementation tokens remain proposals. [design-manifest.json](design-manifest.json) contains 181 distinct computed typography tuples, their usages and evidence. This includes responsive, hidden and repeated variants; it is not a proposed token count. Raw per-viewport nodes remain the detailed layout/media specification.

## Typography

Observed text families: Inter, Inter Display, Instrument Serif, Plus Jakarta Sans, Cal Sans and General Sans. General Sans appears in the resume. Generic sans-serif and named Framer placeholder fallbacks also occur. Font-face declarations, file sources, weights and styles are retained in asset-manifest.json and page CSS records. A declared face is not necessarily actively used.

At 1920px, the homepage experience label uses Instrument Serif 80px/96px, weight 400, tracking -2.4px. The introduction paragraph uses Plus Jakarta Sans 32px/38.4px, weight 700, tracking -0.96px. A large Inter Display heading style is 180px/180px, weight 700, tracking -9px. The contact heading is fluid in this snapshot: 320.236px/352.26px, tracking -16.0118px. These are exact computed samples, not universal constants.

Every recorded tuple includes family, size, weight, style, line height, tracking, transform, alignment and color, with text usages. Font loading was awaited during captures. Fallback rendering was not separately forced. Preserve licensed fonts and role-specific metrics rather than replacing all text with one family.

## Colors and surfaces

| Verified value | Observed use |
| --- | --- |
| #171717 / rgb(23, 23, 23) | Dark hero/contact ground and primary text |
| #F4F4F7 / rgb(244, 244, 247) | Light sections and reversed text |
| #292929 / rgb(41, 41, 41) | Services panel |
| #E33C12 / rgb(227, 60, 18) | CTA accent/hover text |
| rgba(23, 23, 23, .8) | Experience label sample |
| rgba(12, 12, 12, .82) | Large heading sample |

The hero gradient is image artwork; retain its original asset instead of approximating it with arbitrary CSS stops. The manifest enumerates other backgrounds, gradients, shadows, filters, border widths/colors, opacity, radii and blend modes with element references. Transparent backgrounds require compositing context. Header samples use difference blending and z-index 9; do not interpret raw foreground color as final contrast.

## Layout and media

At 1920×1000 the hero is viewport-height. Intro has 96px vertical and 32px horizontal padding, 40px gap and sticky positioning. Showreel spans 2000px height with a sticky rounded video container. Work history has 200px top, 150px bottom and 32px horizontal padding with a 90px gap. Services has 64px top/20px side and bottom padding, 80px gap, 20px radius. The showreel container has a 32px radius. CTA uses 200px vertical/32px horizontal padding and sticky positioning.

Raw nodes preserve flex/grid structures, columns/rows, alignment, width/max-width, height, margins, padding, gaps, overflow, z-index, fixed/absolute/sticky positioning, transforms and bounding rectangles. Media records preserve natural dimensions, rendered bounds, source/srcset, object-fit, object-position, aspect ratio and crop-related styles. Use these alongside screenshots: sticky and transformed rectangles are state-dependent.

## Responsive measurements

Primary layout boundaries are **810px and 1728px**. Nested components also use **1200px**. Boundary pairs 809/810, 1199/1200 and 1727/1728 were inspected on home, work listing and LumenVoice detail: 18 cases. Stylesheets contain integer and .98px variants. Do not substitute framework default breakpoints.

At 1728px the home introduction uses a wider composition and additional sticky elements; the middle layout stacks it. Mobile header condenses branding and removes desktop clock/CTA content. The menu becomes a single column. Project facts/cards stack and hero text wraps/crops differently on mobile. Order and visibility are recorded in headings/nodes per viewport; typography and spacing vary by component.

No document horizontal overflow appeared in the 18 boundary samples or six same-page resize observations. Playground gestures and horizontal role tracks intentionally move within clipped regions. Nine screenshot widths plus boundary evidence are available. Real mobile browser chrome, orientation, zoom and all browser engines remain future QA.

## Proposed tokens and remaining uncertainty

Use semantic surface/text/accent colors mapped to measured values, component-specific typography/spacing/radius/layer tokens, explicit source breakpoints and original artwork. Retain exceptions; do not round measurements or force unrelated components onto one scale. Tailwind plus custom CSS can express these exact values.

Unknowns include exact authored fluid formulas, some animation-dependent dimensions and fallback metrics. Derive candidate formulas from multiple samples and verify boundary screenshots. No production CSS, fonts or application dependencies were installed.

## Confirmed responsive overflow - repair approved

The complete matrix identifies an Upcountry case-study defect outside the three-template boundary sample. At viewport widths 768/430/390/375/320, the document/full-page image widths are respectively 1500/824/744/714/604px. Computed core-facts Content nodes exceed available width. Above-fold captures retain the requested viewport; full-page captures preserve the overflow, so their bitmap widths legitimately differ.

See [overflow evidence](evidence/responsive-overflow.json). Propose constraining the facts layout with correct flex/grid minimum widths and wrapping while retaining content and design. Do not hide overflow globally. The repair principle is approved for a later development phase; no source or implementation was changed.
