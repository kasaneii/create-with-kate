import Image from "next/image";
import { BookingLink, SectionHeading } from "@/components/ui/elements";

const contactLabels = ["COLLABORATE", "CREATE", "DESIGN", "CODE", "LAUNCH", "LET'S BEGIN"];

const tickerFrames = [
  { asset: "asset-035", width: 190, height: 136 },
  { asset: "asset-036", width: 190, height: 193 },
  { asset: "asset-037", width: 132, height: 193 },
  { asset: "asset-038", width: 154, height: 110 },
  { asset: "asset-039", width: 150, height: 193 },
  { asset: "asset-040", width: 165, height: 245 },
  { asset: "asset-041", width: 154, height: 110 },
  { asset: "asset-042", width: 132, height: 193 },
  { asset: "asset-043", width: 190, height: 136 },
] as const;

export function HomeContact({ showTicker = true, gradient = false }: { showTicker?: boolean; gradient?: boolean }) {
  return (
    <section id="home-contact" className="home-contact" aria-labelledby="home-contact-title" data-motion-target="contact-sticky">
      {gradient ? (
        <div className="home-contact-art" aria-hidden="true" data-source-asset="asset-033">
          <Image src="/images/home/contact-gradient.avif" alt="" width={2440} height={2851} sizes="100vw" />
        </div>
      ) : (
        <div className="home-contact-art" aria-hidden="true" data-source-asset="asset-033" data-media-state="provisional" />
      )}
      <div className="home-contact-content">
        <SectionHeading id="home-contact-title" className="home-contact-title" data-motion-target="contact-heading">
          Get in Touch
        </SectionHeading>
        <ul className="home-contact-labels" role="list">
          {contactLabels.map(label => <li key={label}>{label}</li>)}
        </ul>
        <BookingLink variant="contact" />
      </div>
      {showTicker && <ContactArtworkTicker />}
    </section>
  );
}

export function ContactArtworkTicker() {
  return (
    <div className="home-contact-ticker" aria-hidden="true" data-motion-target="contact-ticker" data-media-state="provisional">
      <div className="home-contact-strip">
        <div className="home-contact-ticker-track">
          {tickerFrames.map(({ asset, width, height }) => (
            <div key={asset} data-source-asset={asset} style={{ width, height }} />
          ))}
        </div>
      </div>
    </div>
  );
}
