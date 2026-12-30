import { MediaFrame, SectionHeading } from "@/components/ui/elements";
import { SourceImage } from "@/components/media/source-image";
import { videoSources } from "@/components/media/video-sources";
import { ShowreelVideo } from "./showreel-video";

const showreelSources = videoSources("asset-052");

export function HomeShowreel() {
  return (
    <section id="showreel" tabIndex={-1} className="home-showreel" aria-labelledby="home-showreel-title">
      <div className="home-showreel-stage">
        <SectionHeading id="home-showreel-title" className="home-showreel-title">Showreel</SectionHeading>
        <MediaFrame className="home-showreel-frame" ratio="wide">
          <ShowreelVideo sources={showreelSources}>
            {/* The frame letterboxes the 16:9 picture like the source (object-fit: contain), so the poster's
                rendered width is the smaller of the frame width and the frame height times 16/9. */}
            <SourceImage
              asset="asset-052-poster"
              className="showreel-poster"
              sizes="(min-width: 1728px) min(calc(100vw - 40px), 178vh), (min-width: 810px) min(calc(100vw - 40px), 89vh), min(calc(100vw - 32px), 54vh)"
            />
          </ShowreelVideo>
        </MediaFrame>
      </div>
    </section>
  );
}
