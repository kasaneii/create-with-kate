import type { Metadata } from "next";
import { ProjectDetail } from "@/components/projects/project-detail";
import { alexCarter } from "@/components/projects/detail-data";

export const metadata: Metadata = {
  title: "Kate Pearzel ? Designer & Developer",
};

export default function AlexCarterPage() {
  return <ProjectDetail detail={alexCarter} />;
}
