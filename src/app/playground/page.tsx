import type { Metadata } from "next";
import { ViewportBlur } from "@/components/inner-pages/viewport-blur";
import { SiteHeader } from "@/components/navigation/site-header";
import { sourceImageAttributes, type SourceAssetId } from "@/components/media/source-image";
import { playgroundArtworkIds } from "./playground-artwork";
import { PlaygroundField } from "./playground-field";
import "./playground.css";
import { socialImages } from "../social-images";

export const metadata: Metadata = { title: "Playground \u2022 Experiments & Creative Web Projects \u2022 Kate Pearzel", ...socialImages("playground") };

export default function PlaygroundPage() {
  return (
    <div className="playground-shell">
      <SiteHeader contactHref="mailto:pearzelkate1300@gmail.com" />
      <main id="main-content" className="playground-page" tabIndex={-1}>
        <div className="playground-title">
          <h1>Playground</h1>
        </div>
        <PlaygroundField images={Object.fromEntries(playgroundArtworkIds.map(id => [id, sourceImageAttributes(`asset-${id}` as SourceAssetId)]))} />
      </main>
      <ViewportBlur />
    </div>
  );
}
