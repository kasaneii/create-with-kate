import { BookingLink } from "@/components/ui/booking-link";
import { SectionHeading } from "@/components/ui/elements";
import { SourceImage, type SourceAssetId } from "@/components/media/source-image";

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

// The approved homepage CTA (D078/D079), shared by the homepage, the two project
// listings and all fourteen project details (Phase 7A.1, D080). The listing variant
// (Phase 7A.2, D081) is used on all sixteen project routes: same content and motion,
// with the source /work CTA framing. The section clips its gradient at its own
// edges, the gradient is cropped shorter, and phones keep 50px more space below
// Book a call. The homepage keeps the default framing and its rise into Testimonials.
export function HomeContact({ variant = "default" }: { variant?: "default" | "listing" }) {
  return (
    <section id="home-contact" className={variant === "listing" ? "home-contact home-contact-listing" : "home-contact"} aria-labelledby="home-contact-title" data-motion-target="contact-sticky" data-contact-variant={variant}>
      <div className="home-contact-art" aria-hidden="true">
        <SourceImage asset="asset-033" sizes="100vw" />
      </div>
      <div className="home-contact-content">
        <SectionHeading id="home-contact-title" className="home-contact-title" data-motion-target="contact-heading">
          Get in Touch
        </SectionHeading>
        <ul className="home-contact-labels" role="list">
          {contactLabels.map(label => <li key={label}>{label}</li>)}
        </ul>
        <BookingLink variant="contact" />
      </div>
      <ContactArtworkTicker />
    </section>
  );
}

export function ContactArtworkTicker() {
  return (
    <div className="home-contact-ticker" aria-hidden="true" data-motion-target="contact-ticker">
      <div className="home-contact-strip">
        <div className="home-contact-ticker-track">
          {tickerFrames.map(({ asset, width, height }) => (
            <div key={asset} style={{ width, height }}>
              <SourceImage asset={asset as SourceAssetId} className="source-cover" sizes={width + "px"} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
