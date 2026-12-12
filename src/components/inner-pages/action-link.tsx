import { ArrowIcon } from "@/components/ui/elements";

export function ActionLink({ href, label, description, className }: {
  href: string;
  label: string;
  description?: string;
  className: string;
}) {
  return (
    <a className={className} href={href}>
      <span>
        <span>{label}</span>
        {description && <small>{description}</small>}
      </span>
      <ArrowIcon />
    </a>
  );
}
