import type { SourceImageAttributes } from "@/components/media/source-image";

// Field order and intrinsic heights audited on /playground. Every original is 585px wide.
export const artwork = [
  [223, 731], [224, 439], [228, 731], [227, 878], [226, 585],
  [225, 819], [229, 731], [230, 390], [215, 679], [214, 848],
  [213, 819], [212, 731], [211, 350], [216, 603], [217, 745],
  [218, 819], [219, 330], [220, 819], [221, 439], [222, 398],
] as const;

export const playgroundArtworkIds = artwork.map(([id]) => id);
export type ArtworkImages = Record<number, SourceImageAttributes>;

// Each artwork renders at most the tile size: 200px, 300px from 810px, 400px from 1728px.
export const artworkSizes = "(min-width: 1728px) 400px, (min-width: 810px) 300px, 200px";
