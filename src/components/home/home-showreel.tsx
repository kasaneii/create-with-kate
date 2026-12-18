import { MediaFrame, SectionHeading } from "@/components/ui/elements";

export function HomeShowreel() {
  return (
    <section id="showreel" tabIndex={-1} className="home-showreel" aria-labelledby="home-showreel-title">
      <div className="home-showreel-stage">
        <SectionHeading id="home-showreel-title" className="home-showreel-title">Showreel</SectionHeading>
        <MediaFrame className="home-showreel-frame" ratio="wide">
          <div className="home-pending-media" data-media-state="provisional" data-source-asset="video-direct-01">
            {process.env.NODE_ENV === "development" && <span>Original showreel pending</span>}
          </div>
        </MediaFrame>
      </div>
    </section>
  );
}
