# Asset Inventory and Preservation

> Owner final approval - 2026-12-10: Phase 1 audit approved and closed; documentation checkpoint/push authorized. Video delivery is explicitly resequenced for initialization and non-video work. Mandatory originals, rights, endpoint confirmation and exact motion remain later dependent gates. Phase 2 awaits a separate start instruction. See [closure decisions](PHASE-1-CLOSURE.md).

[asset-manifest.json](asset-manifest.json) is the asset register: source URL, ID, source usage, variants, type/content type, byte size, dimensions when applicable, local path, hash, validation, duplicate and licensing status.

## Results and completeness

296 accessible URL records were downloaded successfully, representing 296 distinct SHA-256 byte hashes. Discovery normalized equivalent source URLs and preserved original image quality instead of downloading every resized rendition separately. Responsive variant URLs remain mapped in the manifest. No image was recompressed.

47 distinct inline SVG/DOM snapshots were retained. XML validation accepts 46. One technology heading snapshot contains HTML inside foreignObject with an HTML-style br tag and is not a standalone valid SVG file. Preserve it as reference-only markup; recreate the heading semantically from recorded text/styles. Do not ship it as an image. This is separate from the 296 validated downloads.

The initial audit recorded 15 distinct Mux HLS playback IDs without original exports; final iframe review expands the inventory to 28. For the original 15, both highest.mp4 and high.mp4 returned HTTP 404: 30 initial endpoint checks in [stream availability](evidence/stream-availability.json). The earlier before-implementation requirement is superseded by explicit owner resequencing: originals remain mandatory before dependent completion/deployment, but do not block initialization or non-video development. Posters and playback references are preserved. No stream reconstruction or substitute footage was attempted. This approved gap prevents claiming complete independent media readiness.

One directly accessible showreel MP4 was preserved (50,130,642 bytes). Public CV PDF, images, icons, social images, backgrounds and used font files were also preserved. The [storage inventory](storage-inventory.md) lists sizes and largest files. These counts are different categories, not a claim of 358 production-ready assets.

## Validation

Downloaded images were browser-decoded; font files passed format signature checks; MP4 passed container signature/metadata checks; PDF passed its signature and public response check. SHA-256 is retained per downloaded file. Final validation rechecks bytes and hashes. Signature validation alone does not certify every glyph, video frame or PDF page.

Font-face declarations include unused variants/subsets. Actual loaded fonts plus observed used-family/style/weight matches were preserved; no blanket permission to ship every declared font is implied. Inline XML validation is recorded in [final observations](evidence/final-observations.json).

## Rights and personal content

Owner-published portfolio references were preserved under audit authorization. Publication does not prove third-party reuse rights. Font licensing, client artwork/logos, screenshots, testimonial portraits and other third-party assets require production review. Do not mark them licensed simply because a download succeeded.

The public CV and page evidence contain owner-published contact information and employment history. They are intended audit content, not authentication credentials; review them before any later Git inclusion. No private contact source or account data was downloaded. Transient signed media parameters are redacted in saved evidence.

## Production plan and storage decision

After approval, map verified files to descriptive paths in public/images, public/icons, public/videos and public/fonts, retaining a source-to-production mapping. Use local licensed fonts and self-host required assets independently of Framer. Decide video encoding/hosting after original exports arrive; do not substitute generic placeholders or rely on Framer's runtime.

Normal Git is approved for reviewed docs/manifests/reusable scripts; the historical binary reference set stays local and excluded under the approved storage plan. Keep local originals and screenshots available for implementation. Do not bulk-stage them. No Git LFS, external storage or production asset directories were configured.

The initial 15-reference list remains in asset-manifest.json as historical evidence. The current complete 28-ID page/section map is video-inventory.json; resolve owner export identity/delivery before dependent media implementation. Rights clearance and the foreignObject reference-only classification remain explicit acceptance conditions.

## Final review correction and rights/storage disposition
Current video scope and every requested playback field are in [09-VIDEO-INVENTORY.md](09-VIDEO-INVENTORY.md). The original 296 downloads remain unchanged; 13 additional posters are in evidence/additional-video-metadata.json and references/video-posters/. Rights and font provenance are separately classified in [11-RIGHTS-REVIEW.md](11-RIGHTS-REVIEW.md). Rights isolation can allow initialization after authorization; production use still requires clearance. Updated storage/category totals are in [10-STORAGE-PLAN.md](10-STORAGE-PLAN.md). Earlier byte counts in this document describe the original snapshot.
