import type { Metadata } from "next";
import { NoticeForm } from "@/components/admin/notice-form";
import { PageHeader } from "@/components/admin/ui";
import { listPublicFiles } from "@/lib/admin-data";

// Auth-gated, rendered per request.
export const instant = false;

export const metadata: Metadata = { title: "New notice" };

export default async function NewNoticePage() {
  const files = await listPublicFiles();
  return (
    <>
      <PageHeader title="New notice" description="Publish a notice to the Notice Board, home page and ticker." />
      <NoticeForm files={files} />
    </>
  );
}
