import { SourceImage } from "@/components/media/source-image";
import { SectionHeading } from "@/components/ui/elements";
import { technologyLinks } from "./home-content-data";

const mainTools = technologyLinks.slice(0, 4);
const supportingTools = technologyLinks.slice(4);

function ToolLinks({ tools }: { tools: readonly (typeof technologyLinks)[number][] }) {
  // Source: on hover the tile turns blue and its logo swaps at once to a light variant.
  return tools.map(({ name, href, asset, hoverAsset }) => (
    <a key={name} className="home-tool-link" href={href} aria-label={name}>
      <span className="home-tool-mark" aria-hidden="true">
        <SourceImage asset={asset} className="home-tool-logo" />
        <SourceImage asset={hoverAsset} className="home-tool-logo home-tool-logo-hover" />
      </span>
    </a>
  ));
}

// Wide composition, measured from the source variants. Each letter travels a
// signed number of 204px rows, settles a few pixels off its baseline row and
// keeps the source's hand-set horizontal position (left applies from 1728px).
interface WordProps { text: string; rolls: number[]; settles: number[]; shifts: number[] }

function Word({ text, rolls, settles, shifts }: WordProps) {
  return <span>{[...text].map((letter, index) => (
    <span key={index} data-roll={rolls[index]} data-settle={settles[index]} style={{ left: shifts[index] }}>{letter}</span>
  ))}</span>;
}

export function HomeTechnologyStack() {
  return (
    <section id="techstack" tabIndex={-1} className="home-technology" aria-labelledby="home-technology-title">
      <div className="home-technology-inner">
        <div className="home-technology-heading" data-motion-target="technology-letter-composition">
          <SectionHeading id="home-technology-title" className="home-technology-title">
            <Word text="MODERN" rolls={[-2, 1, 3, -1, -2, 2]} settles={[-2, -4, -2, -6, -2, 2]} shifts={[-2.1, -.8, 2.4, -.7, -1.3, .1]} />{" "}
            <Word text="TECHSTACK" rolls={[-2, 1, 3, -1, -2, 1, -3, -2, 1]} settles={[-2, -4, -2, -6, -2, -4, -8, -12, -4]} shifts={[.9, .8, .5, 1, 35.6, 32.7, 12.1, -1.3, 10.1]} />
          </SectionHeading>
        </div>
        <div className="home-tools home-tools-main"><ToolLinks tools={mainTools} /></div>
        <div className="home-tools home-tools-support"><ToolLinks tools={supportingTools} /></div>
      </div>
    </section>
  );
}
