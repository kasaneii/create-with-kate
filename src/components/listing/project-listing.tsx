import { ListingSurface } from "./listing-surface";
import { HomeContact } from "@/components/home/home-contact";
import { ViewportBlur } from "@/components/inner-pages/viewport-blur";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { MediaFrame } from "@/components/ui/elements";
import { caseStudies, workProjects, type CaseStudyProject, type WorkProject } from "./project-data";
import "@/app/home-contact.css";
import "./project-listing.css";

type ListingKind = "work" | "case-study";
type Project = WorkProject | CaseStudyProject;
export type ProjectPreview = Omit<WorkProject, "kind"> & { kind: ListingKind };

function WorkCardBody({ project }: { project: ProjectPreview }) {
  return (
    <>
      <MediaFrame className="listing-work-media">
        <div className="listing-work-poster" data-media-state="provisional" data-source-asset={project.poster} aria-hidden="true" />
        <div className="listing-work-preview" data-media-state="provisional" data-source-asset={project.preview} data-motion-target="project-preview" aria-hidden="true" />
      </MediaFrame>
      <div className="listing-work-caption">
        <div className="listing-work-meta">
          <div className="listing-card-identity">
            <span className="listing-card-mark" data-media-state="provisional" data-source-asset={project.mark} aria-hidden="true" />
            <h2 id={project.slug}><span>{project.title}</span></h2>
          </div>
          <p className="listing-work-industry">{project.industry}</p>
          <time dateTime={String(project.year)}>{project.year}</time>
        </div>
        <div className="listing-roles-window">
          <div className="listing-roles-track">
            <ul className="listing-work-roles" data-motion-target="project-roles" aria-label="Project roles">
              {project.roles.map(role => <li key={role}>{role}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

function CaseStudyCardBody({ project }: { project: CaseStudyProject }) {
  return (
    <>
      <div className="listing-case-copy">
        <div className="listing-card-identity">
          <span className="listing-card-mark" data-media-state="provisional" data-source-asset={project.mark} aria-hidden="true" />
          <h2 id={project.slug}>{project.title}</h2>
        </div>
        <p className="listing-case-description">{project.description}</p>
        <dl className="listing-case-facts">
          <div><dt>Technology</dt><dd>{project.technology}</dd></div>
          <div><dt>Project Type</dt><dd>{project.projectType}</dd></div>
        </dl>
      </div>
      <div className="listing-case-media" data-motion-target="case-study-media" data-media-state="provisional" aria-hidden="true">
        <div className="listing-case-secondary"><div data-source-asset={project.preview} /></div>
        <MediaFrame className="listing-case-primary">
          <div className="listing-case-artwork" data-source-asset={project.primary} />
        </MediaFrame>
        <div className="listing-case-side" data-source-asset={project.side} />
      </div>
    </>
  );
}

export function ProjectPreviewCard({ project }: { project: ProjectPreview }) {
  return (
    <article className="listing-card">
      <a className="listing-card-link" href={`/${project.kind}/${project.slug}#hero`} aria-labelledby={project.slug}>
        <WorkCardBody project={project} />
      </a>
    </article>
  );
}

function ListingCard({ project }: { project: Project }) {
  if (project.kind === "work") return <ProjectPreviewCard project={project} />;
  return (
    <article className="listing-card">
      <a className="listing-card-link" href={`/${project.kind}/${project.slug}#hero`} aria-labelledby={project.slug}>
        <CaseStudyCardBody project={project} />
      </a>
    </article>
  );
}

export function ProjectListing({ kind }: { kind: ListingKind }) {
  const projects = kind === "work" ? workProjects : caseStudies;
  const title = kind === "work" ? "Selected Works" : "Selected Case Studies";

  return (
    <>
      <SiteHeader />
      <ListingSurface kind={kind}>
        <header className="listing-hero">
          <div className="listing-title-window">
            <h1 id="hero" data-motion-target="listing-title">{title}</h1>
          </div>
        </header>
        <section className="listing-projects" aria-labelledby="hero">
          <div className="listing-project-grid">
            {projects.map(project => <ListingCard key={project.slug} project={project} />)}
          </div>
        </section>
        <HomeContact variant="listing" />
      </ListingSurface>
      <SiteFooter backToTopHref="#main-content" />
      <ViewportBlur />
    </>
  );
}
