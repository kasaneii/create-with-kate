import type { Metadata } from "next";
import { ProjectDetail } from "@/components/projects/project-detail";
import { ohJapan } from "@/components/projects/detail-data";

export const metadata: Metadata = { title: "Oh Japan • Cross-Cultural UX & Web Design • Case Study" };

export default function ProjectDetailPage() {
  return <ProjectDetail detail={ohJapan} />;
}
