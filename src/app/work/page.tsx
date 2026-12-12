import type { Metadata } from "next";
import { ProjectListing } from "@/components/listing/project-listing";

export const metadata: Metadata = {
  title: "Selected Work • UI/UX & Web Development Projects • Kate Pearzel",
};

export default function WorkPage() {
  return <ProjectListing kind="work" />;
}
