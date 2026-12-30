import { SourceImage, sourceImageAttributes } from "@/components/media/source-image";
import { BookingContactLink } from "./booking-contact-link";

// Kept apart from elements.tsx so client components that use TextLink do not bundle the media manifest.
export function BookingLink({ variant = "inline" }: { variant?: "inline" | "contact" }) {
  const isContact = variant === "contact";

  const href = "https://cal.com/katepearzel/call";

  if (isContact) return <BookingContactLink href={href} portrait={sourceImageAttributes("asset-034")} />;
  return (
    <a className="booking-link" href={href}>
      <SourceImage asset="asset-034" alt="Kate Pearzel" sizes="64px" />
      <span>Book a call</span>
    </a>
  );
}
