import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/ui/elements";

export function ActionLink({ href, label, description, rollLabel, className, icon }: {
  href: string;
  label: string;
  description?: string;
  rollLabel?: boolean;
  className: string;
  /** Defaults to the shared arrow; Resume passes the exact Phosphor icon (D089). */
  icon?: ReactNode;
}) {
  return (
    <a className={className} href={href}>
      <span>
        <span>{label}</span>
        {rollLabel && <span aria-hidden="true">{label}</span>}
        {description && <small>{description}</small>}
      </span>
      {icon ?? <ArrowIcon />}
    </a>
  );
}
