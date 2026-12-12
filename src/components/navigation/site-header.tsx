"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { PhilippineClock } from "./philippine-clock";
const links = [["Home", "/"], ["Work", "/work"], ["Playground", "/playground"], ["Case Studies", "/case-study"], ["My Resume", "/resume"], ["Contact", "/contact"]] as const;
export function SiteHeader({ fixedTime, contactHref = "/contact" }: { fixedTime?: string; contactHref?: string }) {
 const [open, setOpen] = useState(false);
 const dialog = useRef<HTMLDialogElement>(null);
 const trigger = useRef<HTMLButtonElement>(null);
 const { lock } = useSmoothScroll();
 const pathname = usePathname();
 useEffect(() => {
  if (!open) return;
  const node = dialog.current;
  if (!node) return;
  const opener = trigger.current;
  node.showModal();
  const release = lock();
  return () => { node.close(); release(); opener?.focus(); };
 }, [open, lock]);
 return <>
 <header className="site-header" aria-label="Site header">
  <div className="header-location"><span>Based in PH</span><PhilippineClock fixedTime={fixedTime} /></div>
  <Link className="header-identity" href="/" prefetch={false}><span className="identity-desktop">Kate Pearzel - Designer &amp; Developer</span><span className="identity-mobile">Kate Pearzel</span></Link>
  <div className="header-actions"><a className="header-contact" href={contactHref}>GET IN TOUCH</a><button ref={trigger} className="menu-trigger" type="button" aria-label="Open menu" aria-controls="site-menu" aria-expanded={open} onClick={() => setOpen(true)}><span/><span/><span/></button></div>
 </header>
 <dialog id="site-menu" ref={dialog} className="site-menu" aria-label="Main navigation" onCancel={(event) => { event.preventDefault(); setOpen(false); }}>
  <button className="menu-backdrop" aria-label="Close navigation backdrop" onClick={() => setOpen(false)} tabIndex={-1}><span className="menu-brand">Create with Kate<small>A design developer, redefining digital</small></span></button>
  <div className="menu-panel" data-native-scroll>
   <button className="menu-close" type="button" aria-label="Close menu" onClick={() => setOpen(false)} autoFocus><span/><span/></button>
   <nav className="menu-list" aria-label="Main"><p className="menu-label">Menu</p><ul>{links.map(([label, href]) => <li key={href}><a href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</a></li>)}</ul></nav>
   <div className="menu-details"><p className="menu-label">Let&apos;s talk</p><a className="menu-email" href="mailto:hello@katepearzel.com">hello@katepearzel.com<span aria-hidden="true">+</span></a><div className="menu-location"><span>Philippines (PH)</span><PhilippineClock fixedTime={fixedTime} /></div><div className="menu-socials"><p className="menu-label">Socials</p><a href="https://github.com/kasaneii">GitHub</a><a href="https://www.linkedin.com/in/kate-pearzel-cayabyab-aa7609177/">LinkedIn</a><a href="https://dribbble.com/createwithkate">Dribbble</a><a href="/resume">CV</a></div></div>
  </div>
 </dialog>
 </>;
}
