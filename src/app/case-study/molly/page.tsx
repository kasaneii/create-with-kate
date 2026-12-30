import type { Metadata } from "next";
import { ProjectDetail } from "@/components/projects/project-detail";
import { molly } from "@/components/projects/detail-data";
import { socialImages } from "../../social-images";

export const metadata: Metadata = { title: "Molly • Modern Web Design & UX Strategy • Case Study", ...socialImages("case-study-molly") };

export default function ProjectDetailPage() {
  return <ProjectDetail detail={molly} />;
}
