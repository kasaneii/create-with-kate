# Phase 5F — Comprehensive QA and checkpoint review

Phase 5E is approved under D066. Phase 5F covers structural and functional QA for the existing implementation. Phase 5 checkpoint approval, Phase 6 and deployment remain separate owner decisions.

## Development previews and route inventory

| Audited route | Development | Local production |
| --- | --- | --- |
| `/case-study/molly` | [Preview](http://127.0.0.1:3000/case-study/molly) | [Preview](http://127.0.0.1:3101/case-study/molly) |
| `/case-study/oh-japan` | [Preview](http://127.0.0.1:3000/case-study/oh-japan) | [Preview](http://127.0.0.1:3101/case-study/oh-japan) |
| `/case-study/upcountry-manpower-agency` | [Preview](http://127.0.0.1:3000/case-study/upcountry-manpower-agency) | [Preview](http://127.0.0.1:3101/case-study/upcountry-manpower-agency) |
| `/case-study` | [Preview](http://127.0.0.1:3000/case-study) | [Preview](http://127.0.0.1:3101/case-study) |
| `/contact` | [Preview](http://127.0.0.1:3000/contact) | [Preview](http://127.0.0.1:3101/contact) |
| `/` | [Preview](http://127.0.0.1:3000/) | [Preview](http://127.0.0.1:3101/) |
| `/playground` | [Preview](http://127.0.0.1:3000/playground) | [Preview](http://127.0.0.1:3101/playground) |
| `/resume` | [Preview](http://127.0.0.1:3000/resume) | [Preview](http://127.0.0.1:3101/resume) |
| `/work/alex-carter` | [Preview](http://127.0.0.1:3000/work/alex-carter) | [Preview](http://127.0.0.1:3101/work/alex-carter) |
| `/work/jaruda-aesthetics` | [Preview](http://127.0.0.1:3000/work/jaruda-aesthetics) | [Preview](http://127.0.0.1:3101/work/jaruda-aesthetics) |
| `/work/lumenvoice` | [Preview](http://127.0.0.1:3000/work/lumenvoice) | [Preview](http://127.0.0.1:3101/work/lumenvoice) |
| `/work/maxsupport` | [Preview](http://127.0.0.1:3000/work/maxsupport) | [Preview](http://127.0.0.1:3101/work/maxsupport) |
| `/work/pink-parlour` | [Preview](http://127.0.0.1:3000/work/pink-parlour) | [Preview](http://127.0.0.1:3101/work/pink-parlour) |
| `/work/pruvia-marketing` | [Preview](http://127.0.0.1:3000/work/pruvia-marketing) | [Preview](http://127.0.0.1:3101/work/pruvia-marketing) |
| `/work/riceville-autobody-trailer-llc` | [Preview](http://127.0.0.1:3000/work/riceville-autobody-trailer-llc) | [Preview](http://127.0.0.1:3101/work/riceville-autobody-trailer-llc) |
| `/work/sevendollarsites` | [Preview](http://127.0.0.1:3000/work/sevendollarsites) | [Preview](http://127.0.0.1:3101/work/sevendollarsites) |
| `/work/techsourcify` | [Preview](http://127.0.0.1:3000/work/techsourcify) | [Preview](http://127.0.0.1:3101/work/techsourcify) |
| `/work/the-builder-brand` | [Preview](http://127.0.0.1:3000/work/the-builder-brand) | [Preview](http://127.0.0.1:3101/work/the-builder-brand) |
| `/work/twlvone` | [Preview](http://127.0.0.1:3000/work/twlvone) | [Preview](http://127.0.0.1:3101/work/twlvone) |
| `/work` | [Preview](http://127.0.0.1:3000/work) | [Preview](http://127.0.0.1:3101/work) |

[Development component gallery](http://127.0.0.1:3000/dev/components)

The malformed source path `/work/:yIyi0lGqy` returned 404 in all three browsers in both modes. The development gallery rendered in all three engines and returned 404 in production across all three.

## Validation coverage and results

| Coverage | Development | Local production |
| --- | --- | --- |
| Route smoke, responsive shell, internal link targets, across all three engines | 540 visits across 27 matrix cases | 540 visits across 27 matrix cases |
| Functional cases outside the nine-width route matrix | 166 passed | 157 passed |
| Total Playwright cases including matrix | 193 passed, 5 skipped, 0 unresolved | 184 passed, 14 skipped, 0 unresolved |
| Chromium visual comparison suite | 225 passed, 27 skipped, 0 unresolved | Detailed screenshots and geometry used development capture conditions |

Development skips are the three production-only gallery 404 checks and two Firefox/WebKit native touch cases. Production skips are nine development gallery cases, three development ScrollTrigger fixture cases, and the same two non-CDP touch cases. The 27 opt-in whole-page exact-pixel cases remain disabled pending final art, fonts and motion. Physical-device touch and hardware trackpad timing remain unverified. The WebKit development recheck passed both cases after the browser-cancellation guard change. Chromium reference geometry did not run on Firefox or WebKit.

The three engines used DPR 1, en-US, Asia/Manila, and the audited pairs 1920/1440/1280/1024 × 1000 and 768/430/390/375/320 × 900. Each matrix case exercises all 20 routes. It checks direct HTTP status and paths, redirect behavior, a visible main and heading, shared footer presence, document width, Playground viewport height, internal links and destination IDs. The gallery and malformed route have separate HTTP tests. Interaction coverage uses representative widths. The shared shell, homepage and Upcountry checks also cover intermediate breakpoints, including 809/810, 1199/1200 and 1727/1728px with adjacent widths. A separate Chromium Playground probe confirmed all nine boundary and adjacent widths.

The Chromium visual suite checks original screenshot hashes and preserved DOM measurements for titles, typography, wrapping, major sections, media and shared chrome. At the accepted capture conditions the established maxima are approximately 0.83 CSS px for homepage positions after source-motion and approved-reflow normalization, 0.57 for the listings, 0.56 for deterministic detail measurements, 0.17 for Contact, 0.40 for Resume components and 1 for its total height, and 0.13 for the Playground field and 1 for its header. The source-vs-local results exclude known provisional art, deferred effects and approved layout changes.

The owner-approved deviations remain in place. The No-Code Builder pill wraps at 320px and testimonial widths are constrained at 375/320px. Upcountry's Year/facts stay inside the mobile viewport. Maxsupport and LumenVoice preserve the full title at 320px, and Techsourcify wraps at 390/375/320px. Resume preserves standalone footer behavior. See the [decision log](../DECISION-LOG.md) and [approved deviations](13-APPROVED-DEVIATIONS.md).

## Regression corrections

- **Work detail grid in Firefox.** The shared panel's implicit auto minimum let nested content expand past the Work page column. At 390px, Alex Carter's panel was 974.78 CSS px and the document was 995 CSS px. Giving the panel a single `minmax(0, 1fr)` track reduced them to 350px and 390px respectively, with and without scripts. The panel now reflows within its container without global overflow hiding. The case-study template is outside the change. Before and after captures are in `.git/phase5f/firefox-alex-{before,after}[-no-js].png`. The before captures reproduce the previous implicit grid rule with an isolated local CSS override.
- **Playground wheel test.** Firefox translated Playwright's requested 100px into an 83.33px DOM delta. The test now reads the delivered event and checks the exact expected shift from the existing audited scale and cap. It still detects duplicate handling and checks that ordinary Lenis scrolling resumes off Playground. Playground runtime behavior stays unchanged.
- **Script-free tests.** Firefox could stall while resolving the page's font promise from a script-disabled context. The two affected tests poll the FontFaceSet status to verify font settlement while preserving the text, media and overflow assertions.
- **WebKit route transitions in the test fixture.** Two development cases reported WebKit's `Load request cancelled` while replacing images or fonts during successful navigation. The browser error fixture now classifies that exact engine string for image and font requests only. HTTP failures and other request failures remain reported. Both navigation cases passed on recheck.
- **Runner contention.** The first overlapping runs hit timeouts and were interrupted. The initial production run completed with 170 passes, 14 skips and 14 Firefox failures, covering the overflow and test-harness issues above. The final runs were serialized without changing geometry thresholds. Final results appear in the table.

## Navigation, Playground and scroll architecture

The internal navigation matrix found no unexpected paths or missing anchors. The functional suite exercised the desktop and mobile menus, keyboard focus and restoration, footer, homepage project links, all 14 listing cards, project Previous/Next links, hero anchors, both approved wraparound links, Contact actions and Playground entry/exit. It checks the eight Resume anchor targets, samples pointer and keyboard anchor activation, and uses a Clipboard API stub to verify the exact copied address and confirmation across all three engines. The CV stays provisional. A separate history probe restored Contact from a 600 CSS px scroll position after visiting Playground in all three engines.

All three engines exercised Playground drag and cursor changes, wheel pan, keyboard pan beyond multiple tiles, reduced motion and repeated entry and scrolling handoff. Chromium additionally passed simulated native touch movement and cancellation. No physical device was exercised.

Exact Playground easing, release inertia, blur and entry motion remain assigned to Phase 6. The locally clipped field extends beyond the viewport intentionally. Direct field input uses no second GSAP loop or Lenis instance. A single provider owns Lenis, registers one GSAP ticker callback, subscribes ScrollTrigger updates and tears down its listener and ticker on preference changes. The fixture and interaction results verify observable lifecycle behavior, including nested native scroll, overlay lock/release, native reduced-motion fallback, and route and hash history.

## External destinations

HTTP GET checks covered 34 distinct rendered destinations. Three more actions, two email URLs and one telephone URL, were checked syntactically. Thirty destinations returned HTTP 200, including both Cal.com links, Contra, GitHub and most project sites. A successful Figma response confirms the initial HTTP response only. No external form, booking, email or call action was performed.

| Destination | Result | Status |
| --- | --- | --- |
| [Dribbble profile](https://dribbble.com/createwithkate) | HTTP 404 | Confirm the intended replacement. |
| [Maxsupport project](https://maxsupport.com.ph/max-2022/) | HTTP 500 | The destination was unavailable during the check. Reconfirm with the owner or site operator. |
| [LinkedIn profile](https://www.linkedin.com/in/kate-pearzel-cayabyab-aa7609177/) | HTTP 999 | Automated access was restricted. Destination remains unverified. |
| [Portfolio domain](https://www.katepearzel.com/) | TLS handshake failed | Destination remains unverified from this environment. |

The URLs remain as audited. Framer-hosted project sites are outbound links. The measured initial route loads issued no third-party resource requests in either mode. User-initiated outbound destinations remain external. The exact destination results and route placements are under `.git/phase5f/external-links.json`.

## Assets and remaining release requirements

- All 1,250 original reference hashes and all six approved Hero image hashes match. Shared branding, portrait and cleared local fonts remain available.
- All 15 original videos remain mandatory. Homepage, listings and detail pages need approved artwork, marks, posters, previews and playback. Keep original-to-placement mapping and independent delivery open. Playground still needs rights for its 20 locally retained audit images. Homepage ticker artwork, Contact CTA gradient, Work History imagery, and outstanding marks and icons across the site remain provisional.
- Resume's original PDF is retained for audit. Production distribution requires clearance and download integration. The email control retains scoped Inter Display fallback until the official General Sans Regular web kit and an ITF-compatible delivery workflow are available.
- The [consolidated asset inventory](04-ASSET-INVENTORY.md) identifies affected routes, exact files, availability and next actions. The proposed checkpoint contains code, tests and documents. Media and typography requirements still block release.

## Repository and proposed checkpoint

The verified origin is `kasaneii/create-with-kate`. The reviewed branch, `migration/framer-to-nextjs`, and its live remote matched the approved checkpoint `ee490dc6cec6ae2b2b6fe971b5fabe971287137a`. Local and remote main matched `0bada3c`. Repository author is Kate Pearzel Cayabyab with the `kasaneii` GitHub noreply address. Both GitHub accounts passed live authentication. The local helper selects `kasaneii`, `ax-support` remains GitHub CLI default, and the global Git configuration's before/after hashes matched.

TypeScript, ESLint and the production build passed. The npm dependency tree and audit found zero vulnerabilities. The existing owner-approved transitive development exceptions remain `gensync@1.0.0-beta.2` and `resolve@2.0.0-next.7`. ESLint 9 remains pinned for peer compatibility. No package was added or upgraded. Git whitespace and integrity checks reported no error. Git reported Windows LF-to-CRLF conversion notices and a dangling blob. The Playwright runner reported the inherited NO_COLOR/FORCE_COLOR notice.

The proposed checkpoint contains **61 files** (52 added, 9 modified), totaling **366,227 bytes** of working-tree content. `src/` 35 files (118,366 bytes), `tests/` 11 files (66,083 bytes), `docs/` 15 files (181,778 bytes). The per-file byte counts and status are in `.git/phase5f/checkpoint-inventory.json`.

Keep the audit and browser binaries, raw restricted fonts, CV/video candidates, build and test outputs, generated screenshots and credentials out of Git. The per-file inventory and QA evidence are under `.git/phase5f/`. Existing Chromium per-route crops, full-page comparisons and measurements are under `.git/phase*/visual/`.

## Closure recommendation and Phase 6 readiness

Recommend Phase 5 structural closure and a separate owner-approved Git checkpoint. The index is empty and work remains uncommitted. Asset, font, motion and physical-device requirements remain open for later phases and release.

Once Phase 6 is authorized, start with GSAP/Lenis lifecycle, navigation and anchors. Calibrate the Hero/loader/Introduction and the original canvas and grain using the preserved evidence. Then work through sticky and scroll-triggered compositions, the homepage tickers and local Playground timing. Finish asset-dependent hover and playback once cleared sources and mapped originals are available. Keep reduced-motion and native-touch alternatives verifiable in each batch. [Motion inventory](animation-inventory.md) · [Calibration evidence](12-ANIMATION-CALIBRATION.md)
