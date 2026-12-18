import { ArrowIcon } from "@/components/ui/elements";

export function ActionLink({ href, label, description, rollLabel, className }: {
  href: string;
  label: string;
  description?: string;
  rollLabel?: boolean;
  className: string;
}) {
  return (
    <a className={className} href={href}>
      <span>
        <span>{label}</span>
        {rollLabel && <span aria-hidden="true">{label}</span>}
        {description && <small>{description}</small>}
      </span>
      <ArrowIcon />
    </a>
  );
}
