import videoManifest from "./video-manifest.json";

// Phase 7D.4B (D094): the single place that turns built video renditions into URLs.
// The renditions are copied unchanged from the master archive by scripts/media/build-media.mjs.
// They are served from public/media by default. MEDIA_ORIGIN (a build-time https origin, unset by default)
// moves them to another static host without changing any component.

export type VideoAssetId = keyof typeof videoManifest;

export type VideoSource = {
  src: string;
  /** Smallest viewport width (CSS px) that uses this rendition; matches the CSS breakpoints. */
  minWidth: number;
  width: number;
  height: number;
  type: string;
};

function mediaOrigin() {
  const origin = process.env.MEDIA_ORIGIN?.trim();
  if (!origin) return "";
  const url = new URL(origin);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("MEDIA_ORIGIN must be a bare https origin, for example https://media.example.com");
  }
  return url.origin;
}

/** Renditions ordered from the smallest breakpoint up. */
export function videoSources(asset: VideoAssetId): VideoSource[] {
  const origin = mediaOrigin();
  return videoManifest[asset].sources
    .map(({ src, minWidth, width, height, type }) => ({ src: origin + src, minWidth, width, height, type }))
    .sort((a, b) => a.minWidth - b.minWidth);
}
