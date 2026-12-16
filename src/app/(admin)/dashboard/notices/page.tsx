import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { FaEdit, FaExternalLinkAlt, FaEye, FaEyeSlash, FaFilePdf, FaPlus, FaSearch, FaThumbtack, FaTrash } from "react-icons/fa";
import { deleteNotice, toggleNoticePinned, toggleNoticePublished } from "@/app/actions/admin";
import { ActionButton, SelectNav } from "@/components/admin/client";
import { adminBtn, adminInput, card, EmptyState, PageHeader, Pill } from "@/components/admin/ui";
import { listNotices } from "@/lib/admin-data";
import { categoryMeta, noticeCategoryOptions } from "@/lib/notice-meta";
import { cn, formatDate } from "@/lib/utils";

// Auth-gated, rendered per request.
export const instant = false;

export const metadata: Metadata = { title: "Notices" };

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function AdminNoticesPage({ searchParams }: PageProps<"/dashboard/notices">) {
  const sp = await searchParams;
  const search = first(sp.search).trim();
  const status = first(sp.status);
  const category = first(sp.category);
  const { rows, total, page, pages } = await listNotices({ search, status, category, page: Number(first(sp.page)) || 1 });

  const pageHref = (p: number) => {
    const q = new URLSearchParams();
    if (search) q.set("search", search);
    if (status) q.set("status", status);
    if (category) q.set("category", category);
    if (p > 1) q.set("page", String(p));
    return `/dashboard/notices${q.size ? `?${q}` : ""}`;
  };

  return (
    <>
      <PageHeader
        title="Notices"
        description="Create, edit, publish and pin notices shown on the Notice Board, home page and ticker."
        actions={
          <Link href="/dashboard/notices/new" className={adminBtn.primary}>
            <FaPlus aria-hidden /> New notice
          </Link>
        }
      />

      <div className={cn(card, "mb-4 flex flex-col gap-3 p-4 md:flex-row md:items-center")}>
        <Form action="/dashboard/notices" className="flex flex-1 gap-2">
          {status && <input type="hidden" name="status" value={status} />}
          {category && <input type="hidden" name="category" value={category} />}
          <div className="relative flex-1">
            <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" aria-hidden />
            <input name="search" defaultValue={search} placeholder="Search title or summary…" className={cn(adminInput, "pl-9")} />
          </div>
          <button type="submit" className={adminBtn.secondary}>
            Search
          </button>
        </Form>
        <div className="flex gap-2">
          <SelectNav
            param="status"
            value={status}
            className={cn(adminInput, "w-36")}
            options={[
              { value: "", label: "All statuses" },
              { value: "published", label: "Published" },
              { value: "draft", label: "Drafts" },
            ]}
          />
          <SelectNav
            param="category"
            value={category}
            className={cn(adminInput, "w-40")}
            options={[{ value: "", label: "All categories" }, ...noticeCategoryOptions]}
          />
        </div>
      </div>

      <p className="mb-3 text-sm text-muted">
        {total} notice{total === 1 ? "" : "s"}
        {(search || status || category) && (
          <>
            {" "}
            ·{" "}
            <Link href="/dashboard/notices" className="font-semibold text-brand-600 hover:underline">
              Clear filters
            </Link>
          </>
        )}
      </p>

      {rows.length === 0 ? (
        <EmptyState
          title="No notices found"
          text="Try a different search, or create the first notice."
          action={
            <Link href="/dashboard/notices/new" className={adminBtn.primary}>
              <FaPlus aria-hidden /> New notice
            </Link>
          }
        />
      ) : (
        <div className={cn(card, "overflow-x-auto")}>
          <table className="w-full min-w-[760px] text-sm">
            <thead className="border-b border-line/10 text-left text-xs uppercase tracking-wider text-subtle">
              <tr>
                <th className="px-4 py-3 font-semibold">Notice</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/10">
              {rows.map((n) => (
                <tr key={n.id} className="hover:bg-surface-2/50">
                  <td className="max-w-md px-4 py-3">
                    <Link href={`/dashboard/notices/${n.id}/edit`} className="font-semibold text-ink hover:text-brand-600">
                      {n.title}
                    </Link>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
                      {n.pinned && (
                        <span className="inline-flex items-center gap-1 text-gold-600">
                          <FaThumbtack aria-hidden /> Pinned
                        </span>
                      )}
                      {n.attachment && (
                        <a href={n.attachment} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-red-500 hover:underline">
                          <FaFilePdf aria-hidden /> PDF
                        </a>
                      )}
                      {n.summary && <span className="line-clamp-1">{n.summary}</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider", categoryMeta(n.category).className)}>
                      {categoryMeta(n.category).label}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-muted">{formatDate(n.date)}</td>
                  <td className="px-4 py-3">{n.published ? <Pill tone="green">Published</Pill> : <Pill tone="amber">Draft</Pill>}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <ActionButton
                        action={toggleNoticePublished.bind(null, n.id)}
                        className={adminBtn.ghost}
                        title={n.published ? "Unpublish" : "Publish"}
                      >
                        {n.published ? <FaEyeSlash aria-hidden /> : <FaEye aria-hidden />}
                      </ActionButton>
                      <ActionButton
                        action={toggleNoticePinned.bind(null, n.id)}
                        className={cn(adminBtn.ghost, n.pinned && "text-gold-600")}
                        title={n.pinned ? "Unpin" : "Pin to top"}
                      >
                        <FaThumbtack aria-hidden />
                      </ActionButton>
                      {n.published && (
                        <a href={`/notices/${n.id}`} target="_blank" rel="noopener noreferrer" className={adminBtn.ghost} title="View on website" aria-label="View on website">
                          <FaExternalLinkAlt aria-hidden />
                        </a>
                      )}
                      <Link href={`/dashboard/notices/${n.id}/edit`} className={adminBtn.ghost} title="Edit" aria-label="Edit">
                        <FaEdit aria-hidden />
                      </Link>
                      <ActionButton
                        action={deleteNotice.bind(null, n.id)}
                        confirm={`Delete “${n.title}”? This cannot be undone.`}
                        className={cn(adminBtn.ghost, "hover:text-red-500")}
                        title="Delete"
                      >
                        <FaTrash aria-hidden />
                      </ActionButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pages > 1 && (
        <nav aria-label="Pages" className="mt-6 flex flex-wrap justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={pageHref(p)}
              aria-current={p === page ? "page" : undefined}
              className={cn(
                "flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm font-semibold",
                p === page ? "bg-navy-900 text-white dark:bg-brand-600" : "border border-line/15 text-muted hover:text-ink",
              )}
            >
              {p}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
