# Phase 5D Contact and Resume

2026-12-12 (Asia/Manila). D063 approves the final Work heading reflows and the two wraparound links. D064 authorizes Contact and Resume. Both audited routes render in the local preview. The branch remains `migration/framer-to-nextjs`, uncommitted, above checkpoint `ee490dc6cec6ae2b2b6fe971b5fabe971287137a`. Main remains at `0bada3c`.

## Implemented routes and actions

- **[Contact](http://127.0.0.1:3000/contact)** includes the preview frame, status ticker, original action list, Contact Now heading and labels, decorative transition, project artwork ticker, and the shared header and footer. The Footer returns to `#hero`. Its source overlap and trailing page area are preserved. Keyboard focus reveals an overlapping footer tile.
- **[Resume](http://127.0.0.1:3000/resume)** includes the profile, About me, previous works, full-time and contract experience, Education, Skills, Stack, Recommendations and Contact. The eight source anchor targets and profile plus control are retained. Keyboard and pointer activation work, including the previously obstructed Experience link. The shared header and footer requested for the rebuild are extra chrome compared with the original standalone Resume. The profile anchor control occupies the center of the desktop header. The shared footer adds 664 CSS px below the original Resume content.
- Both pages use the shared action link with the existing ArrowIcon and their own audited card or row dimensions. Resume also uses the original copy-email interaction, with accessible feedback. The Contact artwork ticker reuses the existing homepage frames. The rollout adds no animation loop, Lenis instance, or external player.

## Destinations and wraps

| Work correction | Activated destination |
| --- | --- |
| LumenVoice Previous | `/work/techsourcify#hero` |
| Techsourcify Next | `/work/lumenvoice#hero` |

Both preserve their visible Previous or Next labels, have target-specific accessible names, and passed keyboard activation with the existing Lenis provider. They are owner-approved functional corrections. The original ends used a malformed URL. The two controls were the remaining project navigation gaps. Maxsupport retains D062 approval. D063 approves the 48px title-driven reflow at 320px for LumenVoice and 390, 375 and 320px for Techsourcify. Upcountry's mobile width correction still passes.

| Audited destination | Check |
| --- | --- |
| Contact booking `https://cal.com/katepearzel/call` | HTTP 200 |
| Resume booking `https://cal.com/pearzelkate/create-with-kate-discovery-call` | HTTP 200 |
| Contra profile with audited referral parameters | HTTP 200 after redirect to the profile work tab |
| LinkedIn Kate Pearzel Cayabyab profile | Exact audited href retained. Automated request returned 999, so profile availability was unverified |
| Dribbble `https://dribbble.com/createwithkate` | Exact audited href retained. HTTP 404 during the check |
| GitHub `https://github.com/kasaneii` | HTTP 200 |
| Resume portfolio `https://www.katepearzel.com/` | Exact audited href retained. TLS handshake failed during the check |
| Contact phone and email, `tel:+639505051127` and `mailto:hello@katepearzel.com` | Exact audited destinations checked locally. The Contact desktop header preserves its distinct audited email action. No call or message sent |

The original defined no Contact form. All Contact and Resume main-action hrefs were compared with the audit. Both booking links and external profiles were checked without submitting requests to book or contact anyone. The Resume uses `/work` for the original internal View all destination and preserves original outbound project and technology URLs.

## CV, font and media status

- **CV.** Asset-294 is the original 115,249-byte PDF 1.5 reference. Its retained bytes match the source audit SHA-256, and the source endpoint returned HTTP 200. Production distribution clearance remains pending. The original Download my cv control is present and inactive until the owner clears that exact PDF or provides its approved equivalent. [Asset inventory](04-ASSET-INVENTORY.md#phase-5d-contact-and-resume-placements)
- **General Sans.** The audited standalone email copy button requires Regular, weight 400, normal style at 40px/40px on the control. Its visible child text keeps its separately audited Jakarta face. The workspace and Downloads contain no authorized kit. Inter Display is the provisional control fallback. For integration, obtain the unmodified official `GeneralSans-Regular.woff2` web kit and its applicable ITF license under the owner's rights. The license permits serving the font for the licensee's own site with CSS embedding and restricts distribution of the raw file through repositories. Deliver through owner-controlled hosting or a protected build workflow. [Official General Sans kit](https://www.fontshare.com/fonts/general-sans) · [ITF Free Font License](https://www.fontshare.com/licenses/itf-ffl)
- **Artwork.** The approved profile portrait and shared fonts/branding are reused. The Contact portfolio image, gradient, ticker artwork and Resume portfolio, employer, school and stack art retain measured slots while rights remain pending. Shared source icons also remain provisional. All 15 original videos and existing project media requirements carry forward. Exact motion remains Phase 6. [Consolidated placements](04-ASSET-INVENTORY.md#phase-5d-contact-and-resume-placements)

## Nine-width validation

The figures below record the original Phase 5D implementation. The owner approved these results aside from the shared Résumé footer. [Phase 5E](PHASE-5E-REPORT.md#nine-width-chromium-comparison) documents its removal and the corrected heights.

Each height is source / local document CSS px. Resume maximum drift excludes the appended shared footer. Chromium used the audit's capture heights, DPR 1, locale and timezone. The comparison measures section bounds, profile, portrait, actions, footer placement and Work cards. About paragraphs also retain their audited line counts.

| Viewport | Contact height | Contact max delta | Resume height | Resume max delta |
| ---: | ---: | ---: | ---: | ---: |
| 1920 | 2786 / 2786 | 0.16 | 5760 / 6424 | 0.11 |
| 1440 | 2671 / 2671 | 0.14 | 5760 / 6424 | 0.11 |
| 1280 | 2645 / 2645 | 0.14 | 5760 / 6424 | 0.11 |
| 1024 | 2603 / 2603 | 0.10 | 5596 / 6260 | 0.39 |
| 768 | 2480 / 2479 | 0.09 | 5155 / 5819 | 0.09 |
| 430 | 2424 / 2424 | 0.06 | 5840 / 6504 | 0.14 |
| 390 | 2417 / 2417 | 0.08 | 6023 / 6686 | 0.17 |
| 375 | 2415 / 2415 | 0.06 | 6095 / 6759 | 0.17 |
| 320 | 2406 / 2406 | 0.06 | 6619 / 7282 | 0.20 |

TypeScript and ESLint passed. Chromium passed 32 functional checks including wraparound, both new pages, all 14 detail pages, listings and homepage regressions. The combined visual suite covers 171 measurements, including the 18 new route/width comparisons and existing approved detail, listing and homepage checks. All settled comparisons fit their viewport. Both pages retain content with JavaScript disabled. All 1,250 original reference hashes and six approved Hero hashes matched. Cross-browser and production-only validation remain in 5F.

Desktop and mobile full-page previews and comparisons are under `.git/phase5d/visual/{contact,resume}/{1920,390}/`. The source appears on the left of each `comparison.png`. Per-width `geometry.json` and local `.git/phase5d/destinations.json` record the measurements and external destination results. The original evidence remains intact.

Changed the Contact and Resume route modules and styles, added scoped inner-page action and Resume data/controls, reused the artwork ticker, activated the two Work links, and expanded Chromium validation. Updated the decisions, progress, roadmap, prior approval, approved deviations and asset inventory.

[Homepage](http://127.0.0.1:3000/) | [Work](http://127.0.0.1:3000/work) | [Case Studies](http://127.0.0.1:3000/case-study) | [LumenVoice](http://127.0.0.1:3000/work/lumenvoice) | [Techsourcify](http://127.0.0.1:3000/work/techsourcify) | [Component gallery](http://127.0.0.1:3000/dev/components)

## Phase 5E readiness

The original Playground is a viewport-height pannable image field with repeated tiles. The audit retained 20 unique images, assets 211 through 230. Production rights and final-placement clearance remain pending. Implement pointer drag and wheel pan with one gesture owner isolated from Lenis, test native touch panning and cancellation, and supply keyboard access and a reduced-motion path. Source drag/wheel moved the field while document scroll stayed at zero. Exact inertia and wrapping calibration remain later work. The owner authorized Phase 5E under D065. See the [Phase 5E report](PHASE-5E-REPORT.md). [Playground interaction evidence](12-ANIMATION-CALIBRATION.md#a14)
