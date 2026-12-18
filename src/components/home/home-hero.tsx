import Image from "next/image";

const projectThumbnails = [
  "/images/home/hero-project-01.png",
  "/images/home/hero-project-02.png",
  "/images/home/hero-project-03.png",
  "/images/home/hero-project-04.png",
  "/images/home/hero-project-05.png",
];

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-color-field" aria-hidden="true">
        <canvas />
        <div className="home-grain" />
      </div>
      <Image
        alt=""
        className="home-hero-art"
        src="/images/home/hero-gradient.png"
        width={4000}
        height={3107}
        sizes="100vw"
        loading="eager"
      />
      <h1 id="home-title" className="home-title">Create with Kate</h1>
      <div className="home-hero-content">
        <p className="home-statement">
          <span>Transforming</span>{" "}<em>Visions</em><span className="home-statement-space"> </span>
          <span>Into Thoughtful </span><em>Designs</em>{" "}<span>Built To Inspire Action</span>
        </p>
        <div className="home-hero-projects" aria-hidden="true">
          {projectThumbnails.map(src => <Image key={src} src={src} alt="" width={140} height={140} />)}
          <span className="home-hero-project-dot" />
        </div>
      </div>
    </section>
  );
}
