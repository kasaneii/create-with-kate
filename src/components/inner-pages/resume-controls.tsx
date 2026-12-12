"use client";

import { useRef, useState } from "react";

const sections = [
  ["intro", "Intro"], ["about", "About"], ["work", "Work"], ["experience", "Experience"],
  ["education", "Education"], ["skills", "Skills"], ["stack", "Stack"], ["contact", "Contact"],
] as const;

export function ResumeNavigation() {
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  function close() {
    if (details.current) details.current.open = false;
  }

  return (
    <details ref={details} className="resume-navigation" onKeyDown={event => {
      if (event.key === "Escape") {
        close();
        summary.current?.focus();
      }
    }}>
      <summary ref={summary} aria-label="Resume sections"><span aria-hidden="true">+</span></summary>
      <nav aria-label="Resume sections">
        {sections.map(([id, label]) => <a key={id} href={"#" + id} onClick={close}>{label}</a>)}
      </nav>
    </details>
  );
}

export function ResumeCopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Copy unavailable");
    }
  }

  return (
    <span className="resume-email-control">
      <button className="resume-copy-email" type="button" onClick={copyEmail} aria-label={"Copy " + email}>
        <span className="resume-copy-icon" aria-hidden="true" />
        <span>{email}</span>
      </button>
      <span className="resume-copy-status" role="status">{status}</span>
    </span>
  );
}
