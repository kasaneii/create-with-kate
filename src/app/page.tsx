import { HomeMotion } from "@/components/home/home-motion";
import { HomeContact } from "@/components/home/home-contact";
import { HomeHero } from "@/components/home/home-hero";
import { HomeShowreel } from "@/components/home/home-showreel";
import { HomeWorkHistory } from "@/components/home/home-work-history";
import { HomeServices } from "@/components/home/home-services";
import { HomeTechnologyStack } from "@/components/home/home-technology-stack";
import { HomeTestimonials } from "@/components/home/home-testimonials";
import { HomeRecentWorks, HomeRecentWorksTicker } from "@/components/home/home-recent-works";
import { HomeIntroduction } from "@/components/home/home-introduction";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { ViewportBlur } from "@/components/inner-pages/viewport-blur";
import { PointerDot } from "@/components/ui/pointer-dot";
import "./home.css";
import "./home-work.css";
import "./home-content.css";
import "./home-contact.css";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="home-page" tabIndex={-1}>
        <HomeMotion />
        <HomeHero />
        <HomeIntroduction />
        <HomeShowreel />
        <HomeWorkHistory />
        <HomeRecentWorks />
        <HomeRecentWorksTicker />
        <HomeServices />
        <HomeTechnologyStack />
        <HomeTestimonials />
        <span id="cta" className="home-cta-anchor" tabIndex={-1} />
        <HomeContact />
      </main>
      <SiteFooter backToTopHref="#main-content" />
      <ViewportBlur />
      <PointerDot />
    </>
  );
}
