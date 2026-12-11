# Design system

[Audit design system](migration/02-DESIGN-SYSTEM.md) and settled viewport evidence govern implementation. CSS files in src/styles hold the measured values alongside provisional rules listed below.

| Role | Value |
| --- | --- |
| Paper / ink / dark service | #f4f4f7 / #171717 / #292929 |
| Secondary / clock | #8a8a91 / #7c7c7c |
| Contact hover / menu hover | #e33c12 / #efff82 |
| Tile / overlay fills | rgba(23,23,23,.1) / rgba(23,23,23,.7) with 5px overlay blur |
| Label / heading inks | rgba(23,23,23,.8) / rgba(12,12,12,.82) |
| Responsive width | 810px tablet, 1200px nested content, 1728px wide |
| Gutters and gaps | 8px mobile, 16px desktop and header, 32px section gutter; 8/16/40px gaps |
| Radii | 6px tag, 12px card, 20px services, 32px showreel |
| Section spacing | Intro 96px, history 200px top and 150px bottom, service 64px top and 20px sides |
| Header / modal | Fixed at y20, source layer 9, dialog in native top layer |

Gradients are source artwork and await asset clearance. The menu dividers use source rgba(155,155,155,.3) and footer tiles use the measured 10px blur. The email underline remains provisional. No source-specific selection styling was verified. The layout primitives expose page and section gutters and row, stack and grid layouts. Widths and spacing that belong to specific pages remain part of the route audit.

The local font manifest records 13 unmodified WOFF2 faces, source IDs, SHA-256, weight, style and the corresponding OFL notice. Inter Display 400/500/600/700, Inter 400/500, Instrument Serif normal and italic 400, Plus Jakarta Sans 400/600/700/800 and Cal Sans 400 load on demand with font-display: swap. Font synthesis is disabled. General Sans is deferred. Additional scripts and other subsets require separate verification if used. See public/fonts/font-provenance.json.

The fixed desktop header uses Inter Display 600 at 16/19.2px and -.4px, reduced to 12/14.4px for its short mobile identity. Its contact uses 700 and -.64px. The menu uses 32px with 38px link boxes and 44px row pitch. The PH clock uses Inter 500 at 12/16.8px and -.48px at its natural text width. Footer tiles use Plus Jakarta Sans 700 at 24/31.2px desktop, 20/26px tablet and 16/20.8px mobile. The footer stays stacked below 1200px. Its desktop first tile uses a 747px minimum, and secondary groups use 33% and 64% minima. The brand scales from 32px through 64px to 128px. Service tags use Inter Display 600 at 12px mobile and 16px desktop. Instrument Serif 80/96px and -2.4px is measured for the desktop experience specimen. Its mobile specimen size is provisional.

Native focus-visible rings, dialog focus and Escape, larger menu control hit areas, and safe wrapping apply the approved accessibility principles. Visual cuts and remaining discrepancies are listed in the [report](migration/PHASE-3-REPORT.md).