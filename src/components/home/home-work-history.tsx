import { HomeSectionHeading } from "./home-section-heading";
import { workHistory } from "./home-work-data";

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
            <div className="home-history-note" data-media-state="provisional">
              <div className="home-history-photo home-pending-media" aria-hidden="true">
                {process.env.NODE_ENV === "development" && <span>Source image pending clearance</span>}
              </div>
              <blockquote>{quote}</blockquote>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
