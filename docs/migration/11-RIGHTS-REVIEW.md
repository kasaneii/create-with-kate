# Asset and Font Rights Review

> Final approval - 2026-12-10: Rights remain unresolved and can be isolated from initialization; clear each affected asset before production use.

Review categories are **inferred triage**, not ownership findings. No client contracts, stock licenses or owner attestations were supplied. Public Framer availability does not grant redistribution rights. [rights-inventory.json](rights-inventory.json) identifies every retained asset/inline reference and additional poster with route usage, labels, evidence basis and required action.

## Consolidated categories

| Review category | Retained records | Action |
| --- | --- | --- |
| Owner-created portfolio content candidate | 12 | Confirm provenance/rights before production use; no Phase 1 binary commit |
| Unknown licensing status | 75 | Confirm provenance/rights before production use; no Phase 1 binary commit |
| Client project imagery/video candidate | 142 | Confirm provenance/rights before production use; no Phase 1 binary commit |
| Third-party photograph candidate | 19 | Confirm provenance/rights before production use; no Phase 1 binary commit |
| Third-party icon/vector or owner lettering candidate | 54 | Confirm provenance/rights before production use; no Phase 1 binary commit |
| Open-source font candidate | 53 | Confirm provenance/rights before production use; no Phase 1 binary commit |
| Closed-source free-use font | 1 | Confirm provenance/rights before production use; no Phase 1 binary commit |

Owner-created candidates include published branding/social graphics/CV; owner authorship still needs confirmation. Client imagery/video needs permission to display project work and any embedded stock/brand/music material. Photo candidates need photographer/source license and appropriate portrait permission. Icon/vector candidates need pack/library license or owner provenance. Unknowns remain unknown; do not guess a stock source from an image or assume every SVG is open source.

## Fonts: observed weights and upstream licensing

| Family | Computed weights | Upstream classification/source |
| --- | --- | --- |
| Inter Display | 400, 500, 600, 700 | Inter family, OFL; verify exact retained file provenance — [Inter Display](https://github.com/rsms/inter/blob/master/LICENSE.txt) |
| Instrument Serif | 400 | Open source — SIL OFL 1.1 — [Instrument Serif](https://github.com/google/fonts/blob/main/ofl/instrumentserif/OFL.txt) |
| Plus Jakarta Sans | 400, 600, 700, 800 | Open source — SIL OFL 1.1 — [Plus Jakarta Sans](https://raw.githubusercontent.com/google/fonts/main/ofl/plusjakartasans/OFL.txt) |
| Inter | 400, 500 | Open source — SIL OFL 1.1 — [Inter](https://github.com/rsms/inter/blob/master/LICENSE.txt) |
| Cal Sans | 400 | Open source — SIL OFL 1.1 — [Cal Sans](https://raw.githubusercontent.com/google/fonts/main/ofl/calsans/OFL.txt) |
| General Sans | 400 | Closed source — ITF Free Font License; not OFL — [General Sans](https://www.fontshare.com/fonts/general-sans) |

Inter Variable UI weights 450/550 occur in Framer’s 404 UI, not the portfolio design system. Generic sans-serif fallbacks are not a separate verified custom family. Computed weights do not establish whether the browser synthesized a weight.

The linked Inter, Instrument Serif, Plus Jakarta Sans and Cal Sans upstream files identify SIL OFL 1.1. Retain required notices and verify exact file provenance/any reserved-name conditions before redistribution. No paid commercial font was positively identified; that is not proof all files are unrestricted. Inter Display should be matched to the actual Inter distribution before approval.

General Sans is explicitly **closed source** under the ITF Free Font License. Its official rendered page permits personal/commercial use and self-hosting, but restricts redistribution, modification, subsetting and format conversion. Keep its raw files out of a public Git repository unless permitted; acquire the licensed official kit under the owner’s rights and preserve it unmodified for website delivery. See the [official General Sans license](https://www.fontshare.com/fonts/general-sans) and local rendered evidence at evidence/fontshare-review.json. Do not treat it as OFL merely because it is free to use.

## Gates

Rights uncertainty does not require blocking Next.js initialization: foundation code, typed schemas and approved documentation can be isolated from uncleared media. Do not copy or deploy uncleared assets during implementation. Obtain owner confirmation for client work, photographs, icons, personal/CV content, soundtrack/embedded media and unknown assets before production use. Font-file acquisition/provenance and license handling must be completed before approved font integration. No licensing concern was marked resolved solely from publication or a successful download.

The consolidated JSON also lists 28 external video/export requirements separately from the 356 retained-file records. Their master/preview identities and client/audio/embedded-content permissions remain owner-confirmation items; these are references, not a claimed count of unique copyrighted masters.
