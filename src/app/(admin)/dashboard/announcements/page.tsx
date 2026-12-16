import type { Metadata } from "next";
import Link from "next/link";
import { FaEdit, FaPlus, FaToggleOff, FaToggleOn, FaTrash } from "react-icons/fa";
import { deleteAnnouncement, toggleAnnouncementActive } from "@/app/actions/admin";
import { ActionButton } from "@/components/admin/client";
import { adminBtn, card, EmptyState, PageHeader, Pill } from "@/components/admin/ui";
import { listAnnouncements } from "@/lib/admin-data";
import { cn, formatDate } from "@/lib/utils";

// Auth-gated, rendered per request.
export const instant = false;

export const metadata: Metadata = { title: "Announcements" };

const frequencyLabel: Record<string, string> = { always: "Every load", session: "Once per visit", once: "Once per browser" };

export default async function AnnouncementsPage() {
  const items = await listAnnouncements();
  return (
    <>
      <PageHeader
        title="Announcements"
        description="Popup messages shown to visitors (e.g. admission going on). Several active popups are shown one after another."
        actions={
          <Link href="/dashboard/announcements/new" className={adminBtn.primary}>
            <FaPlus aria-hidden /> New announcement
          </Link>
        }
      />
      {items.length === 0 ? (
        <EmptyState title="No announcements" text="Create a popup to highlight important news on the website." />
      ) : (
        <ul className="space-y-3">
          {items.map((a) => (
            <li key={a.id} className={cn(card, "flex flex-col gap-3 p-5 sm:flex-row sm:items-center")}>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {a.active ? <Pill tone="green">Active</Pill> : <Pill>Inactive</Pill>}
                  <Pill tone="blue">{a.showOn === "all" ? "All pages" : "Home page"}</Pill>
                  <Pill tone="violet">{frequencyLabel[a.frequency] ?? a.frequency}</Pill>
                  {a.badge && <Pill tone="red">{a.badge}</Pill>}
                </div>
                <Link href={`/dashboard/announcements/${a.id}/edit`} className="mt-2 block font-semibold text-ink hover:text-brand-600">
                  {a.title}
                </Link>
                <p className="mt-0.5 text-xs text-muted">
                  {a.startAt || a.endAt
                    ? `Scheduled: ${a.startAt ? formatDate(a.startAt, true) : "now"} → ${a.endAt ? formatDate(a.endAt, true) : "no end"}`
                    : "Not scheduled — shown while active"}{" "}
                  · Updated {formatDate(a.updatedAt, true)}
                </p>
              </div>
              <div className="flex shrink-0 gap-1">
                <ActionButton action={toggleAnnouncementActive.bind(null, a.id)} className={adminBtn.ghost} title={a.active ? "Deactivate" : "Activate"}>
                  {a.active ? <FaToggleOn className="text-lg text-emerald-500" aria-hidden /> : <FaToggleOff className="text-lg" aria-hidden />}
                </ActionButton>
                <Link href={`/dashboard/announcements/${a.id}/edit`} className={adminBtn.ghost} title="Edit" aria-label="Edit">
                  <FaEdit aria-hidden />
                </Link>
                <ActionButton
                  action={deleteAnnouncement.bind(null, a.id)}
                  confirm={`Delete the announcement “${a.title}”?`}
                  className={cn(adminBtn.ghost, "hover:text-red-500")}
                  title="Delete"
                >
                  <FaTrash aria-hidden />
                </ActionButton>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
