import type { CSSProperties } from "react";
import manifest from "./media-manifest.json";

// Phase 7D.3 (D091): original portfolio artwork served from optimized static derivatives
// (scripts/media/build-media.mjs). The derivatives are pre-built at the widths each
// placement needs, so the page uses a plain responsive <img> rather than a runtime
// image optimizer, which keeps the output independent of the hosting provider.

export type SourceAssetId = keyof typeof manifest;

type MediaEntry = { base: string; ext: string; widths: number[]; width: number | null; height: number | null };

type SourceImageProps = {
  asset: SourceAssetId;
  /** Source alt text; decorative images keep the empty default. */
  alt?: string;
  /** How wide the image renders at each breakpoint, measured on the original site. */
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  /** Above-the-fold images load eagerly; everything else is lazy. */
  eager?: boolean;
  draggable?: boolean;
};

export function sourceMedia(asset: SourceAssetId) {
  return manifest[asset] as MediaEntry;
}

export function sourceImageUrl(asset: SourceAssetId) {
  const media = sourceMedia(asset);
  return media.ext === "svg" ? `${media.base}.svg` : `${media.base}-${media.widths[media.widths.length - 1]}.${media.ext}`;
}

/** Plain attributes for client components, so they receive only the entries they render. */
export type SourceImageAttributes = { src: string; srcSet?: string; width?: number; height?: number };

export function sourceImageAttributes(asset: SourceAssetId): SourceImageAttributes {
  const media = sourceMedia(asset);
  const srcSet = media.ext === "svg" ? undefined : media.widths.map(width => `${media.base}-${width}.${media.ext} ${width}w`).join(", ");
  return { src: sourceImageUrl(asset), srcSet, width: media.width ?? undefined, height: media.height ?? undefined };
}

export function SourceImage({ asset, alt = "", sizes, className, style, eager = false, draggable }: SourceImageProps) {
  const { src, srcSet, width, height } = sourceImageAttributes(asset);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- pre-optimized static derivatives with their own srcset (D091)
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={width}
      height={height}
      alt={alt}
      className={className}
      style={style}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={draggable}
      data-source-asset={asset}
    />
  );
}
