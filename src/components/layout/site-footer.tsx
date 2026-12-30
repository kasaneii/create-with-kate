import { SourceImage } from "@/components/media/source-image";
import { FooterSurface } from "./footer-surface";

// Each tile carries its original 24px icon (asset-044 to asset-049, D091).
const links = [
  { label: "See my work", href: "/work", icon: "asset-044" },
  { label: "Pieces of the Process", href: "/playground", icon: "asset-045" },
  { label: "Design shots", href: "https://dribbble.com/createwithkate", icon: "asset-046" },
  { label: "Peek at my code", href: "https://github.com/kasaneii", icon: "asset-047" },
  { label: "Let’s connect", href: "https://www.linkedin.com/in/kate-pearzel-cayabyab-aa7609177/", icon: "asset-048" },
  { label: "Back to top", href: "/", icon: "asset-049" },
] as const;

function FooterTile({ link, href = link.href }: { link: (typeof links)[number]; href?: string }) {
  return (
    <a className="footer-tile" href={href}>
      <span>{link.label}</span>
      <span className="footer-icon" aria-hidden="true">
        <SourceImage asset={link.icon} className="footer-icon-image" />
      </span>
    </a>
  );
}

export function SiteFooter({ backToTopHref = "/" }: { backToTopHref?: string }) {
  return (
    <FooterSurface>
      <div className="footer-grid">
        <p className="footer-brand" aria-hidden="true">Create with Kate</p>
        <div className="footer-featured">
          {links.slice(0, 2).map(link => <FooterTile key={link.href} link={link} />)}
        </div>
        <div className="footer-secondary">
          <div className="footer-social-pair">
            {links.slice(2, 4).map(link => <FooterTile key={link.href} link={link} />)}
          </div>
          <div className="footer-action-pair">
            {links.slice(4).map(link => <FooterTile key={link.href} link={link} href={link.href === "/" ? backToTopHref : link.href} />)}
          </div>
        </div>
      </div>
    </FooterSurface>
  );
}
