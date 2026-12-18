import { Section } from "@/components/layout/primitives";
import { SectionHeading, Tag } from "@/components/ui/elements";

const biography = "Blending design clarity with technical execution, I build clean, responsive digital experiences that feel intentional and intuitive. With experience across the Philippines, UK, and US, I craft websites that unite aesthetics, performance, and user-focused detail using Framer, WordPress, Next.js, and Tailwind.";

const disciplines = [
  "Product Design",
  "Web Design",
  "UI/UX Design",
  "Typography",
  "Design Systems",
  "Interaction Design",
  "Motion Design",
  "Next.js Development",
  "Front-End Development",
  "Responsive",
  "Tailwind CSS",
  "No-Code Builder (Framer / Wordpress)",
  "Prototyping",
  "Performance Optimization"
] as const;

export function HomeIntroduction() {
  return (
    <>
      {/* Both fragments must target the flow position even while the section is sticky. */}
      <span className="home-intro-anchor" id="intro" tabIndex={-1} role="group" aria-labelledby="home-intro-title" />
      <span className="home-intro-anchor" id="introduction" tabIndex={-1} role="group" aria-labelledby="home-intro-title" />
      <Section className="home-intro" aria-labelledby="home-intro-title">
        <div className="home-experience">
          <p className="home-years">3</p>
          <SectionHeading id="home-intro-title">Years of Experience</SectionHeading>
        </div>
        <div className="home-profile">
          <div className="home-profile-copy">
            <span className="home-profile-label">MYSELF</span>
            <p className="home-biography">{" ".repeat(30)}{biography}</p>
          </div>
          <ul className="home-disciplines" aria-label="Disciplines">
            {disciplines.map(discipline => (
              <li key={discipline}><Tag variant="discipline">{discipline}</Tag></li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
