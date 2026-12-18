import { SectionHeading } from "@/components/ui/elements";

interface HomeSectionHeadingProps {
  id: string;
  title: string;
  labels: readonly string[];
  reveal?: boolean;
}

export function HomeSectionHeading({ id, title, labels, reveal }: HomeSectionHeadingProps) {
  const heading = <SectionHeading id={id} className="home-section-title">{title}</SectionHeading>;
  return (
    <div className="home-section-heading" data-motion-target="section-heading">
      {reveal ? <div className="home-title-window">{heading}</div> : heading}
      <ul className="home-section-labels" role="list">
        {labels.map(label => <li key={label}>{label}</li>)}
      </ul>
    </div>
  );
}
