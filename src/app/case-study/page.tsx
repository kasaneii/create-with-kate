import type { Metadata } from "next";
import { ProjectListing } from "@/components/listing/project-listing";
import { socialImages } from "../social-images";

export const metadata: Metadata = {
  title: "Case Studies • UX-Driven Web Projects • Kate Pearzel",
  ...socialImages("case-study"),
};

export default function CaseStudiesPage() {
  return <ProjectListing kind="case-study" />;
}
