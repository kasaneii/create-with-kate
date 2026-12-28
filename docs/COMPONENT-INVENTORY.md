# Component inventory

[Original 18 patterns](migration/component-inventory.md). Preview implemented specimens at [the local gallery](http://127.0.0.1:3000/dev/components). Source paths below are relative to src/components. Preview diagnostics indicate pending assets and are development only.

| ID | Pattern | Source usage | Implementation | Status and remaining work |
| --- | --- | --- | --- | --- |
| C01 | Header | / | navigation/site-header.tsx | Fixed desktop and compact mobile; verified DOM geometry, overlay context pending |
| C02 | Overlay navigation | / | navigation/site-header.tsx | Desktop split/mobile full width, contact and six links; native dialog verified, original social icons and animation pending |
| C03 | Clock | / | navigation/philippine-clock.tsx | Asia/Manila 12-hour time; stable SSR placeholder and deterministic preview verified |
| C04 | Footer | /work | layout/site-footer.tsx | Desktop tiles and mobile stack/grid; static size verified, widths, icons and hover motion provisional |
| C05 | Contact CTA | /work and / | ui/elements.tsx | Booking link only; oversized CTA, tags and scroll treatment deferred to Phase 4/6 |
| C06 | Project card | /work | ui/elements.tsx | Provisional title, link and frame; original thumbnail/video and metadata variants pending |
| C07 | Role ticker | /work | Deferred | Responsive mask, repetition and timing in Phase 4/6 |
| C08 | Link/button labels | / | ui/elements.tsx | Text and contact variants with basic hover/focus; duplicate label transition in Phase 6 |
| C09 | Project facts | /work/lumenvoice | ui/elements.tsx | Provisional semantic definition list; full variants and Upcountry fix in Phase 5 |
| C10 | Media gallery | /work/lumenvoice | ui/elements.tsx | Wide/square frames preserve geometry; populated layout requires original and cleared assets |
| C11 | Related collection | /work/lumenvoice | Deferred | Two-card and case variants in Phase 5 after card and asset work |
| C12 | Previous/next | /work/lumenvoice | Blocked | Owner must confirm Lumenvoice Previous and Techsourcify Next |
| C13 | Case study card | /case-study | ui/elements.tsx | Gallery frame diagnostic; stack, category, imagery and full case variant in Phase 5 |
| C14 | Custom cursor | / | Implemented (Phase 7B, pending review) | `PointerDot`: page-wide homepage dot, fine pointers only, native cursor kept; see the [7B report](migration/PHASE-7B-REPORT.md) |
| C15 | Booking control | / | ui/elements.tsx | Cleared portrait and live booking href; plus/YOU and swap animation provisional |
| C16 | Social icons | /contact | navigation/site-header.tsx | Accessible text destinations; original brand icons await clearance |
| C17 | Tags | / | ui/elements.tsx | Service pill with responsive typography; role and contact variants pending |
| C18 | Page hero | /work | Deferred | Listing/detail variants, source media and typography in Phase 4/5 |

Links use semantic anchors, tags remain noninteractive, and media diagnostics display their pending status. Menu controls expose state and accessible names. The focus and scroll contract was tested in the gallery. Final project pages require their own visual, responsive and accessibility acceptance.
