import type { Metadata } from "next";
import { AnnouncementForm } from "@/components/admin/announcement-form";
import { PageHeader } from "@/components/admin/ui";
import { listNoticeOptions, listPublicFiles } from "@/lib/admin-data";

// Auth-gated, rendered per request.
export const instant = false;

export const metadata: Metadata = { title: "New announcement" };

export default async function NewAnnouncementPage() {
  const [files, notices] = await Promise.all([listPublicFiles(), listNoticeOptions()]);
  return (
    <>
      <PageHeader title="New announcement" description="A popup shown to website visitors." />
      <AnnouncementForm files={files} notices={notices} />
    </>
  );
}
