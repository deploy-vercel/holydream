import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryForm } from "@/components/admin/gallery-form";
import { PageHeader } from "@/components/admin/ui";
import { getGalleryItem, listGallery, listPublicFiles } from "@/lib/admin-data";

// Auth-gated, rendered per request.
export const instant = false;

export const metadata: Metadata = { title: "Edit photo" };

export default async function EditGalleryItemPage({ params }: PageProps<"/dashboard/gallery/[id]/edit">) {
  const id = Number((await params).id);
  const [item, files, items] = await Promise.all([
    Number.isInteger(id) ? getGalleryItem(id) : null,
    listPublicFiles(),
    listGallery(),
  ]);
  if (!item) notFound();
  const categories = [...new Set(items.map((i) => i.category))];
  return (
    <>
      <PageHeader title="Edit photo" description={item.title} />
      <GalleryForm item={item} images={files.images} categories={categories} />
    </>
  );
}
