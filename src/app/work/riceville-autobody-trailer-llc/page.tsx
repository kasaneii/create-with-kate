import type { Metadata } from "next";
import { ProjectDetail } from "@/components/projects/project-detail";
import { getWorkDetail } from "@/components/projects/work-detail-data";

export const metadata: Metadata = {
  title: "Kate Pearzel • Designer & Developer",
};

export default function WorkDetailPage() {
  return <ProjectDetail detail={getWorkDetail("riceville-autobody-trailer-llc")} />;
}
