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

// Signed number of 204px rows travelled by each letter in the wide composition.
function Word({ text, rolls }: { text: string; rolls: number[] }) {
  return <span>{[...text].map((letter, index) => (
    <span key={index} data-roll={rolls[index]}>{letter}</span>
  ))}</span>;
}

export function HomeTechnologyStack() {
  return (
    <section id="techstack" tabIndex={-1} className="home-technology" aria-labelledby="home-technology-title">
      <div className="home-technology-inner">
        <div className="home-technology-heading" data-motion-target="technology-letter-composition">
          <SectionHeading id="home-technology-title" className="home-technology-title">
            <Word text="MODERN" rolls={[-2, 1, 3, -1, -2, 2]} />{" "}
            <Word text="TECHSTACK" rolls={[-2, 1, 3, -1, -2, 1, -3, -2, 1]} />
          </SectionHeading>
        </div>
        <div className="home-tools home-tools-main"><ToolLinks tools={mainTools} /></div>
        <div className="home-tools home-tools-support"><ToolLinks tools={supportingTools} /></div>
      </div>
    </section>
  );
}
