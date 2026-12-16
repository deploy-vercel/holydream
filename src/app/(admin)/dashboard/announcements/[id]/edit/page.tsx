import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnnouncementForm } from "@/components/admin/announcement-form";
import { PageHeader } from "@/components/admin/ui";
import { getAnnouncement, listNoticeOptions, listPublicFiles } from "@/lib/admin-data";

// Auth-gated, rendered per request.
export const instant = false;

export const metadata: Metadata = { title: "Edit announcement" };

export default async function EditAnnouncementPage({ params }: PageProps<"/dashboard/announcements/[id]/edit">) {
  const id = Number((await params).id);
  const [item, files, notices] = await Promise.all([
    Number.isInteger(id) ? getAnnouncement(id) : null,
    listPublicFiles(),
    listNoticeOptions(),
  ]);
  if (!item) notFound();
  return (
    <>
      <PageHeader title="Edit announcement" description={item.title} />
      <AnnouncementForm item={item} files={files} notices={notices} />
    </>
  );
}
