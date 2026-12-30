import { SourceImage, type SourceAssetId } from "@/components/media/source-image";

// Source order of the five Hero thumbnails (the same masters as the project posters).
const projectThumbnails: SourceAssetId[] = ["asset-006", "asset-054", "asset-057", "asset-055", "asset-056"];

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-color-field" aria-hidden="true">
        <canvas />
        <div className="home-grain" />
      </div>
      <SourceImage asset="asset-003" className="home-hero-art" sizes="100vw" eager />
      <h1 id="home-title" className="home-title">Create with Kate</h1>
      <div className="home-hero-content">
        <p className="home-statement">
          <span>Transforming</span>{" "}<em>Visions</em><span className="home-statement-space"> </span>
          <span>Into Thoughtful </span><em>Designs</em>{" "}<span>Built To Inspire Action</span>
        </p>
        <div className="home-hero-projects" aria-hidden="true">
          {projectThumbnails.map(asset => <SourceImage key={asset} asset={asset} sizes="140px" />)}
          <span className="home-hero-project-dot" />
        </div>
      </div>
    </section>
  );
}
