import { SectionHeading } from "@/components/ui/elements";
import { technologyLinks } from "./home-content-data";

const mainTools = technologyLinks.slice(0, 4);
const supportingTools = technologyLinks.slice(4);

function ToolLinks({ tools }: { tools: readonly (typeof technologyLinks)[number][] }) {
  return tools.map(({ name, href, asset }) => (
    <a key={name} className="home-tool-link" href={href} aria-label={name}>
      <span className="home-tool-mark" data-media-state="provisional" data-source-asset={asset} aria-hidden="true">{name}</span>
    </a>
  ));
}

export function HomeTechnologyStack() {
  return (
    <section className="home-technology" aria-labelledby="home-technology-title">
      <div className="home-technology-heading" data-motion-target="technology-letter-composition">
        <SectionHeading id="home-technology-title" className="home-technology-title">
          <span>MODERN</span>{" "}<span>TECHSTACK</span>
        </SectionHeading>
      </div>
      <div className="home-tools home-tools-main"><ToolLinks tools={mainTools} /></div>
      <div className="home-tools home-tools-support"><ToolLinks tools={supportingTools} /></div>
    </section>
  );
}
