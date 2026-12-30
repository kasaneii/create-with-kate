import { DetailMotion } from "./detail-motion";
import { HomeContact } from "@/components/home/home-contact";
import { ViewportBlur } from "@/components/inner-pages/viewport-blur";
import { SiteFooter } from "@/components/layout/site-footer";
import { ProjectPreviewCard } from "@/components/listing/project-listing";
import { SiteHeader } from "@/components/navigation/site-header";
import { SourceImage, type SourceAssetId } from "@/components/media/source-image";
import { ArrowIcon, MediaFrame } from "@/components/ui/elements";
import type { Detail, EditorialSection, Media, WorkDetail, CaseDetail } from "./detail-data";
import "./project-detail.css";

function ProjectFacts({ detail }: { detail: Detail }) {
  return (
    <dl className="detail-core">
      <div><dt>Year</dt><dd className="detail-year">{detail.year}</dd></div>
      <div><dt>Roles / Services</dt><dd><ul className="detail-roles" role="list">
        {detail.roles.map(role => <li key={role}>{role}</li>)}
      </ul></dd></div>
      <div><dt>Project Niche</dt><dd>{detail.niche}</dd></div>
      <div><dt>Link</dt><dd><a className="detail-line-link" href={detail.website}>Visit Live Site</a></dd></div>
    </dl>
  );
}

// Rendered widths measured on the source detail pages at 1920, 810 and 390 (Phase 7D.3).
const mediaSizes: Record<Media["shape"], string> = {
  cover: "(min-width: 1728px) 51vw, (min-width: 810px) 97vw, 78vw",
  wide: "(min-width: 1728px) 85vw, (min-width: 810px) 78vw, 74vw",
  video: "(min-width: 1728px) 85vw, (min-width: 810px) 78vw, 74vw",
  square: "(min-width: 1728px) 42vw, (min-width: 810px) 37vw, 34vw",
};

function ProjectMedia({ media }: { media: Media }) {
  return (
    <MediaFrame className={`detail-media detail-media-${media.shape}`}>
      <div className="detail-media-layer" aria-hidden="true">
        {media.asset && <SourceImage asset={media.asset as SourceAssetId} className="source-cover" sizes={mediaSizes[media.shape]} />}
      </div>
      {media.video && <div className="detail-video-slot" data-source-asset={media.video} data-media-state="provisional" data-motion-target="detail-video" aria-hidden="true" />}
    </MediaFrame>
  );
}

function MediaGallery({ media, className = "" }: { media: readonly Media[]; className?: string }) {
  return (
    <div className={`detail-gallery ${className}`} data-motion-target="project-gallery">
      {media.map(item => <ProjectMedia key={item.asset ?? item.video} media={item} />)}
    </div>
  );
}

function WorkBody({ detail }: { detail: WorkDetail }) {
  return (
    <section className="detail-work-shell" id="hero" aria-labelledby="project-title">
      <div className="detail-work-container">
        <h1 id="project-title">{detail.heading}</h1>
        <div className="detail-work-panel">
          <ProjectFacts detail={detail} />
          <ProjectMedia media={detail.cover} />
          <section className="detail-work-overview" aria-labelledby="project-overview-title">
            <h2 id="project-overview-title">Project Overview</h2>
            <p>{detail.overview}</p>
            <dl className="detail-outcomes">
              {detail.outcomes.map(({ label, value, asset }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    {asset && <SourceImage asset={asset as SourceAssetId} className="detail-tool-slot" />}
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <MediaGallery media={detail.gallery} />
        </div>
      </div>
    </section>
  );
}

function ProjectEditorial({ section }: { section: EditorialSection }) {
  return (
    <section className={`detail-editorial detail-editorial-${section.kind}`}>
      <h2>{section.title}</h2>
      <div className="detail-editorial-copy">
        <p className="detail-editorial-lead">{section.lead}</p>
        <p>{section.body}</p>
        {section.website && <a className="detail-project-button" href={section.website}><span className="detail-button-mask"><span>See live project</span></span> <ArrowIcon /></a>}
      </div>
    </section>
  );
}

function CaseBody({ detail }: { detail: CaseDetail }) {
  return (
    <>
      <section className="detail-case-hero" id="hero" aria-labelledby="project-title">
        <h1 id="project-title">{detail.heading}</h1>
        <ProjectFacts detail={detail} />
      </section>
      <div className="detail-case-stage">
        <div className="detail-case-body">
          <ProjectEditorial section={detail.overview} />
          <div className="detail-case-panel">
            <MediaGallery media={detail.opening} />
            <ProjectEditorial section={detail.challenges} />
            <MediaGallery media={detail.closing} />
            <ProjectEditorial section={detail.conclusion} />
          </div>
        </div>
      </div>
    </>
  );
}

function ProjectNeighbor({ direction, href, label }: { direction: "Previous" | "Next"; href: string; label?: string }) {
  return (
    <div>
      <p>{direction} project</p>
      <a className="detail-line-link" rel={direction === "Previous" ? "prev" : "next"} href={href} aria-label={label}>{direction}</a>
    </div>
  );
}

function RelatedProjects({ detail }: { detail: Detail }) {
  return (
    <section className="detail-related" aria-labelledby="detail-related-title" data-motion-target="related-projects">
      {detail.kind === "work" && (
        <nav className="detail-project-nav" aria-label="Project navigation">
          <ProjectNeighbor direction="Previous" href={detail.previous} label={detail.previousAccessibleLabel} />
          <ProjectNeighbor direction="Next" href={detail.next} label={detail.nextAccessibleLabel} />
        </nav>
      )}
      <div className="detail-related-heading">
        <h2 id="detail-related-title">{detail.kind === "work" ? "more projects" : "more case studies"}</h2>
      </div>
      <div className="detail-related-grid">
        {detail.related.map(project => <ProjectPreviewCard key={project.slug} project={project} />)}
      </div>
    </section>
  );
}

export function ProjectDetail({ detail }: { detail: Detail }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`project-detail project-detail-${detail.kind === "work" ? "work" : "case"}`} data-project={detail.slug} data-detail-motion="" tabIndex={-1}>
        <DetailMotion key={detail.slug} work={detail.kind === "work"} />
        {detail.kind === "work" ? <WorkBody detail={detail} /> : <CaseBody detail={detail} />}
        <RelatedProjects detail={detail} />
        <HomeContact variant="listing" />
      </main>
      <SiteFooter backToTopHref="#main-content" />
      <ViewportBlur />
    </>
  );
}
