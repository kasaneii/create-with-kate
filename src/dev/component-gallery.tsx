import type { ReactNode } from "react";
import { Container, Layout, Section } from "@/components/layout/primitives";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { BookingLink } from "@/components/ui/booking-link";
import { ArrowIcon, Label, MediaFrame, ProjectCard, ProjectFacts, SectionHeading, Tag, TextLink } from "@/components/ui/elements";

function Example({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="grid gap-4 border-t border-ink/20 py-8">
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function PendingMedia({ children }: { children: ReactNode }) {
  return <div className="grid h-full place-items-center bg-surface p-4 text-center text-sm text-paper">{children}</div>;
}

export function ComponentGallery() {
  return (
    <>
      <SiteHeader fixedTime="2026-12-11T02:43:00Z" />
      <main>
        <Container className="pt-20 pb-8">
          <h1 className="font-display text-4xl font-semibold">Component gallery</h1>
          <p className="my-4 max-w-2xl">Development preview. Open the fixed menu at desktop or mobile sizes. Portfolio destinations are listed for review and will be implemented in later phases.</p>
          <nav aria-label="Gallery sections" className="my-6 flex flex-wrap gap-4 underline">
            <a href="#typography">Typography</a><a href="#cards">Project cards</a><a href="#navigation">Navigation</a><a href="#footer">Footer</a>
          </nav>
          <Example id="colors" title="Color tokens">
            <ul className="flex flex-wrap gap-3">{["ink", "paper", "surface", "muted", "clock", "action", "menu-hover"].map(color =>
              <li key={color} className="w-28 text-sm"><div className="h-12 rounded-md border border-ink/20" style={{ background: "var(--color-" + color + ")" }} />{color}</li>
            )}</ul>
          </Example>
          <Example id="typography" title="Typography">
            <p className="font-display text-3xl font-semibold">Create with Kate</p>
            <p className="font-sans">Inter · Based in PH</p>
            <p className="font-editorial text-3xl italic">Years of Experience</p>
            <p className="font-jakarta text-xl font-bold">Pieces of the Process</p>
            <p className="font-cal text-xl">Cal Sans · Create with Kate</p>
            <p>General Sans specimens are pending an authorized font kit.</p>
          </Example>
          <Example id="spacing" title="Spacing and sizing">
            <Layout layout="row">{[8, 16, 20, 32, 40, 64, 96].map(size => <div key={size}><div className="h-4 bg-ink" style={{ width: size }} />{size}px</div>)}</Layout>
          </Example>
          <Example id="layout" title="Container and layout">
            <Container gutter="section"><Layout layout="grid"><div className="bg-ink/10 p-4">Column one</div><div className="bg-ink/10 p-4">Column two</div></Layout></Container>
          </Example>
          <Example id="links" title="Buttons and links">
            <div className="flex flex-wrap gap-6"><TextLink variant="contact" href="/contact">Get in touch</TextLink><TextLink href="/work">See my work</TextLink></div>
          </Example>
          <Example id="icons" title="Icons">
            <ArrowIcon /><p>Geometric arrow preview. Original social icon assets await clearance.</p>
          </Example>
          <Example id="headings" title="Section headings and labels">
            <Label>Menu</Label><SectionHeading>Years of Experience</SectionHeading>
          </Example>
          <Example id="cards" title="Project card variants">
            <Layout layout="grid">
              <ProjectCard title="Lumenvoice" href="/work/lumenvoice"><PendingMedia>Project preview video pending</PendingMedia></ProjectCard>
              <ProjectCard title="Upcountry Manpower Agency" href="/case-study/upcountry-manpower-agency"><PendingMedia>Case study artwork pending clearance</PendingMedia></ProjectCard>
            </Layout>
          </Example>
          <Example id="media" title="Image and media frames">
            <div className="max-w-md"><MediaFrame><PendingMedia>Original footage required</PendingMedia></MediaFrame></div>
            <BookingLink />
          </Example>
          <Example id="navigation" title="Desktop header">
            <p>The live header is fixed at the top. The location and contact link appear at 810px and above.</p>
          </Example>
          <Example id="mobile" title="Mobile navigation">
            <p>Below 810px, the same menu control opens a full-width dialog.</p>
          </Example>
          <Example id="footer" title="Footer">
            <p>The live footer follows this gallery. Its original brand icons are pending clearance.</p>
          </Example>
          <Example id="states" title="Interactive states">
            <p>Hover over the contact link or menu links. Tab through the controls and press Escape to close the menu.</p>
          </Example>
          <Example id="patterns" title="Tags and project information">
            <Section spacing="service"><Layout layout="row"><Tag>Wireframing</Tag><Tag>UI</Tag><Tag>UX</Tag><Tag>Web Design</Tag></Layout></Section>
            <ProjectFacts facts={[{ label: "Project", value: "Lumenvoice" }, { label: "Category", value: "Web Design" }]} />
          </Example>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
