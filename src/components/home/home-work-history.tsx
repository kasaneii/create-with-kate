import { SourceImage, type SourceAssetId } from "@/components/media/source-image";
import { HomeSectionHeading } from "./home-section-heading";
import { workHistory } from "./home-work-data";

// Source note photos by row (the fourth image repeats on the fifth row).
const photos: readonly SourceAssetId[] = ["asset-058", "asset-059", "asset-060", "asset-061", "asset-061"];

const labels = ["JOURNEY BEHIND", "EXPERIENCE", "CRAFTING IMPACT", "STORY OF GROWTH", "BUILDING BRANDS"];

export function HomeWorkHistory() {
  return (
    <section className="home-work-history" aria-labelledby="home-work-history-title">
      <HomeSectionHeading reveal id="home-work-history-title" title="Work History" labels={labels} />
      <ol className="home-history-list" role="list">
        {workHistory.map(({ title, company, dates, summary, quote }, index) => (
          <li key={company} className="home-history-row" tabIndex={0}>
            <div className="home-history-index">
              <span aria-hidden="true">{"{"}{String(index + 1).padStart(2, "0")}{"}"}</span>
              <span className="home-history-date-wide">{dates}</span>
            </div>
            <div className="home-history-role">
              <h3>{title}</h3>
              <p className="home-history-meta">{company}<span className="home-history-date">{dates}</span></p>
            </div>
            <p className="home-history-summary">{summary}</p>
            <div className="home-history-note">
              <div className="home-history-photo" aria-hidden="true">
                <SourceImage asset={photos[index] ?? "asset-061"} className="source-cover" sizes="305px" />
              </div>
              <blockquote>{quote}</blockquote>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
