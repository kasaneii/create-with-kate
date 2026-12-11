import type { ComponentPropsWithoutRef } from "react";
interface ContainerProps extends ComponentPropsWithoutRef<"div"> { gutter?: "page" | "section" }
export function Container({ gutter = "page", className = "", ...props }: ContainerProps) { return <div className={"container-" + gutter + " " + className} {...props} />; }
interface SectionProps extends ComponentPropsWithoutRef<"section"> { spacing?: "intro" | "history" | "service" }
export function Section({ spacing = "intro", className = "", ...props }: SectionProps) { return <section className={"section-" + spacing + " " + className} {...props} />; }
interface LayoutProps extends ComponentPropsWithoutRef<"div"> { layout?: "row" | "stack" | "grid" }
export function Layout({ layout = "stack", className = "", ...props }: LayoutProps) { return <div className={"layout-" + layout + " " + className} {...props} />; }
