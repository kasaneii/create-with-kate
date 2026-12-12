import type { Metadata } from "next";
import { ProjectDetail } from "@/components/projects/project-detail";
import { upcountry } from "@/components/projects/detail-data";

export const metadata: Metadata = {
  title: "Upcountry Manpower Agency ? UX & WordPress Redesign ? Case Study",
};

export default function UpcountryPage() {
  return <ProjectDetail detail={upcountry} />;
}
