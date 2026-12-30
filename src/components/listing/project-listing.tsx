import { ListingSurface } from "./listing-surface";
import { HomeContact } from "@/components/home/home-contact";
import { ViewportBlur } from "@/components/inner-pages/viewport-blur";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { MediaFrame } from "@/components/ui/elements";
import { SourceImage, type SourceAssetId } from "@/components/media/source-image";
import { caseStudies, workProjects, type CaseStudyProject, type WorkProject } from "./project-data";
import "@/app/home-contact.css";
import "./project-listing.css";

type ListingKind = "work" | "case-study";
type Project = WorkProject | CaseStudyProject;
const image = (asset: string) => asset as SourceAssetId;
// Rendered widths measured on the source listings (Phase 7D.3).
const posterSizes = "(min-width: 1728px) 50vw, (min-width: 810px) calc(100vw - 96px), calc(100vw - 56px)";
const casePrimarySizes = "(min-width: 1728px) 55vw, (min-width: 810px) calc(100vw - 112px), calc(100vw - 56px)";
const caseSideSizes = "(min-width: 1728px) 300px, 200px";

export type ProjectPreview = Omit<WorkProject, "kind"> & { kind: ListingKind };

function WorkCardBody({ project }: { project: ProjectPreview }) {
  return (
    <>
      <MediaFrame className="listing-work-media">
        <div className="listing-work-poster" aria-hidden="true"><SourceImage asset={image(project.poster)} className="source-cover" sizes={posterSizes} /></div>
        <div className="listing-work-preview" data-media-state="provisional" data-source-asset={project.preview} data-motion-target="project-preview" aria-hidden="true" />
      </MediaFrame>
      <div className="listing-work-caption">
        <div className="listing-work-meta">
          <div className="listing-card-identity">
            <SourceImage asset={image(project.mark)} className="listing-card-mark" />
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
          <SourceImage asset={image(project.mark)} className="listing-card-mark" />
          <h2 id={project.slug}>{project.title}</h2>
        </div>
        <p className="listing-case-description">{project.description}</p>
        <dl className="listing-case-facts">
          <div><dt>Technology</dt><dd>{project.technology}</dd></div>
          <div><dt>Project Type</dt><dd>{project.projectType}</dd></div>
        </dl>
      </div>
      <div className="listing-case-media" data-motion-target="case-study-media" aria-hidden="true">
        <div className="listing-case-secondary"><div data-source-asset={project.preview} data-media-state="provisional" /></div>
        <MediaFrame className="listing-case-primary">
          <div className="listing-case-artwork"><SourceImage asset={image(project.primary)} className="source-cover" sizes={casePrimarySizes} /></div>
        </MediaFrame>
        <div className="listing-case-side" data-side-asset={project.side}><SourceImage asset={image(project.side)} className="source-cover" sizes={caseSideSizes} /></div>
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
