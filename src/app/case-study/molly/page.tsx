import type { Metadata } from "next";
import { ProjectDetail } from "@/components/projects/project-detail";
import { molly } from "@/components/projects/detail-data";

export const metadata: Metadata = { title: "Molly • Modern Web Design & UX Strategy • Case Study" };

export default function ProjectDetailPage() {
  return <ProjectDetail detail={molly} />;
}
