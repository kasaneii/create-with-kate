import { PhArrowUpBold, PhArrowUpRightBold } from "@/components/icons/phosphor";
import { MediaFrame, TextLink } from "@/components/ui/elements";
import { HomeSectionHeading } from "./home-section-heading";
import { SeeAllWorksLink } from "./see-all-works-link";
import { recentWorks } from "./home-work-data";
import { SourceImage, type SourceAssetId } from "@/components/media/source-image";

const tickerColumns = [
  ["asset-064", "asset-062", "asset-079"],
  ["asset-004", "asset-078", "asset-067"],
  ["asset-069", "asset-066", "asset-068"],
] as const;

// Source poster widths: 411px at 390, 856px at 810, 1030px at 1920 (half the card from 1728px).
const posterSizes = "(min-width: 1728px) 54vw, calc(100vw - 32px)";

export function HomeRecentWorksTicker() {
  return (
    <div className="home-recent-ticker" aria-hidden="true">
      <div className="home-recent-ticker-columns" data-motion-target="recent-works-ticker">
        {tickerColumns.map(assets => (
          <div className="home-recent-ticker-column" key={assets[0]}>
            {assets.map(asset => (
              <div className="home-recent-ticker-frame" key={asset}>
                <SourceImage asset={asset} className="source-cover" sizes="1050px" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentWorkCard({ project }: { project: (typeof recentWorks)[number] }) {
  return (
    <article className="home-recent-card">
      <a className="home-recent-preview" href={project.href} aria-label={"View project: " + project.title}>
        <MediaFrame className="home-recent-frame">
          <div className="home-pending-media" data-media-state="provisional" data-source-asset={project.video}>
            <div className="home-recent-poster" aria-hidden="true">
              <SourceImage asset={("asset-" + project.asset) as SourceAssetId} className="source-cover" sizes={posterSizes} />
            </div>
            <div className="home-recent-video" aria-hidden="true" />
            <div className="home-recent-video-box">
              {process.env.NODE_ENV === "development" && <span>Original project media pending</span>}
            </div>
          </div>
        </MediaFrame>
      </a>
      <div className="home-recent-details">
        <div className="home-recent-copy">
          <div className="home-recent-title-row">
            <SourceImage asset={("asset-" + project.mark) as SourceAssetId} className="home-recent-mark" />
            <h3>{project.title}</h3>
          </div>
          <p className="home-recent-summary">{project.summary}</p>
          <span className="home-recent-number" aria-hidden="true">{project.number}</span>
        </div>
        <div className="home-recent-facts">
          <div className="home-recent-facts-main">
            <div className="home-recent-facts-col">
              <dl><dt>Live Site</dt><dd><TextLink href={project.liveUrl}><PhArrowUpRightBold className="home-recent-arrow" /><span>{project.site}</span></TextLink></dd></dl>
              <TextLink className="home-recent-view" href={project.href} aria-label={"View project: " + project.title}><PhArrowUpBold className="home-recent-arrow" /><span>VIEW PROJECT</span></TextLink>
            </div>
            <div className="home-recent-facts-col">
              <dl><dt>Industry</dt><dd>{project.industry}</dd></dl>
              <dl><dt>Published</dt><dd>{project.year}</dd></dl>
            </div>
          </div>
          <dl className="home-recent-deliverables">
            <dt>Deliverables</dt>
            {project.deliverables.map(item => <dd key={item}>{item}</dd>)}
          </dl>
        </div>
      </div>
    </article>
  );
}

export function HomeRecentWorks() {
  return (
    <section id="works" tabIndex={-1} className="home-recent" aria-labelledby="home-recent-title">
      <HomeSectionHeading reveal id="home-recent-title" title="Recent Works" labels={recentWorks.map(project => project.title)} />
      <div className="home-recent-list">
        {recentWorks.map(project => <RecentWorkCard key={project.href} project={project} />)}
        <SeeAllWorksLink />
      </div>
    </section>
  );
}
