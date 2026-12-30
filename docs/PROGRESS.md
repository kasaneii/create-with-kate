# Progress Tracker

Updated: 2026-12-18 (Asia/Manila). Phases 0–6 are committed; Phase 6 checkpoint 5c755d2 was pushed on 2026-12-18. Phase 7 awaits separate approval. Earlier status lines below are retained as history. Phase 0 completed/approved. Phase 1 audit completed and finally approved. Phase 2 foundation implementation/validation complete; owner approval confirmed; Phase 3 is approved and closed. Phase 4A structure is approved. Phase 4B structure is approved. Phase 4C structure is approved. Phase 4 is structurally approved under D055. Phase 5A is approved. Phase 5B and Phase 5B.1 are approved. Phases 5C.1 through 5C.3 and 5D are structurally approved. Phase 5 is structurally complete and approved under D067. [Phase 6A global motion](migration/PHASE-6A-REPORT.md) is approved. [Phase 6B Hero and Introduction](migration/PHASE-6B-REPORT.md) is approved. [Phase 6B.1 refinement](migration/PHASE-6B-REFINEMENT.md) is approved. [Phase 6C motion](migration/PHASE-6C-REPORT.md) is approved. [Phase 6D remaining homepage motion](migration/PHASE-6D-REPORT.md) is approved. [Phase 6E.1 listing motion](migration/PHASE-6E1-REPORT.md) is approved. [Phase 6E.2 project motion](migration/PHASE-6E2-REPORT.md) is approved under D075. [Phase 6F](migration/PHASE-6F-REPORT.md) is approved under D076. [Phase 6G calibration and QA](migration/PHASE-6G-REPORT.md) is approved. [Phase 6 is closed](migration/PHASE-6-CLOSURE.md) under D077. Phase 7 awaits separate approval.

## Checkpoints

Committed phase checkpoints on migration/framer-to-nextjs: Phase 2 `1953065`, Phase 3 `c1f7e49`, Phase 4 `ee490dc`, Phase 5 `22542a9`, Phase 6 `5c755d28fba03c165108c0f3a2c5e1126739ff50` (message "feat: implement and validate portfolio motion system", 93 files, pushed and verified equal to origin on 2026-12-18). Main is unchanged at 0bada3c.

Phase 0 checkpoint: e3dd687dd565de572a905ddcf2f33683b358eeca. Main remains 0bada3cccb1cb7594e09e17bc4bfd3dc2250909b. The approved Phase 1 checkpoint is 2d1d624612112de3fae367d3defc97923517fa22 on migration/framer-to-nextjs, with message "docs: complete Framer portfolio audit and migration plan"; synchronization was verified during Phase 1 closure. No main merge/push or deployment is authorized.

## Completed audit and resolved decisions

- [x] 20 valid routes and one discovered 404; 10 homepage sections, 18 patterns and 8 template families.
- [x] 567 matrix screenshots, 53 interaction screenshots, recording, 296 initial downloads, 47 inline references and 13 extra posters preserved.
- [x] 28 Mux references (14 details / 14 previews) and downloaded showreel inventoried; master count/size explicitly unknown.
- [x] Final audit approval; original-video delivery explicitly resequenced for initialization and non-video work.
- [x] Overflow and navigation repairs plus non-disruptive accessibility approved for later implementation.
- [x] Motion evidence approved for foundation/layout; exact calibration deferred to Phase 6.
- [x] Lenis remains mandatory with one GSAP ticker, ScrollTrigger, cleanup, native touch/reduced motion, anchors/history/restoration, nested/horizontal/sticky compatibility.
- [x] A/B/C storage separation approved; scoped local-reference exclusions applied.

## Deferred requirements

- [x] Separate Phase 2 start instruction received (D036); D039 now authorizes the reviewed Phase 2 checkpoint.
- [ ] Mandatory original 15 videos delivered; original-to-preview mapping, total size and production hosting resolved before video-dependent completion and deployment.
- [x] LumenVoice Previous and Techsourcify Next approved under D063 and implemented in Phase 5D.
- [ ] External backup destination approved, copy created and hash/restore verification completed.
- [ ] Owner/client/photo/icon/music/font rights and exact provenance cleared before affected production use; General Sans restrictions handled.
- [ ] Exact motion calibrated in Phase 6; browser/touch/accessibility/performance QA in later phases.
- [ ] Remaining material visual, SEO/contact, badge/telemetry, hosting and acceptance decisions resolved before dependent work.

The revised estimate remains 17.5-27.5 working days for Phases 2-11 (20-31 total planning allowance), excluding delays. No unresolved requirement is marked completed. See [closure decisions](migration/PHASE-1-CLOSURE.md).

## Phase 2 completed and approved

- [x] Safe manual App Router initialization in the existing repository; src/, strict TypeScript, npm lockfile, Tailwind/PostCSS and ESLint.
- [x] Approved stable direct dependencies installed and peer/lock compatibility reviewed; D038 narrowly approves two upstream transitive dev prereleases.
- [x] Typed route and media-readiness data; no production project routes, unapproved assets or fonts.
- [x] One Lenis/GSAP ticker provider with native reduced-motion/touch defaults, lifecycle cleanup and future navigation/overlay integration contracts.
- [x] Chromium, Firefox and WebKit installed locally and ignored.
- [x] Development tests 21 passed; production 18 passed / 3 deliberate fixture skips; parity tests 27 deliberately skipped.
- [x] Build, TypeScript, ESLint, clean dependency tree and vulnerability audit passed; Fast Refresh verified without duplicate listeners.
- [x] Architecture, animation/testing guidelines and Phase 2 report prepared.
- [x] Owner final-review conditions passed; Phase 2 approved and checkpoint commit/push authorized (D039).
- [x] Phase 3 explicitly authorized and started.

Mandatory original videos, endpoint destinations, rights/font clearance, external backup and exact Phase 6 motion calibration remain open. The reviewed Phase 2 checkpoint commit/push is authorized; execution results accompany [closure](migration/PHASE-2-CLOSURE.md). Phase 3 has its own scope and review gate under D041.

Reference reconciliation: 1,250 original B/C files + eight reclassified generators/validation files + one closure-preflight record = 1,259 excluded local files. All remain accessible; original reference hashes passed. External deployment-app enumeration still returns HTTP 403 and remains an unresolved visibility limitation.

## Phase 3 closure

The owner accepted the final footer and navigation measurements and authorized the reviewed checkpoint. The component gallery stays available locally. The [Phase 3 closure](migration/PHASE-3-CLOSURE.md) records the validation and remaining requirements.

## Phase 4A review

The homepage now renders Hero and Introduction with the shared header and footer. Owner-cleared artwork is sourced from six verified local images. See [Phase 4A implementation](migration/PHASE-4A-REPORT.md) for the nine-width comparison and remaining artwork and motion limits. Phase 4B requires owner review of this batch.

## Phase 4B review

Showreel, Work history and Recent works now follow the approved Hero and Introduction. Showreel and recent preview media remain provisional. The Phase 6 canvas and grain evidence is recorded in the animation audit. See [Phase 4B implementation](migration/PHASE-4B-REPORT.md). Phase 4C awaits explicit authorization.

## Phase 4C review

Services, Technology stack and Testimonials now follow the first five approved structures. Their outstanding imagery, icons and media are tracked in the [consolidated homepage inventory](migration/04-ASSET-INVENTORY.md#outstanding-homepage-assets-through-phase-4c). See the [Phase 4C report](migration/PHASE-4C-REPORT.md). The owner approved Phase 4C structural geometry and the intentional testimonial constraints at 375px and 320px.

## Phase 4D review

Contact CTA and the shared Footer complete the ten-section structural assembly. See the [Phase 4D report](migration/PHASE-4D-REPORT.md) for measured differences, preview evidence and outstanding requirements. The owner approved Phase 4D structure and accepted the reported 0.391 CSS px geometry (D053). Phase 4E was completed under D054 and accepted under D055.

## Phase 4E review

All ten homepage sections are structurally in place. The report records the final measurements, cross-browser and production validation, and pending parity and release gates. See [Phase 4 report](migration/PHASE-4-REPORT.md). The owner authorized the Phase 4 checkpoint. See [Phase 4 closure](migration/PHASE-4-CLOSURE.md). Phase 5 is proceeding under the separately authorized batches.

## Phase 5A review

Work and Case Studies listings are implemented under D056. The 11 Work cards and three Case Studies cards preserve the audited destinations. Media remains provisional. See [Phase 5A report](migration/PHASE-5A-REPORT.md) for the 19-route batch map and measurements. The owner accepted the 0.57 CSS px result, all 14 destinations, the responsive blank-state correction, and server rendering of all 11 Work cards (D057).

## Phase 5B review

Alex Carter and Upcountry Manpower Agency are implemented using the shared project detail template (D058). The Upcountry mobile facts overflow is corrected. Media, two original Work navigation endpoints, and Phase 6 motion remain open. See the [Phase 5B report](migration/PHASE-5B-REPORT.md). The owner conditionally approved the structure under D059. The [Phase 5B.1 refinement](migration/PHASE-5B-REFINEMENT.md) documents the typography and outcome grid corrections across all nine widths. The owner approved Phase 5B and Phase 5B.1 under D060.

## Phase 5C.1 review

Pruvia Marketing, Riceville Autobody & Trailer LLC, Jaruda Aesthetics and Sevendollarsites use the approved Work detail variant. The [Phase 5C.1 report](migration/PHASE-5C1-REPORT.md) records the three-batch map, validation and remaining media and navigation requirements. The owner accepted these results under D061.

## Phase 5C.2 review

The Builder Brand, TWLVONE, Pink Parlour and Maxsupport use the approved Work detail template. The [Phase 5C.2 report](migration/PHASE-5C2-REPORT.md) records measurements, validation and provisional placements. The owner approved Phase 5C.2 and Maxsupport's 320px heading reflow under D062.

## Phase 5C.3 review

LumenVoice, Techsourcify, Molly and Oh! Japan complete the 14 audited project detail routes. The [Phase 5C.3 report](migration/PHASE-5C3-REPORT.md) records consolidated navigation and media coverage. The owner approved these results and the boundary corrections under D063.

## Phase 5D review

Contact, Resume and the approved Work wraparound destinations are implemented. The CV download and General Sans still need clearance or acquisition. The [Phase 5D report](migration/PHASE-5D-REPORT.md) records validation and Playground readiness. The owner approved Phase 5D under D065. The extra shared footer on Résumé was resolved in Phase 5E.

## Phase 5E review

Playground uses the audited full-viewport field with mouse, touch and keyboard panning. Résumé no longer includes the shared footer. The [Phase 5E report](migration/PHASE-5E-REPORT.md) records nine-width measurements, gesture and regression results, and the 20-route structural status. All 20 original Playground images need production clearance. The owner approved these results under D066. The [Phase 5F report](migration/PHASE-5F-REPORT.md) records cross-browser and production validation and the proposed checkpoint.

## Phase 5F QA

Comprehensive QA is complete and approved under D067. All 20 audited routes passed at all nine widths in Chromium, Firefox and WebKit in both development and production. The Firefox Work detail grid overflow is corrected. See the [Phase 5F report](migration/PHASE-5F-REPORT.md) for test counts, remaining release gates and Phase 6 readiness.

## Phase 5 structural closure

The owner accepted Phase 5F and authorized one migration-branch checkpoint. All 20 audited routes are structurally complete. The [closure record](migration/PHASE-5-CLOSURE.md) preserves release requirements and the Phase 6 authorization gate.

## Phase 6A global motion

D068 starts from clean checkpoint 22542a9. Mapped all 16 motion families, calibrated wheel and same-page fragment travel, and implemented the measured shared header, label and accessible dialog transitions. See the [Phase 6A report](migration/PHASE-6A-REPORT.md) for targeted validation, approved layout constraints and unresolved effects. Approved under D069.

## Phase 6B Hero and Introduction

Implemented the local field and grain, bounded loader, Hero entrances, fine-pointer follower, one-time discipline reveals and wide Introduction scale. TypeScript, lint, 27 functional checks and 18 visual checks passed. All 1,250 references and six Hero hashes matched. The [report](migration/PHASE-6B-REPORT.md) records timing fits, texture differences, sticky release and performance limits. Approved under D071.

## Phase 6B.1 refinement

D070 authorizes the focused 6B follow-up. Restored the full sticky containing block, separated the fragment targets, fitted grain contrast and cached the generated tile. TypeScript, lint, 33 functional and 18 visual checks passed. See [release and frame measurements](migration/PHASE-6B-REFINEMENT.md). Approved under D071.

## Phase 6C Showreel, Work History and Recent Works

Implemented the wide reversible frame and title scales, masked headings, wide note interaction and project hover layers. Playback and artwork remain provisional. TypeScript, lint, 27 targeted functional checks and nine visual comparisons passed, including affected reruns. See the [6C report](migration/PHASE-6C-REPORT.md) for evidence and limits. Approved under D072.

## Phase 6D remaining homepage animations

D072 approves 6C and authorizes 6D. Implemented Services, technology letters and links, sticky Testimonials, both artwork tracks, the CSS CTA field and booking states, and the shared Footer release. TypeScript, lint, 51 distinct functional checks after affected reruns and 18 layout checks passed. Reference and Hero hashes matched. See the [6D report](migration/PHASE-6D-REPORT.md) for provisional media, calibration and review evidence. The owner approved these results under D073.

## Phase 6E.1 listing motion

Work and Case Studies retain 14 server-rendered cards. The listing entrances, wide pointer and focus states, moving roles and shared CTA are ready for review. Chromium history restoration now excludes the moving heading from scroll anchoring. See the [report](migration/PHASE-6E1-REPORT.md) for timings, validation and provisional layers. D074 approves this batch.

## Phase 6E.2 project details

After a representative checkpoint on Alex Carter and Upcountry, both shared variants now cover all 14 routes. The [report](migration/PHASE-6E2-REPORT.md) separates container motion, provisional media and measured discrepancies. All 126 detail geometry comparisons passed. Keep the 15 required original videos and the earlier rights, interaction and calibration gates. D075 closes the 6E milestone.

## Phase 6F Contact, Resume and Playground

Contact preview and labels, Resume reveals and controls, and isolated Playground entry, pan and release are implemented locally. TypeScript, lint, 56 functional checks and 27 comparisons passed after affected reruns. Four CDP cases skipped outside Chromium. See the [report and proposed 6G priorities](migration/PHASE-6F-REPORT.md). Keep all outstanding assets, links and device checks open. Approved under D076. The 1.63px release difference remains provisional.

## Phase 6G approval and closure

Corrected tablet menu metrics, CTA falloff, fallback heading and booking layout, temporary case title overflow and Resume link movement. See [coverage, exceptions and remaining gates](migration/PHASE-6G-REPORT.md). D077 approves 6G and one Phase 6 checkpoint. Final review reconciled all 41 functional exclusions. Carry physical-device validation, performance and media gates forward.

## Phase 6 checkpoint and handover, 2026-12-18

- [x] Claude Code handover audit approved ([report](migration/CLAUDE-CODE-HANDOVER.md)).
- [x] D077 checkpoint executed: 93 closure-inventory files committed as 5c755d2 and pushed to migration/framer-to-nextjs only. No implementation file changed after the 6G report. 6G test results were reused, not rerun.
- [x] Reference integrity rechecked: 1,250 B/C files present with exact recorded byte counts; SHA-256 matched for all 567 screenshot captures and 296 downloaded assets; six approved Hero images matched their provenance hashes. The remaining originals (interaction captures, recording, inline snapshots, posters) have recorded sizes but no stored SHA-256 and were verified by size only.
- [x] Documentation reconciled (README, BLUEPRINT, ROADMAP, PROGRESS, DECISION-LOG, CLAUDE.md, handover) and committed separately as "docs: reconcile project status after Phase 6 checkpoint".
- [x] Phase 6H and 6H.1 homepage parity refinements approved under D078 and D079 and committed as `8245f4d` ("fix: refine homepage gradients and animation parity"); see the [6H report](migration/PHASE-6H-REPORT.md).
- [x] Phase 7A.1 (owner instruction, 2026-12-18) approved under D080 (2026-12-21) and committed as "feat: unify portfolio CTA and persistent navigation": the shared homepage CTA on all 16 project routes, the source Resume navigation, the asset-025 Contact gradient and a fixed global header on all 20 routes. Visual expectations for the 16 routes were reconciled to the shared CTA, and two pre-existing test-synchronization flakes were fixed. See the [7A.1 report](migration/PHASE-7A1-REPORT.md).
- [x] Phase 7A.2 (owner instruction, 2026-12-21) approved under D082 (2026-12-22) and committed as "fix: refine project CTA gradients and footer spacing": the source /work CTA framing on all 16 project routes (D081), the source bottom-edge blur on the listings and project pages (19 blur routes in total), the Contact footer ending and the Firefox unused font weight. One undiagnosed Firefox failure in 192 runs is carried to Phase 9. See the [7A.2 report](migration/PHASE-7A2-REPORT.md).
- [x] Phase 7A responsive audit (owner instruction, 2026-12-22) approved under D083 (2026-12-28) and committed as "fix: optimize responsive layouts and breakpoint behavior": all 20 routes at 32 widths in three engines, plus landscape, short, zoomed and text-resilience checks. Six discrepancies were fixed: the tablet header, the 360px pill wrap, footer and card title wraps, the Firefox Resume bullets and Contact sideways scroll. The Hero 630px minimum is retained as an intentional improvement. Enlarged-text clipping moves to Phase 8 (verified in Phase 9). Device behavior moves to Phase 7B. See the [7A report](migration/PHASE-7A-REPORT.md).
- [x] Phase 7B cursor, touch and device interactions (owner instruction, 2026-12-28): conditionally approved under D084 and finally approved under D085 (2026-12-28) with its closure batch (Resume work-card arrow matched to the source, final regression validation), and committed as "feat: refine cursor and device interactions". The source pointer dot now covers the whole homepage above the header, blur and menu; keyboard, Tab and scrollbar scrolling interrupt the Lenis glide after a wheel gesture; two Resume card hovers no longer stick after a tap. Physical-device checks are pending for Phase 7C. See the [7B report](migration/PHASE-7B-REPORT.md).
- [x] Phase 7C.1 Playground and automated responsive QA (owner instruction, 2026-12-28): approved under D086 and committed as "fix: refine playground gestures and dynamic viewport behavior". Playground follows the visible viewport (`100dvh` with a `100vh` fallback) and allows two-finger pinch zoom; WebKit drags no longer select text; the menu lock keeps the reading position through rotation. Gesture inertia matches the Phase 6F calibration. [Report](migration/PHASE-7C1-REPORT.md)
- [x] Phase 7 closed under D087 (2026-12-28): "Responsive and interaction implementation complete; browser-emulated validation passed; physical-device validation deferred to Phase 9." Final validation: development 608 passed, 15 skipped, 1 intermittent Firefox harness failure (not reproduced in 62 reruns); production 582 passed, 42 skipped, 0 failed; visual 225 passed, 27 skipped. Phase 7C.2 device testing moved to Phase 9 as a required gate. [Closure](migration/PHASE-7-CLOSURE.md)
- [ ] Phase 7D Framer asset recovery and integration: read-only discovery completed (D087); Phase 7D.1 reconciled the inventory (404 logical records) and created the verified local reference backup (D088), approved under D089 ([report](migration/PHASE-7D1-REPORT.md)). Phase 7D.2 created the master asset archive, recovered the nine missing assets for archival, set up portable tools and integrated the eleven Phosphor icons (D089); it is approved and closed under D090 with the homepage Recent works hover, Resume social hover and location tint corrections ([report](migration/PHASE-7D2-REPORT.md)), committed as "feat: recover portfolio assets and restore original iconography". Phase 7D.3 (D091) integrated 232 original assets as optimized local derivatives in the established order: favicon and sharing images, Playground artwork, homepage artwork, listings, project details, portraits, technology logos with their hover variants, plus the hover sound and the CV PDF. Three missed hover logos were recovered to the archive. Approved and closed under D092 (2026-12-30) with the closure corrections: footer icon opacity .7 as on the source, the remaining `next/image` assets moved to pre-built derivatives (236 integrated, 674 derivatives, 40.56 MB, `public/images` retired), a narrowed Firefox test-helper exclusion with re-verification, a reconciled 407-record inventory and a supplemental verified backup. Committed as "feat: integrate original portfolio imagery and media assets" ([report](migration/PHASE-7D3-REPORT.md)). Videos and fonts remain separate gates; Phase 7D.4 video recovery is prepared only ([readiness](migration/PHASE-7D4-VIDEO-READINESS.md)). Phase 7D.4A (D093, 2026-12-30) verified the showreel master and encoded five archived candidates. Recommended: 1080p60 H.264 CRF 23 (14.1 MB, −71.8%) plus 720p60 for phones (7.6 MB). The integration plan and the prioritized 28-video export checklist are written; approved under D094 ([report](migration/PHASE-7D4A-REPORT.md)). Phase 7D.4B (D094) integrated the showreel as a native lazy video: 1080p from 810px, 720p below, a first-frame poster, playback while visible, and a play/pause control under reduced motion. Approved and closed under D095 with a frame-72 poster, reduced-data 720p selection, an MP4-unsupported fallback, a narrowed WebKit loop workaround and a static-export assessment. Production media is 62.66 MB. Committed as "feat: integrate optimized responsive homepage showreel" ([report](migration/PHASE-7D4B-REPORT.md)). Phase 7D.4C (Mux recovery) is authorized under D095 and waits for its detailed instruction. Required later: the universal pause control (Phase 8) and a full-suite re-run (Phase 7D.7, Phase 9).
- [ ] Proposed media and hosting decisions P021–P027 in the [decision log](DECISION-LOG.md) await detailed assessment. They authorize nothing.
- [ ] Release blockers unchanged: 15 original videos and master mapping, rights for about 350 assets, General Sans kit, CV approval, four external destinations, external reference backup, hosting eligibility and deployment.
