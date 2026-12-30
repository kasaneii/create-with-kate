import type { Metadata } from "next";
import { ProjectListing } from "@/components/listing/project-listing";
import { socialImages } from "../social-images";

export const metadata: Metadata = {
  title: "Selected Work • UI/UX & Web Development Projects • Kate Pearzel",
  ...socialImages("work"),
};

export default function WorkPage() {
  return <ProjectListing kind="work" />;
}
