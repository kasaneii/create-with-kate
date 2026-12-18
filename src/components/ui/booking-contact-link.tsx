"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FocusEvent } from "react";

/**
 * Variant sequence of the source "CTA Button" component (Phase 6H):
 * entering Default shows Start State, which advances to End State after
 * 500ms. Leaving Start State also lands on End State; only leaving End State
 * returns to Default. Keyboard focus follows the same sequence and blur
 * resets it, keeping the approved focus-visible behavior.
 */
type BookingState = "default" | "start" | "end";

const endDelay = 500;

export function BookingContactLink({ href, portrait }: { href: string; portrait: string }) {
  const [state, setState] = useState<BookingState>("default");
  const link = useRef<HTMLAnchorElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const clear = () => {
    window.clearTimeout(timer.current);
    timer.current = undefined;
  };
  const start = () => {
    if (state !== "default") return;
    setState("start");
    clear();
    timer.current = window.setTimeout(() => setState("end"), endDelay);
  };
  const leave = () => {
    clear();
    setState(state === "start" ? "end" : "default");
  };
  const focus = (event: FocusEvent<HTMLAnchorElement>) => {
    if (event.currentTarget.matches(":focus-visible")) start();
  };
  const blur = () => {
    clear();
    setState("default");
  };

  // Until hydration marks the link ready, CSS lets keyboard focus reach End State directly.
  useEffect(() => {
    const element = link.current;
    element?.setAttribute("data-booking-ready", "");
    return () => {
      window.clearTimeout(timer.current);
      element?.removeAttribute("data-booking-ready");
    };
  }, []);

  return (
    <a
      ref={link}
      className="booking-link-contact"
      href={href}
      data-booking-state={state}
      onMouseEnter={start}
      onMouseLeave={leave}
      onFocus={focus}
      onBlur={blur}
    >
      <span className="booking-contact-mask">
        <span className="booking-contact-label">Book a call</span>
      </span>
      <span className="booking-contact-people" aria-hidden="true" data-motion-target="booking-people">
        <span className="booking-contact-avatar">
          <Image src={portrait} alt="" width={96} height={96} />
        </span>
        <span className="booking-contact-plus">+</span>
        <span className="booking-contact-guest"><span>YOU</span></span>
        <span className="booking-contact-talk">LET&rsquo;S TALK!</span>
      </span>
    </a>
  );
}
