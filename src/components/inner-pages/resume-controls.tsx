"use client";

import { useEffect, useRef, useState } from "react";

const sections = [
  ["intro", "Intro"], ["about", "About"], ["work", "Work"], ["experience", "Experience"],
  ["education", "Education"], ["skills", "Skills"], ["stack", "Stack"], ["contact", "Contact"],
] as const;

// Source layout: four links, the toggle, four links. The toggle stays first in
// the DOM so keyboard order is toggle, then the eight sections in reading order.
export function ResumeNavigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const group = (from: number, to: number) => (
    <ul role="list">
      {sections.slice(from, to).map(([id, label]) => (
        <li key={id}>
          <a href={"#" + id} onClick={() => {
            // The source collapses after a selection on phones and stays open from tablet up.
            if (window.matchMedia("(width < 810px)").matches) setOpen(false);
          }}>{label}</a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="resume-navigation" data-open={open || undefined} onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <button ref={toggle} type="button" className="resume-nav-toggle" aria-label="Resume sections"
        aria-expanded={open} aria-controls="resume-sections" onClick={() => setOpen(value => !value)}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9m0-9l-9 9" /></svg>
      </button>
      <nav id="resume-sections" aria-label="Resume sections">
        {group(0, 4)}
        {group(4, 8)}
      </nav>
    </div>
  );
}

export function ResumeCopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), status === "Email copied" ? 1000 : 3000);
    return () => window.clearTimeout(timer);
  }, [status, attempt]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Copy unavailable");
    }
    setAttempt(value => value + 1);
  }

  return (
    <span className="resume-email-control">
      <button className="resume-copy-email" type="button" onClick={copyEmail} aria-label={"Copy " + email}>
        <span className="resume-copy-icon" aria-hidden="true" />
        <span>{status === "Email copied" ? "Copied!" : email}</span>
      </button>
      <span className={status === "Email copied" ? "sr-only" : "resume-copy-status"} role="status">{status}</span>
    </span>
  );
}
