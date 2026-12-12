type AssetId = `asset-${string}`;
type VideoId = `video-original-${string}`;

interface ProjectIdentity {
  slug: string;
  title: string;
  mark: AssetId;
}

export interface WorkProject extends ProjectIdentity {
  kind: "work";
  industry: string;
  year: number;
  roles: readonly string[];
  poster: AssetId;
  preview: VideoId;
}

export interface CaseStudyProject extends ProjectIdentity {
  kind: "case-study";
  description: string;
  technology: string;
  projectType: string;
  primary: AssetId;
  side: AssetId;
  preview: VideoId;
}

export const workProjects: readonly WorkProject[] = [
  {
    kind: "work",
    slug: "lumenvoice",
    title: "LumenVoice",
    industry: "SaaS",
    year: 2025,
    roles: ["UI/UX DESIGN","FRAMER DEVELOPMENT","COMPONENT & SECTION DESIGN","DESIGN SYSTEM SETUP","INTERACTION & MOTION DESIGN","LANDING PAGE OPTIMIZATION"],
    poster: "asset-010",
    mark: "asset-011",
    preview: "video-original-01",
  },
  {
    kind: "work",
    slug: "alex-carter",
    title: "Alex Carter",
    industry: "Portfolio",
    year: 2025,
    roles: ["WEBSITE DESIGNER & DEVELOPER","UI/UX DESIGNER","INTERACTION DESIGNER","FRAMER"],
    poster: "asset-006",
    mark: "asset-007",
    preview: "video-original-04",
  },
  {
    kind: "work",
    slug: "pruvia-marketing",
    title: "Pruvia Marketing",
    industry: "Digital Marketing",
    year: 2025,
    roles: ["WEB DESIGNER","DEVELOPER","FRAMER","COPYWRITING & SEO"],
    poster: "asset-056",
    mark: "asset-092",
    preview: "video-original-07",
  },
  {
    kind: "work",
    slug: "riceville-autobody-trailer-llc",
    title: "Riceville Autobody & Trailer LLC",
    industry: "Business",
    year: 2025,
    roles: ["WEB DESIGNER","DEVELOPER","WORDPRESS","ELEMENTOR","COPYWRITING & SEO"],
    poster: "asset-246",
    mark: "asset-247",
    preview: "video-original-23",
  },
  {
    kind: "work",
    slug: "jaruda-aesthetics",
    title: "Jaruda Aesthetics",
    industry: "Beauty & Wellness",
    year: 2025,
    roles: ["WEB DESIGNER","DEVELOPER","REDESIGN","MAINTENANCE","WORDPRESS","ELEMENTOR"],
    poster: "asset-054",
    mark: "asset-248",
    preview: "video-original-24",
  },
  {
    kind: "work",
    slug: "sevendollarsites",
    title: "Sevendollarsites",
    industry: "Landing page",
    year: 2025,
    roles: ["WORDPRESS","ELEMENTOR","WEB DESIGN","DEVELOPMENT","COPYWRITING & SEO"],
    poster: "asset-004",
    mark: "asset-005",
    preview: "video-original-03",
  },
  {
    kind: "work",
    slug: "the-builder-brand",
    title: "The Builder Brand",
    industry: "Landing page",
    year: 2025,
    roles: ["WEB DESIGN","BRANDING","COPYWRITING"],
    poster: "asset-008",
    mark: "asset-009",
    preview: "video-original-02",
  },
  {
    kind: "work",
    slug: "twlvone",
    title: "TWLVONE",
    industry: "Landing page",
    year: 2025,
    roles: ["WEB DESIGN","BRANDING","COPYWRITING"],
    poster: "asset-069",
    mark: "asset-249",
    preview: "video-original-25",
  },
  {
    kind: "work",
    slug: "pink-parlour",
    title: "Pink Parlour",
    industry: "E-commerce",
    year: 2024,
    roles: ["SHOPIFY","WEB DESIGN","MIGRATION","DEVELOPMENT","COPYWRITING & SEO","RESPONSIVE DESIGN"],
    poster: "asset-055",
    mark: "asset-250",
    preview: "video-original-26",
  },
  {
    kind: "work",
    slug: "maxsupport",
    title: "Maxsupport",
    industry: "Landing page",
    year: 2024,
    roles: ["MAINTENANCE","WEB DESIGN","DEVELOPMENT","JAVASCRIPT","BOOTSTRAP","UI/UX"],
    poster: "asset-057",
    mark: "asset-251",
    preview: "video-original-27",
  },
  {
    kind: "work",
    slug: "techsourcify",
    title: "Techsourcify",
    industry: "Landing page",
    year: 2024,
    roles: ["WEB DESIGN","DEVELOPMENT","JAVASCRIPT","TAILWIND CSS","RESPONSIVE DESIGN","UI/UX"],
    poster: "asset-067",
    mark: "asset-252",
    preview: "video-original-28",
  },
];

export const caseStudies: readonly CaseStudyProject[] = [
  {
    kind: "case-study",
    slug: "upcountry-manpower-agency",
    title: "UMA",
    description: "A professional recruitment website built with a custom WordPress architecture and Bootstrap to connect Sri Lankan talent with global employers through a clean, high-trust digital interface.",
    technology: "Bootstrap",
    projectType: "Agency Website",
    mark: "asset-186",
    primary: "asset-202",
    side: "asset-203",
    preview: "video-original-17",
  },
  {
    kind: "case-study",
    slug: "molly",
    title: "Molly",
    description: "A dedicated Help Center for an HRIS web app, designed to help employers and employees navigate features and manage HR tasks more efficiently.",
    technology: "Bootstrap",
    projectType: "HRIS Help Center",
    mark: "asset-195",
    primary: "asset-204",
    side: "asset-205",
    preview: "video-original-20",
  },
  {
    kind: "case-study",
    slug: "oh-japan",
    title: "Oh! Japan",
    description: "A streamlined HR dashboard for managing leave requests, consultations, payslips, and employee support with clarity, speed, and efficiency.",
    technology: "Bootstrap",
    projectType: "HR Web App",
    mark: "asset-188",
    primary: "asset-206",
    side: "asset-207",
    preview: "video-original-18",
  },
];
