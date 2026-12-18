"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import { menuFade, menuLinks, panelSlide } from "@/lib/animation/motion-curves";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { PhilippineClock } from "./philippine-clock";
const links = [["Home", "/"], ["Work", "/work"], ["Playground", "/playground"], ["Case Studies", "/case-study"], ["My Resume", "/resume"], ["Contact", "/contact"]] as const;
export function SiteHeader({ fixedTime, contactHref = "/contact" }: { fixedTime?: string; contactHref?: string }) {
 const [open, setOpen] = useState<"pointer" | "instant" | null>(null);
 const header = useRef<HTMLElement>(null);
 // Motion can be disabled mid-entry. Re-enabling it must not hide focused links.
 useLayoutEffect(() => {
  const node = header.current;
  if (!node) return;
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const settle = () => { node.dataset.entered = ""; };
  if (preference.matches) settle();
  preference.addEventListener("change", settle);
  return () => preference.removeEventListener("change", settle);
 }, []);
 const dialog = useRef<HTMLDialogElement>(null);
 const trigger = useRef<HTMLButtonElement>(null);
 const entrance = useRef<gsap.core.Timeline | null>(null);
 const exit = useRef<gsap.core.Tween | null>(null);
 const { lock } = useSmoothScroll();
 const pathname = usePathname();
 const scrollsWithPage = pathname === "/contact" || pathname === "/work" || pathname.startsWith("/work/");

 useLayoutEffect(() => {
  const node = dialog.current;
  if (!open || !node) return;
  const opener = trigger.current;
  node.showModal();
  const release = lock();
  return () => {
   node.close();
   release();
   opener?.focus({ preventScroll: true });
  };
 }, [open, lock]);

 useGSAP(() => {
  if (open !== "pointer") return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;

  // Keep the focused close control outside the translating and fading layers.
  const timeline = gsap.timeline({ id: "navigation-entry" })
   .from(".menu-surface", { opacity: 0, duration: .8, ease: menuFade }, 0)
   .from(".menu-brand", { scale: 2, opacity: .001, duration: 1, ease: panelSlide }, 0)
   .from(".menu-panel", { x: 2000, opacity: .001, duration: 1, ease: panelSlide, clearProps: "transform,opacity" }, .1)
   .from(".menu-list ul", { x: 10, opacity: .001, duration: .9, ease: menuLinks, clearProps: "transform,opacity" }, .8);
  entrance.current = timeline;
  exit.current = gsap.to(".menu-surface", {
   paused: true, opacity: 0, duration: .8, ease: menuFade, onComplete: () => setOpen(null),
  });

  const settle = () => {
   timeline.progress(1);
   if (exit.current?.isActive()) setOpen(null);
  };
  reduced.addEventListener("change", settle);
  return () => {
   reduced.removeEventListener("change", settle);
   entrance.current = null;
   exit.current = null;
  };
 }, { scope: dialog, dependencies: [open], revertOnUpdate: true });

 function dismiss(event: React.MouseEvent) {
  if (!event.detail || !exit.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
   setOpen(null);
   return;
  }
  entrance.current?.pause();
  exit.current.play();
 }

 return <>
 <header ref={header} className="site-header" data-scroll-with-page={scrollsWithPage || undefined} data-standalone={pathname === "/resume" || undefined} aria-label="Site header" onFocusCapture={event => {
  event.currentTarget.dataset.entered = "";
 }}>
  <div className="header-location"><span>Based in PH</span><PhilippineClock fixedTime={fixedTime} /></div>
  <Link className="header-identity" href="/" prefetch={false}><span className="identity-desktop">Kate Pearzel - Designer &amp; Developer</span><span className="identity-mobile">Kate Pearzel</span></Link>
  <div className="header-actions">
   <a className="header-contact rolling-label" href={contactHref} aria-label="GET IN TOUCH"><span data-label="GET IN TOUCH">GET IN TOUCH</span></a>
   <button ref={trigger} className="menu-trigger" type="button" aria-label="Open menu" aria-controls="site-menu" aria-expanded={!!open} onClick={event => setOpen(event.detail ? "pointer" : "instant")}><span/><span/><span/></button>
  </div>
 </header>
 <noscript>
  <details className="native-menu">
   <summary>Menu</summary>
   <nav aria-label="Main">{links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
  </details>
 </noscript>
 <dialog id="site-menu" ref={dialog} className="site-menu" aria-label="Main navigation"
  onCancel={event => { event.preventDefault(); setOpen(null); }}
  onKeyDown={event => {
   if (event.key !== "Tab") return;
   event.preventDefault();
   if (exit.current?.isActive()) {
    setOpen(null);
    return;
   }
   entrance.current?.progress(1);
   // WebKit can skip anchors in the native dialog tab order.
   const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(".menu-close, a[href]"));
   const current = items.indexOf(document.activeElement as HTMLElement);
   const next = (current + (event.shiftKey ? -1 : 1) + items.length) % items.length;
   items[next]?.focus();
  }}
  onFocusCapture={event => {
   if (event.target.closest(".menu-panel")) entrance.current?.progress(1);
  }}>
  <button className="menu-close" type="button" aria-label="Close menu" onClick={dismiss} autoFocus><span/><span/></button>
  <div className="menu-surface">
   <button className="menu-backdrop" aria-label="Close navigation backdrop" onClick={dismiss} tabIndex={-1}><span className="menu-brand">Create with Kate<small>A design developer, redefining digital</small></span></button>
   <div className="menu-panel" data-native-scroll>
    <nav className="menu-list" aria-label="Main">
     <p className="menu-label">Menu</p>
     <ul>{links.map(([label, href]) => (
      <li key={href}>
       <Link href={href} prefetch={false} className="rolling-label" aria-label={label} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(null)}>
        <span data-label={label}>{label}</span>
       </Link>
      </li>
     ))}</ul>
    </nav>
    <div className="menu-details"><p className="menu-label">Let&apos;s talk</p><a className="menu-email" href="mailto:hello@katepearzel.com">hello@katepearzel.com<span aria-hidden="true">+</span></a><div className="menu-location"><span>Philippines (PH)</span><PhilippineClock fixedTime={fixedTime} /></div><div className="menu-socials"><p className="menu-label">Socials</p><a href="https://github.com/kasaneii">GitHub</a><a href="https://www.linkedin.com/in/kate-pearzel-cayabyab-aa7609177/">LinkedIn</a><a href="https://dribbble.com/createwithkate">Dribbble</a><a href="/resume">CV</a></div></div>
   </div>
  </div>
 </dialog>
 </>;
}
