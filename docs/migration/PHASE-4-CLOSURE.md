# Phase 4 closure

2026-12-11 (Asia/Manila). The owner approved the homepage structure and Phase 4E refinements under D055. The authorized checkpoint is `feat: implement and validate portfolio homepage` on `migration/framer-to-nextjs`.

## Accepted homepage

| Order | Section | Remaining work |
| ---: | --- | --- |
| 1 | Hero | Settled canvas, grain and entrance motion in Phase 6. |
| 2 | Introduction and service pills | Preserve the approved 320px No-Code Builder wrap. |
| 3 | Showreel | Original master, picture and music rights, hosting and playback. |
| 4 | Work history | Note backgrounds and portraits require clearance. |
| 5 | Recent works | Posters, marks, preview videos and artwork ticker images. |
| 6 | Services | Original illustrations and texture mapping. |
| 7 | Technology stack | Tool marks and Phase 6 section and letter transforms. |
| 8 | Testimonials | Portraits, badge, mark and transitions. Preserve the 375px and 320px card constraints. |
| 9 | Contact CTA | Settled gradient (asset-033), ticker artwork and final interaction motion. |
| 10 | Footer | Five uncleared icons and motion-dependent transition styling. |

The owner accepted section positioning within 0.83 CSS px at the nine audited widths after accounting for approved mobile reflow and the sampled source transform. The source places a 1,421.203125px artwork ticker between Recent works and Services at 1728px and above. Phase 4E restored its measured layout and kept the artwork provisional. Services now starts within 0.11 CSS px of the 1920px reference. The owner also accepted the intermediate-width Showreel clipping fix, 4.96:1 small-text contrast, exposed desktop work dates and the focusable return-link target. [Phase 4 report](PHASE-4-REPORT.md)

## Validation and release gates

- TypeScript, ESLint and production build passed. The approved implementation and test sources were retained for the checkpoint.
- Chromium, Firefox and WebKit passed **66 development** and **57 production** functional tests. Development skipped the production gallery check once per browser. Production skipped three development gallery checks and one temporary ScrollTrigger fixture per browser. The gallery returned HTTP 404 in production in all three browsers.
- **54 visual checks** passed, including all nine assembled homepage comparisons. Exact pixel comparison awaits the required assets and final motion. Several Framer captures have transient reveal or blank lower regions. Native swipe coverage used Chromium emulation. Physical-device and screen-reader testing, eventual inner-route behavior and motion-dependent contrast remain open.
- All **1,250 original reference hashes** and **six approved Hero image hashes** matched. The production review found no audit or test artifacts in route traces, no unauthorized external runtime assets, and no development gallery copy in client chunks. Dependencies and the shared GSAP/Lenis provider remain unchanged. Git's main baseline is `0bada3cccb1cb7594e09e17bc4bfd3dc2250909b`.

The consolidated inventory retains ownership, delivery and hosting requirements for each unresolved asset. All 15 original videos remain mandatory, including placement mapping and validation. The Showreel source sample and other provisional media do not satisfy those requirements. Hero canvas, grain, ticker motion and exact GSAP/Lenis calibration stay in Phase 6. The owner approved structural closure. Visual parity, functional completion and release readiness remain pending. [Asset inventory](04-ASSET-INVENTORY.md#outstanding-homepage-assets-through-phase-4c) and [video register](video-inventory.json).

## Proposed Phase 5 batches

| Batch | Reuse and scope | Outstanding requirements |
| --- | --- | --- |
| 1. Work and Case Studies listings | Share a listing shell, cards, header, Footer and Contact CTA across `/work` and `/case-study`. | Clearance and delivery for card media. Correct the audited intermediate-width blank states using the working references. |
| 2. Project details | Build one data-driven shell with work and case-study variants, using shared facts, media, related and navigation components. | Original videos and rights, LumenVoice Previous and Techsourcify Next destinations, and the approved Upcountry core-facts overflow fix. |
| 3. Contact and Resume | Reuse site chrome and appropriate action components for `/contact` and `/resume`. | Validate contact destinations and the audited intermediate-width blank states. Resume email button needs an authorized General Sans kit. |
| 4. Playground | Use a distinct pannable image-field component and reuse the audited shared pieces where applicable. | Clear the source imagery and validate pointer, touch and keyboard behavior. Exact motion remains Phase 6. |

Phase 5 is ready for a separate owner instruction. [Route inventory](route-inventory.md)

[Homepage preview](http://127.0.0.1:3000/) | [Component gallery](http://127.0.0.1:3000/dev/components)

GitHub preflight under kasaneii found no workflows, repository webhooks, deployments, environments or Pages site. GitHub did not expose installed-app details to this credential. The checkpoint is a Git push and no deployment configuration change is authorized.
