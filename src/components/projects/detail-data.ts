import { caseStudies, workProjects } from "@/components/listing/project-data";
import type { ProjectPreview } from "@/components/listing/project-listing";

type AssetId = `asset-${string}`;
type VideoId = `video-original-${string}`;

export type Media = {
  shape: "cover" | "wide" | "square" | "video";
  asset?: AssetId;
  video?: VideoId;
};

export type EditorialSection = {
  kind: "overview" | "feature";
  title: string;
  lead: string;
  body: string;
  website?: string;
};

type DetailBase = {
  slug: string;
  heading: string;
  year: number;
  roles: readonly string[];
  niche: string;
  website: string;
  related: readonly ProjectPreview[];
};

export type WorkDetail = DetailBase & {
  kind: "work";
  overview: string;
  outcomes: readonly { label: string; value: string; asset?: AssetId }[];
  cover: Media;
  gallery: readonly Media[];
  previous: string;
  previousAccessibleLabel?: string;
  next: string;
  nextAccessibleLabel?: string;
};

export type CaseDetail = DetailBase & {
  kind: "case-study";
  overview: EditorialSection;
  challenges: EditorialSection;
  conclusion: EditorialSection;
  opening: readonly Media[];
  closing: readonly Media[];
};

export type Detail = WorkDetail | CaseDetail;

const alex = workProjects.find(project => project.slug === "alex-carter")!;
const uma = caseStudies.find(project => project.slug === "upcountry-manpower-agency")!;
const upcountryWebsite = "https://upcountry-manpower-agency.vercel.app/";

const casePreviews = [
  {
    ...uma,
    industry: "Corporate Websites",
    year: 2024,
    roles: ["UI/UX DESIGN", "WEB DESIGN", "FRONT-END DEVELOPMENT", "WORDPRESS CMS INTEGRATION"],
    poster: "asset-185",
  },
  {
    ...caseStudies.find(project => project.slug === "molly")!,
    industry: "Help Center Page",
    year: 2023,
    roles: ["UI/UX DESIGN", "FRONTEND DEVELOPMENT", "INFORMATION ARCHITECTURE", "KNOWLEDGE BASE DESIGN"],
    poster: "asset-194",
  },
  {
    ...caseStudies.find(project => project.slug === "oh-japan")!,
    industry: "Dashboard / HR Tools",
    year: 2025,
    roles: ["UI/UX DESIGN", "FRONTEND DEVELOPMENT", "BRANDING & IDENTITY", "DESIGN SYSTEMS"],
    poster: "asset-187",
  },
] satisfies ProjectPreview[];

export const alexCarter: WorkDetail = {
  slug: alex.slug,
  heading: alex.title.toUpperCase(),
  year: alex.year,
  kind: "work",
  roles: ["Website Designer & Developer","UI/UX Designer","Interaction Designer","Framer"],
  niche: "Portfolio Framer Template",
  website: "https://byalexcarter.framer.website/",
  overview: "Designed and developed Alex Carter, a creative portfolio template built in Framer for Nuttifox. The template was created for Interface, Nuttifox’s Framer community marketplace for templates, components, and plugins. It balances editorial aesthetics with immersive interaction, resulting in a clean, responsive, and reusable portfolio that highlights photography through strong typography, minimal layouts, and subtle motion.",
  outcomes: [{"label":"Tool","value":"Framer","asset":"asset-085"},{"label":"Problem","value":"Portfolio lacked editorial depth and interaction"},{"label":"Solution","value":"Minimal, immersive photography template"},{"label":"Impact","value":"Stronger visual storytelling"}],
  cover: {"shape":"cover","asset":"asset-084"},
  gallery: [{"shape":"wide","asset":"asset-086"},{"shape":"square","asset":"asset-087"},{"shape":"square","asset":"asset-088"},{"shape":"wide","asset":"asset-089"},{"shape":"wide","asset":"asset-090"},{"shape":"video","asset":"asset-091","video":"video-original-22"}],
  previous: "/work/lumenvoice#hero",
  next: "/work/pruvia-marketing#hero",
  related: workProjects.filter(project => project.slug === "lumenvoice" || project.slug === "pruvia-marketing"),
};

export const upcountry: CaseDetail = {
  slug: uma.slug,
  heading: "UPCOUNTRY MANPOWER AGENCY",
  website: upcountryWebsite,
  kind: "case-study",
  year: 2024,
  roles: ["UI/UX Design","Frontend Development","Branding & Identity","Design Systems"],
  niche: "Manpower Agency",
  overview: {"kind":"overview","title":"Overview","lead":"Upcountry Manpower Agency (UMA) is a Sri Lanka–based recruitment agency focused on providing manpower solutions for foreign employment. The project aimed to create a professional and trustworthy website that clearly communicates UMA’s services to both job seekers and international employers.","body":"I designed and developed the website using Bootstrap for layout and WordPress as the content management system, while coding the frontend with custom HTML, CSS, JavaScript, jQuery, and PHP. The goal was to deliver a clean, structured platform that is easy to manage while supporting UMA’s recruitment and outsourcing objectives."},
  challenges: {"kind":"feature","title":"Challenges","lead":"One of the main challenges was building a fully custom-coded frontend while still integrating WordPress as a flexible CMS. This required careful planning to ensure content could be updated easily without breaking the layout or design consistency.","body":"Another challenge was presenting complex recruitment information in a clear and accessible way. The site needed to appeal to both job seekers and overseas employers, which meant organizing content strategically and maintaining a professional tone throughout the user experience.","website":upcountryWebsite},
  conclusion: {"kind":"feature","title":"Final thoughts","lead":"The UMA website successfully delivers a clear and credible digital presence for a recruitment agency operating in an international market. The structured layout and clean design help communicate trust, reliability, and professionalism—key qualities in the manpower outsourcing industry.","body":"This project strengthened my experience in combining custom frontend development with WordPress CMS integration. It reinforced the importance of clarity, scalability, and maintainability when building websites for service-driven businesses with global reach."},
  opening: [{"shape":"cover","asset":"asset-197"},{"shape":"cover","asset":"asset-198"},{"shape":"wide","asset":"asset-199"}],
  closing: [{"shape":"wide","asset":"asset-200"},{"shape":"video","video":"video-original-21"}],
  related: casePreviews.filter(project => project.slug !== uma.slug),
};

export const molly: CaseDetail = {
  kind: "case-study",
  slug: "molly",
  heading: "MOLLY",
  website: "https://www.figma.com/proto/dLaE85SVFLdxhzX27S1PdZ/Molly?page-id=1%3A1428&node-id=1-12954&viewport=163%2C510%2C0.06&t=bKjXm8aMpR7V7rYL-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A12954",
  year: 2023,
  roles: ["UI/UX Design","Frontend Development","Branding & Identity","Design Systems"],
  niche: "HR Technology",
  overview: {
    kind: "overview",
    title: "Overview",
    lead: "Molly is an HRIS web application designed to help employers and employees automate and manage essential HR tasks. As part of its platform expansion, the project focused on creating a dedicated Help Center page to support users in navigating features, resolving common issues, and understanding workflows more efficiently.",
    body: "My role involved designing the UI/UX and developing the frontend for the Help Center page using Bootstrap and jQuery. The goal was to create a clear, accessible, and easy-to-navigate support experience that aligned with Molly’s existing dashboard while improving usability for both employees and administrators.",
  },
  challenges: {
    kind: "feature",
    title: "Challenges",
    lead: "One of the main challenges was organizing a large amount of informational content in a way that felt simple and approachable. The Help Center needed to guide users quickly to the answers they were looking for without overwhelming them, which required thoughtful information architecture and clear content hierarchy.",
    body: "My role involved designing the UI/UX and developing the frontend for the Help Center page using Bootstrap and jQuery. The goal was to create a clear, accessible, and easy-to-navigate support experience that aligned with Molly’s existing dashboard while improving usability for both employees and administrators.",
    website: "https://www.figma.com/proto/dLaE85SVFLdxhzX27S1PdZ/Molly?page-id=1%3A1428&node-id=1-12954&viewport=163%2C510%2C0.06&t=bKjXm8aMpR7V7rYL-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A12954",
  },
  conclusion: {
    kind: "feature",
    title: "Final thoughts",
    lead: "The Molly Help Center successfully improved the platform’s support experience by making HR processes easier to understand and navigate. The combination of clean UI, structured layouts, and intuitive interactions helped reduce friction for users interacting with complex HR features.",
    body: "This project reinforced the importance of clarity in enterprise and internal tools. Designing a support-focused interface requires balancing functionality with simplicity, and this experience strengthened my approach to creating user-centered solutions for HR and business applications.",
  },
  opening: [
    { shape: "cover", asset: "asset-181" },
    { shape: "cover", asset: "asset-182" },
    { shape: "wide", asset: "asset-183" },
  ],
  closing: [
    { shape: "wide", asset: "asset-184" },
    { shape: "video", video: "video-original-16" },
  ],
  related: casePreviews.filter(project => project.slug !== "molly"),
};

export const ohJapan: CaseDetail = {
  kind: "case-study",
  slug: "oh-japan",
  heading: "OH! JAPAN",
  website: "https://www.figma.com/proto/1a7xToRdcN7WXFnlmB1UBQ/Oh--Jobs.jp?page-id=0%3A1&node-id=18-890&viewport=-106%2C-8349%2C0.32&t=zL5JEDOo7MuzngRq-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A4017",
  year: 2025,
  roles: ["UI/UX Design","Frontend Development","Branding & Identity","Design Systems"],
  niche: "HR Management Web Application",
  overview: {
    kind: "overview",
    title: "Overview",
    lead: "Oh! Japan is a streamlined HR web application built for a Japanese company to help employers manage key employee processes such as leave requests, consultations, payslips, and internal assistance inquiries. Designed as an intuitive dashboard, the platform enables teams to handle day-to-day HR tasks with clarity, speed, and structure.",
    body: "My role covered the complete UI/UX design of all required screens, ensuring every interaction felt seamless and aligned with the needs of both employees and HR personnel. Alongside design, I developed the frontend of the application and established a simple but cohesive brand identity that matched the company’s values and workflow.",
  },
  challenges: {
    kind: "feature",
    title: "Challenges",
    lead: "The main challenge was translating complex HR processes into a layout simple enough for all users—regardless of technical familiarity—to navigate easily. The app needed a structure that reduced friction, offered clear pathways for requests, and eliminated confusion during routine tasks like submitting leaves or checking payslips.",
    body: "Another challenge involved building a scalable design system from scratch that maintained consistency across multiple screens and modules. With features expanding over time, the UI needed flexibility while still delivering a polished, unified experience across the entire dashboard.",
    website: "https://www.figma.com/proto/1a7xToRdcN7WXFnlmB1UBQ/Oh--Jobs.jp?page-id=0%3A1&node-id=18-890&viewport=-106%2C-8349%2C0.32&t=zL5JEDOo7MuzngRq-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A4017",
  },
  conclusion: {
    kind: "feature",
    title: "Final thoughts",
    lead: "Oh! Japan is a streamlined HR web application built for a Japanese company to help employers manage key employee processes such as leave requests, consultations, payslips, and internal assistance inquiries. Designed as an intuitive dashboard, the platform enables teams to handle day-to-day HR tasks with clarity, speed, and structure.",
    body: "This project gave me an opportunity to explore how HR tools can be redesigned to feel more humane, intuitive, and visually structured. It remains one of the projects that strengthened my confidence in designing functional, user-centered systems for real-world business needs.",
  },
  opening: [
    { shape: "cover", asset: "asset-190" },
    { shape: "cover", asset: "asset-191" },
    { shape: "wide", asset: "asset-192" },
  ],
  closing: [
    { shape: "wide", asset: "asset-193" },
    { shape: "video", video: "video-original-19" },
  ],
  related: casePreviews.filter(project => project.slug !== "oh-japan"),
};
