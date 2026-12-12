import type { Metadata } from "next";
import { ProjectListing } from "@/components/listing/project-listing";

export const metadata: Metadata = {
  title: "Case Studies • UX-Driven Web Projects • Kate Pearzel",
};

export default function CaseStudiesPage() {
  return <ProjectListing kind="case-study" />;
}
