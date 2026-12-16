import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaEdit, FaEye, FaEyeSlash, FaPlus, FaTrash } from "react-icons/fa";
import { deleteGalleryItem, toggleGalleryPublished } from "@/app/actions/admin";
import { ActionButton } from "@/components/admin/client";
import { adminBtn, card, EmptyState, PageHeader, Pill } from "@/components/admin/ui";
import { listGallery } from "@/lib/admin-data";
import { cn } from "@/lib/utils";

// Auth-gated, rendered per request.
export const instant = false;

export const metadata: Metadata = { title: "Photo Gallery" };

export default async function AdminGalleryPage() {
  const items = await listGallery();
  return (
    <>
      <PageHeader
        title="Photo Gallery"
        description="Photos shown on the Photo Gallery page and the home page. Copy image files into /public/images first."
        actions={
          <Link href="/dashboard/gallery/new" className={adminBtn.primary}>
            <FaPlus aria-hidden /> Add photo
          </Link>
        }
      />
      {items.length === 0 ? (
        <EmptyState title="No photos yet" action={<Link href="/dashboard/gallery/new" className={adminBtn.primary}>Add photo</Link>} />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {items.map((g) => (
            <li key={g.id} className={cn(card, "overflow-hidden", !g.published && "opacity-70")}>
              <div className="relative aspect-[4/3] bg-surface-2">
                <Image src={g.src} alt={g.title} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                <span className="absolute left-2 top-2 rounded-full bg-navy-950/80 px-2 py-0.5 text-[11px] font-semibold text-white">#{g.sortOrder}</span>
              </div>
              <div className="flex items-start gap-2 p-4">
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 font-semibold text-ink">{g.title}</p>
                  <p className="mt-0.5 flex items-center gap-2 text-xs text-muted">
                    {g.category} {!g.published && <Pill tone="amber">Hidden</Pill>}
                  </p>
                </div>
                <div className="flex shrink-0">
                  <ActionButton action={toggleGalleryPublished.bind(null, g.id)} className={adminBtn.ghost} title={g.published ? "Hide" : "Publish"}>
                    {g.published ? <FaEyeSlash aria-hidden /> : <FaEye aria-hidden />}
                  </ActionButton>
                  <Link href={`/dashboard/gallery/${g.id}/edit`} className={adminBtn.ghost} title="Edit" aria-label="Edit">
                    <FaEdit aria-hidden />
                  </Link>
                  <ActionButton
                    action={deleteGalleryItem.bind(null, g.id)}
                    confirm={`Remove “${g.title}” from the gallery? (The image file stays in /public.)`}
                    className={cn(adminBtn.ghost, "hover:text-red-500")}
                    title="Delete"
                  >
                    <FaTrash aria-hidden />
                  </ActionButton>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
