import { FooterSurface } from "./footer-surface";

const links = [
  { label: "See my work", href: "/work" },
  { label: "Pieces of the Process", href: "/playground" },
  { label: "Design shots", href: "https://dribbble.com/createwithkate" },
  { label: "Peek at my code", href: "https://github.com/kasaneii" },
  { label: "Let’s connect", href: "https://www.linkedin.com/in/kate-pearzel-cayabyab-aa7609177/" },
  { label: "Back to top", href: "/" },
] as const;

function FooterTile({ link, href = link.href }: { link: (typeof links)[number]; href?: string }) {
  return (
    <a className="footer-tile" href={href}>
      <span>{link.label}</span>
      <span className="footer-icon" aria-hidden="true">
        {link.href === "/" && (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )}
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
