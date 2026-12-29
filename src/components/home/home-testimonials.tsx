import Image from "next/image";
import { PhSealCheckFill } from "@/components/icons/phosphor";
import { SectionHeading } from "@/components/ui/elements";
import { clientTestimonials } from "./home-content-data";

const pairs = [clientTestimonials.slice(0, 2), clientTestimonials.slice(2, 3), clientTestimonials.slice(3, 5), clientTestimonials.slice(5)];

export function HomeTestimonials() {
  return (
    <section className="home-testimonials" aria-labelledby="home-testimonials-title">
      {/* Source layer: asset-025 drawn upside down, rising above the section into Tech Stack. */}
      <div className="home-testimonial-transition" aria-hidden="true">
        <Image src="/images/home/testimonials-transition.png" alt="" width={3952} height={1802} sizes="100vw" />
      </div>
      <div className="home-testimonial-stage" data-motion-target="testimonial-sticky">
        <div className="home-testimonial-heading">
          <div className="home-review-window">
            <div className="home-review-track">
              <SectionHeading id="home-testimonials-title" className="home-testimonial-title">Testimonial&copy; - Reviews</SectionHeading>
            </div>
          </div>
          <ul className="home-testimonial-labels" role="list">
            <li>DON&rsquo;T JUST TAKE MY WORD FOR IT</li><li>KIND WORDS</li><li>STORIES FROM CLIENTS</li>
          </ul>
        </div>
      </div>
      <div className="home-testimonial-cards">
        {pairs.map((pair, index) => (
          <div key={pair[0]?.name} className={"home-testimonial-group home-testimonial-group-" + (index + 1)}>
            {pair.map(({ quote, name, role, portrait }) => (
              <figure className="home-testimonial-card" key={name}>
                <blockquote>{quote}</blockquote>
                <figcaption>
                  <span className="home-testimonial-avatar" aria-hidden="true" data-media-state="provisional" data-source-asset={portrait} />
                  <div className="home-testimonial-person">
                    <span className="home-testimonial-name"><span>{name}</span><PhSealCheckFill className="home-testimonial-badge" /></span>
                    <span className="home-testimonial-role">{role}</span>
                  </div>
                  <span className="home-testimonial-mark" aria-hidden="true" data-media-state="provisional" data-source-asset="asset-027" />
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
