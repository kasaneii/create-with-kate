import { SectionHeading } from "@/components/ui/elements";

interface HomeSectionHeadingProps {
  id: string;
  title: string;
  labels: readonly string[];
}

export function HomeSectionHeading({ id, title, labels }: HomeSectionHeadingProps) {
  return (
    <div className="home-section-heading" data-motion-target="section-heading">
      <SectionHeading id={id} className="home-section-title">{title}</SectionHeading>
      <ul className="home-section-labels" role="list">
        {labels.map(label => <li key={label}>{label}</li>)}
      </ul>
    </div>
  );
}
