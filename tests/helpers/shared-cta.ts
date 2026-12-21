import fs from "node:fs";

// D080: the 16 project routes render the approved homepage CTA instead of their
// page-specific source CTA. The original audits stay untouched; this derives the
// approved expectation from them.
//
// - The CTA keeps its route's source top edge (everything above it is unchanged),
//   and takes the homepage source CTA's left edge, width and height.
// - The footer keeps the homepage source offset from the CTA top and its size.
type Rect = { x: number; y: number; width: number; height: number };
type AuditNode = { name: string | null; text: string; rect: Rect };

const home = new Map<number, { contact: Rect; footer: Rect }>();

function homepageCta(width: number) {
  let entry = home.get(width);
  if (!entry) {
    const audit = JSON.parse(fs.readFileSync("docs/migration/evidence/viewports/home/" + width + ".json", "utf8")) as { nodes: AuditNode[] };
    const tail = audit.nodes.slice(audit.nodes.findIndex(node => node.name === "CTA"));
    const footer = tail.find(node => node.text?.startsWith("Create with Kate"));
    if (!tail[0] || !footer) throw new Error("Missing homepage CTA audit at " + width);
    entry = { contact: tail[0].rect, footer: footer.rect };
    home.set(width, entry);
  }
  return entry;
}

export function sharedCtaExpectation(width: number, routeSourceCta: Rect) {
  const { contact, footer } = homepageCta(width);
  const top = routeSourceCta.y;
  return {
    contact: { x: contact.x, y: top, width: contact.width, height: contact.height },
    footer: { x: footer.x, y: top + footer.y - contact.y, width: footer.width, height: footer.height },
  };
}
