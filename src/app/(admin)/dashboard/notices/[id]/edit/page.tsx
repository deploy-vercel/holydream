import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaExternalLinkAlt } from "react-icons/fa";
import { NoticeForm } from "@/components/admin/notice-form";
import { adminBtn, PageHeader } from "@/components/admin/ui";
import { getNotice, listPublicFiles } from "@/lib/admin-data";

// Auth-gated, rendered per request.
export const instant = false;

export const metadata: Metadata = { title: "Edit notice" };

export default async function EditNoticePage({ params }: PageProps<"/dashboard/notices/[id]/edit">) {
  const { id } = await params;
  const [notice, files] = await Promise.all([getNotice(id), listPublicFiles()]);
  if (!notice) notFound();
  return (
    <>
      <PageHeader
        title="Edit notice"
        description={notice.title}
        actions={
          notice.published && (
            <a href={`/notices/${notice.id}`} target="_blank" rel="noopener noreferrer" className={adminBtn.secondary}>
              <FaExternalLinkAlt aria-hidden /> View on website
            </a>
          )
        }
      />
      <NoticeForm notice={notice} files={files} />
    </>
  );
}
