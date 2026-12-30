import type { Metadata } from "next";
import { ProjectDetail } from "@/components/projects/project-detail";
import { upcountry } from "@/components/projects/detail-data";
import { socialImages } from "../../social-images";

export const metadata: Metadata = {
  title: "Upcountry Manpower Agency ? UX & WordPress Redesign ? Case Study",
  ...socialImages("case-study-upcountry"),
};

export default function UpcountryPage() {
  return <ProjectDetail detail={upcountry} />;
}
