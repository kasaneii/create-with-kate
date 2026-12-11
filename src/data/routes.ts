/** Verified source slugs. These are route plans, not implemented pages. */
export const workSlugs = ["lumenvoice", "alex-carter", "pruvia-marketing", "riceville-autobody-trailer-llc", "jaruda-aesthetics", "sevendollarsites", "the-builder-brand", "twlvone", "pink-parlour", "maxsupport", "techsourcify"] as const;
export const caseStudySlugs = ["upcountry-manpower-agency", "molly", "oh-japan"] as const;
export const staticRoutes = ["/", "/work", "/case-study", "/playground", "/resume", "/contact"] as const;
export type WorkSlug = (typeof workSlugs)[number];
export type CaseStudySlug = (typeof caseStudySlugs)[number];
export const unresolvedProjectNavigation = [
  { slug: "lumenvoice", direction: "previous", destination: null },
  { slug: "techsourcify", direction: "next", destination: null },
] as const;
