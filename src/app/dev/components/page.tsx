import { notFound } from "next/navigation";

export default async function ComponentsPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const { ComponentGallery } = await import("@/dev/component-gallery");
  return <ComponentGallery />;
}
