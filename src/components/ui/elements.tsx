import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Image from "next/image";
export function ArrowIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5" /></svg>; }
interface LinkProps extends ComponentPropsWithoutRef<"a"> { variant?: "text" | "contact" }
export function TextLink({ variant = "text", className = "", ...props }: LinkProps) { return <a className={"text-link text-link-" + variant + " " + className} {...props} />; }
interface TagProps { children: ReactNode; variant?: "service" | "discipline" }
export function Tag({ children, variant = "service" }: TagProps) {
  return <span className={variant === "discipline" ? "discipline-tag" : "service-tag"}>{children}</span>;
}
export function SectionHeading(props: ComponentPropsWithoutRef<"h2">) {
  return <h2 className="section-heading" {...props} />;
}
export function Label({ children }: { children: ReactNode }) { return <span className="component-label">{children}</span>; }
interface MediaFrameProps { children: ReactNode; ratio?: "wide" | "square"; className?: string }
export function MediaFrame({ children, ratio = "wide", className = "" }: MediaFrameProps) { return <div className={"media-frame media-" + ratio + " " + className}>{children}</div>; }
interface ProjectCardProps { title: string; href: string; children: ReactNode; description?: string }
export function ProjectCard({ title, href, children, description }: ProjectCardProps) { return <article className="project-card"><a href={href}><MediaFrame>{children}</MediaFrame><h3>{title}</h3>{description && <p>{description}</p>}</a></article>; }
interface Fact { label: string; value: string }
export function ProjectFacts({ facts }: { facts: readonly Fact[] }) { return <dl className="project-facts">{facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>; }
export function BookingLink({ variant = "inline" }: { variant?: "inline" | "contact" }) {
  const isContact = variant === "contact";
  const portrait = "/images/kate-booking-portrait.jpg";

  return (
    <a className={isContact ? "booking-link-contact" : "booking-link"} href="https://cal.com/katepearzel/call">
      {isContact ? (
        <>
          <span className="booking-contact-label">Book a call</span>
          <span className="booking-contact-people" aria-hidden="true" data-motion-target="booking-people">
            <Image src={portrait} alt="" width={96} height={96} />
            <span>+</span>
            <span className="booking-contact-guest">YOU</span>
          </span>
        </>
      ) : (
        <>
          <Image src={portrait} alt="Kate Pearzel" width={64} height={64} />
          <span>Book a call</span>
        </>
      )}
    </a>
  );
}
