import { Fragment } from "react";
import { MediaFrame, Tag } from "@/components/ui/elements";
import { serviceOfferings } from "./home-content-data";
import { HomeSectionHeading } from "./home-section-heading";

const labels = ["IDEAS INTO INTERFACES", "SOLUTIONS WITH PURPOSE", "DESIGNING FOR CLARITY", "CREATIVITY MEETS FUNCTIONALITY"];
const introduction = "Every project starts with your vision and ends with something you’re proud to share. I combine design, development, and strategy to make websites that connect, engage, and leave a lasting impression.";

export function HomeServices() {
  return (
    <section id="services" tabIndex={-1} className="home-services" aria-labelledby="home-services-title">
      <HomeSectionHeading reveal id="home-services-title" title="Services" labels={labels} />
      <div className="home-services-panel">
        <div className="home-service-mask"><p className="home-services-intro">{introduction}</p></div>
        <div className="home-services-list">
          {serviceOfferings.map(({ title, description, tags, asset }, index) => (
            <Fragment key={title}>
              {index > 0 && <div className="home-service-divider" aria-hidden="true" />}
              <article className="home-service-row">
                <p className="home-service-number" aria-hidden="true">0{index + 1}<span>.</span></p>
                <h3>{title}</h3>
                <div className="home-service-copy">
                  <div className="home-service-mask"><p>{description}</p></div>
                  <ul className="home-service-tags" role="list">
                    {tags.map(tag => <li key={tag}><Tag>{tag}</Tag></li>)}
                  </ul>
                </div>
                <MediaFrame className="home-service-media">
                  <div className="home-service-art" data-media-state="provisional" data-source-asset={asset}>
                    {process.env.NODE_ENV === "development" && <span>Source artwork pending clearance</span>}
                  </div>
                </MediaFrame>
              </article>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
