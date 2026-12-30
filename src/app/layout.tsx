import type { Metadata } from "next";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import "lenis/dist/lenis.css";
import "./globals.css";
import { socialImages } from "./social-images";

export const metadata: Metadata = {
  title: "Create with Kate",
  description: "Pearzel Kate's personal portfolio.",
  robots: { index: false, follow: false },
  // Absolute sharing-image URLs resolve against the production domain (AGENTS.md).
  metadataBase: new URL("https://katepearzel.com"),
  // Source default: homepage and the eleven Work detail pages share this image.
  ...socialImages("home"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SmoothScrollProvider>{children}</SmoothScrollProvider></body></html>;
}
