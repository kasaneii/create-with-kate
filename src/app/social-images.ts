import type { Metadata } from "next";

// Phase 7D.3 (D091): the original Open Graph and Twitter images, optimized from the
// master archive (scripts/media/build-media.mjs). The source sets the same image for
// og:image and twitter:image with a large summary card and no alt text.
const sizes = { home: [1200, 630] } as const;

export function socialImages(name: "home" | "work" | "case-study" | "case-study-molly" | "case-study-oh-japan" | "case-study-upcountry" | "contact" | "playground" | "resume"): Pick<Metadata, "openGraph" | "twitter"> {
  const [width, height] = name === "home" ? sizes.home : [1920, 1080];
  const image = { url: `/media/social/${name}.jpg`, width, height };
  return { openGraph: { images: [image] }, twitter: { card: "summary_large_image", images: [image] } };
}
