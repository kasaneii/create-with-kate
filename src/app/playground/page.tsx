import type { Metadata } from "next";
import { ViewportBlur } from "@/components/inner-pages/viewport-blur";
import { SiteHeader } from "@/components/navigation/site-header";
import { PlaygroundField } from "./playground-field";
import "./playground.css";

export const metadata: Metadata = { title: "Playground \u2022 Experiments & Creative Web Projects \u2022 Kate Pearzel" };

export default function PlaygroundPage() {
  return (
    <div className="playground-shell">
      <SiteHeader contactHref="mailto:pearzelkate1300@gmail.com" />
      <main id="main-content" className="playground-page" tabIndex={-1}>
        <div className="playground-title">
          <h1>Playground</h1>
        </div>
        <PlaygroundField />
      </main>
      <ViewportBlur />
    </div>
  );
}
