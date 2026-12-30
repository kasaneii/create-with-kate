import type { Metadata } from "next";
import { ViewportBlur } from "@/components/inner-pages/viewport-blur";
import { ContactArtworkTicker } from "@/components/home/home-contact";
import { ActionLink } from "@/components/inner-pages/action-link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SourceImage } from "@/components/media/source-image";
import { SiteHeader } from "@/components/navigation/site-header";
import "@/app/home-contact.css";
import { ContactContent } from "./contact-content";
import "./contact.css";
import { socialImages } from "../social-images";

export const metadata: Metadata = { title: "Contact \u2022 Work With Kate Pearzel", ...socialImages("contact") };

const actions = [
  { label: "Book a call with me", href: "https://cal.com/katepearzel/call" },
  { label: "Hire me on Contra", href: "https://contra.com/kate_pearzel_9csp0szm?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=kate_pearzel_9csp0szm" },
  { label: "Connect with me on LinkedIn", href: "https://www.linkedin.com/in/kate-pearzel-cayabyab-aa7609177/" },
  { label: "+63 950 505 1127", href: "tel:+639505051127" },
  { label: "hello@katepearzel.com", href: "mailto:hello@katepearzel.com" },
] as const;

const statuses = ["Available", "Call Me", "Support Ready", "Remote"];
const labels = ["COLLABORATE", "CREATE", "DESIGN", "CODE", "LAUNCH", "LET'S BEGIN"];

export default function ContactPage() {
  return (
    <div className="contact-page">
      <SiteHeader contactHref="mailto:pearzelkate1300@gmail.com" />
      <ContactContent>
        <section id="hero" tabIndex={-1} className="contact-page-hero" aria-labelledby="contact-page-title">
          <div className="contact-page-top">
            <div className="contact-page-status" data-motion-target="contact-status">
              <ul role="list">{statuses.map(status => <li key={status}>{status}</li>)}</ul>
            </div>
            <div className="contact-page-preview" aria-hidden="true">
              <div className="contact-preview-layer"><SourceImage asset="asset-209" className="source-cover contact-preview-image" sizes="100vw" eager /></div>
            </div>
            <ul className="contact-page-actions" role="list">
              {actions.map(action => <li key={action.href}><ActionLink rollLabel {...action} className="contact-page-action" /></li>)}
            </ul>
          </div>
          <div className="contact-page-heading">
            <h1 id="contact-page-title" data-motion-target="contact-page-heading">Contact Now</h1>
            <ul role="list">{labels.map(label => <li key={label}>{label}</li>)}</ul>
          </div>
        </section>
        {/* Source FAQ layer: asset-025, the homepage wave artwork, drawn upside down
            and rising above the dark band into the light hero (D078, Phase 7A.1). */}
        <div className="contact-page-graphic" aria-hidden="true">
          <div className="contact-page-art">
            <SourceImage asset="asset-025" sizes="100vw" />
          </div>
        </div>
        <ContactArtworkTicker />
      </ContactContent>
      <SiteFooter backToTopHref="#hero" />
      <ViewportBlur />
    </div>
  );
}
