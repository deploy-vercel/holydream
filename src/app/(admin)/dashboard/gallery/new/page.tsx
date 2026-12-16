import type { Metadata } from "next";
import { GalleryForm } from "@/components/admin/gallery-form";
import { PageHeader } from "@/components/admin/ui";
import { listGallery, listPublicFiles } from "@/lib/admin-data";

// Auth-gated, rendered per request.
export const instant = false;

export const metadata: Metadata = { title: "Add photo" };

export default async function NewGalleryItemPage() {
  const [files, items] = await Promise.all([listPublicFiles(), listGallery()]);
  const categories = [...new Set(items.map((i) => i.category))];
  return (
    <>
      <PageHeader title="Add photo" description="Add a photo that already exists in the /public folder." />
      <GalleryForm images={files.images} categories={categories} />
    </>
  );
}
