import fs from "node:fs";

// D080: the 16 project routes render the approved homepage CTA instead of their
// page-specific source CTA. The original audits stay untouched; this derives the
// approved expectation from them.
//
// - The CTA keeps its route's source top edge (everything above it is unchanged),
//   and takes the homepage source CTA's left edge, width and height.
// - The footer keeps the homepage source offset from the CTA top and its size.
//
// Phase 7A.2 (D081): all sixteen project routes use the listing variant, which is the
// source /work CTA (same as the homepage except its gradient crop and 50px more space
// on phones), so their reference audit is /work rather than the homepage.
type Rect = { x: number; y: number; width: number; height: number };
type AuditNode = { name: string | null; text: string; rect: Rect };

type Reference = "home" | "work";
const cache = new Map<string, { contact: Rect; footer: Rect }>();

function referenceCta(reference: Reference, width: number) {
  let entry = cache.get(reference + width);
  if (!entry) {
    const audit = JSON.parse(fs.readFileSync("docs/migration/evidence/viewports/" + reference + "/" + width + ".json", "utf8")) as { nodes: AuditNode[] };
    const tail = audit.nodes.slice(audit.nodes.findIndex(node => node.name === "CTA"));
    const footer = tail.find(node => node.text?.startsWith("Create with Kate"));
    if (!tail[0] || !footer) throw new Error("Missing " + reference + " CTA audit at " + width);
    entry = { contact: tail[0].rect, footer: footer.rect };
    cache.set(reference + width, entry);
  }
  return entry;
}

export function sharedCtaExpectation(width: number, routeSourceCta: Rect, reference: Reference = "home") {
  const { contact, footer } = referenceCta(reference, width);
  const top = routeSourceCta.y;
  return {
    contact: { x: contact.x, y: top, width: contact.width, height: contact.height },
    footer: { x: footer.x, y: top + footer.y - contact.y, width: footer.width, height: footer.height },
  };
}
