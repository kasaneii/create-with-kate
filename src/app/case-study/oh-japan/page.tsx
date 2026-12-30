import type { Metadata } from "next";
import { ProjectDetail } from "@/components/projects/project-detail";
import { ohJapan } from "@/components/projects/detail-data";
import { socialImages } from "../../social-images";

export const metadata: Metadata = { title: "Oh Japan • Cross-Cultural UX & Web Design • Case Study", ...socialImages("case-study-oh-japan") };

export default function ProjectDetailPage() {
  return <ProjectDetail detail={ohJapan} />;
}
