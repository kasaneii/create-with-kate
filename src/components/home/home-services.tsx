import { Fragment } from "react";
import { MediaFrame, Tag } from "@/components/ui/elements";
import { serviceOfferings } from "./home-content-data";
import { HomeSectionHeading } from "./home-section-heading";
import { SourceImage, type SourceAssetId } from "@/components/media/source-image";

// Measured on the source: 272px at 390, 621px at 810, 360px at 1920 (the row layout).
const serviceArtSizes = "(min-width: 1728px) 360px, (min-width: 810px) 77vw, 70vw";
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
                  <div className="home-service-art">
                    <SourceImage asset={asset as SourceAssetId} className="source-cover" sizes={serviceArtSizes} alt="service" />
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
