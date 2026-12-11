import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Image from "next/image";
export function ArrowIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5" /></svg>; }
interface LinkProps extends ComponentPropsWithoutRef<"a"> { variant?: "text" | "contact" }
export function TextLink({ variant = "text", className = "", ...props }: LinkProps) { return <a className={"text-link text-link-" + variant + " " + className} {...props} />; }
export function Tag({ children }: { children: ReactNode }) { return <span className="service-tag">{children}</span>; }
export function SectionHeading({ children }: { children: ReactNode }) { return <h2 className="section-heading">{children}</h2>; }
export function Label({ children }: { children: ReactNode }) { return <span className="component-label">{children}</span>; }
interface MediaFrameProps { children: ReactNode; ratio?: "wide" | "square"; className?: string }
export function MediaFrame({ children, ratio = "wide", className = "" }: MediaFrameProps) { return <div className={"media-frame media-" + ratio + " " + className}>{children}</div>; }
interface ProjectCardProps { title: string; href: string; children: ReactNode; description?: string }
export function ProjectCard({ title, href, children, description }: ProjectCardProps) { return <article className="project-card"><a href={href}><MediaFrame>{children}</MediaFrame><h3>{title}</h3>{description && <p>{description}</p>}</a></article>; }
interface Fact { label: string; value: string }
export function ProjectFacts({ facts }: { facts: readonly Fact[] }) { return <dl className="project-facts">{facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>; }
export function BookingLink() { return <a className="booking-link" href="https://cal.com/katepearzel/call"><Image src="/images/kate-booking-portrait.jpg" alt="Kate Pearzel" width={64} height={64} /><span>Book a call</span></a>; }
