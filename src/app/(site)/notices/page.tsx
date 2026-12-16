import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { Suspense } from "react";
import { FaChevronLeft, FaChevronRight, FaEye, FaFilePdf, FaSearch, FaThumbtack } from "react-icons/fa";
import { CategoryBadge, NOTICE_FALLBACK_IMAGE } from "@/components/notices";
import { PageHero } from "@/components/ui/page-hero";
import { Container, ImageBox } from "@/components/ui/primitives";
import { banners } from "@/content/images";
import { getNoticePage, normaliseNoticeFilters, NOTICES_PER_PAGE } from "@/lib/data";
import { noticeCategoryOptions } from "@/lib/notice-meta";
import { cn, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Notices & Announcements",
  description: "Important updates and circulars from the school administration.",
  alternates: { canonical: "/notices" },
};

type SearchParams = PageProps<"/notices">["searchParams"];

export default function NoticesPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <PageHero
        title="Notices & Announcements"
        subtitle="Important updates and circulars from the school administration."
        image={banners.notices}
        crumbs={[{ label: "Notice Board" }]}
      />
      <section className="py-12 md:py-16">
        <Container>
          <Suspense fallback={<NoticeBoardSkeleton />}>
            <NoticeBoard searchParams={searchParams} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

async function NoticeBoard({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const filters = normaliseNoticeFilters({ page: first(sp.page), search: first(sp.search), category: first(sp.category) });
  const { items, total, pages, page } = await getNoticePage(filters.page, filters.search, filters.category);

  const href = (p: number) => {
    const q = new URLSearchParams();
    if (filters.search) q.set("search", filters.search);
    if (filters.category) q.set("category", filters.category);
    if (p > 1) q.set("page", String(p));
    const s = q.toString();
    return s ? `/notices?${s}` : "/notices";
  };
  const offset = (page - 1) * NOTICES_PER_PAGE;

  return (
    <>
      <Form
        action="/notices"
        className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_200px_auto]"
      >
        <label className="relative">
          <span className="sr-only">Search notices</span>
          <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            name="search"
            defaultValue={filters.search}
            placeholder="Search notices…"
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100"
          />
        </label>
        <label>
          <span className="sr-only">Category</span>
          <select
            name="category"
            defaultValue={filters.category}
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          >
            <option value="">All categories</option>
            {noticeCategoryOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="h-11 rounded-xl bg-navy-900 px-6 text-sm font-semibold text-white hover:bg-navy-800">
          Search
        </button>
      </Form>

      <p className="mt-6 text-sm text-slate-500">
        {total} notice{total === 1 ? "" : "s"}
        {(filters.search || filters.category) && (
          <>
            {" "}
            found ·{" "}
            <Link href="/notices" className="font-semibold text-brand-700 hover:underline">
              Clear filters
            </Link>
          </>
        )}
      </p>

      {items.length === 0 ? (
        <div className="mt-3 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-14 text-center text-sm text-slate-500">
          No notices match your search.
        </div>
      ) : (
        <>
          {/* Mobile cards */}
          <ul className="mt-3 space-y-3 md:hidden">
            {items.map((n) => (
              <li key={n.id}>
                <Link href={`/notices/${n.id}`} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <ImageBox src={n.image || NOTICE_FALLBACK_IMAGE} sizes="80px" className="h-16 w-20 shrink-0 rounded-xl" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <CategoryBadge category={n.category} />
                      {n.pinned && <FaThumbtack className="text-xs text-gold-700" aria-label="Pinned" />}
                      {n.attachment && <FaFilePdf className="text-xs text-red-600" aria-label="Has PDF attachment" />}
                    </div>
                    <p className="mt-1.5 line-clamp-2 font-semibold leading-snug text-navy-900">{n.title}</p>
                    <p className="mt-1 text-xs text-slate-500">{formatDate(n.date)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop table */}
          <div className="mt-3 hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th scope="col" className="w-14 px-5 py-3 font-semibold">
                    #
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Notice title
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Category
                  </th>
                  <th scope="col" className="whitespace-nowrap px-5 py-3 font-semibold">
                    Date
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((n, i) => (
                  <tr key={n.id} className="hover:bg-brand-50/40">
                    <td className="px-5 py-4">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500">
                        {offset + i + 1}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <ImageBox src={n.image || NOTICE_FALLBACK_IMAGE} sizes="64px" className="h-11 w-16 shrink-0 rounded-lg" />
                        <div>
                          <Link href={`/notices/${n.id}`} className="font-medium text-navy-900 hover:text-brand-700">
                            {n.title}
                          </Link>
                          {(n.pinned || n.attachment) && (
                            <span className="ml-2 inline-flex items-center gap-1.5 align-middle">
                              {n.pinned && <FaThumbtack className="text-xs text-gold-700" aria-label="Pinned" />}
                              {n.attachment && <FaFilePdf className="text-xs text-red-600" aria-label="Has PDF attachment" />}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <CategoryBadge category={n.category} />
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">{formatDate(n.date)}</td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/notices/${n.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gold-100 px-3 py-1.5 text-xs font-semibold text-gold-700 hover:bg-gold-200"
                      >
                        <FaEye aria-hidden /> View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {pages > 1 && <Pagination page={page} pages={pages} href={href} />}
    </>
  );
}

function Pagination({ page, pages, href }: { page: number; pages: number; href: (p: number) => string }) {
  const arrow = "flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600";
  return (
    <nav aria-label="Pages" className="mt-8 flex items-center justify-center gap-2">
      <Link
        href={href(Math.max(1, page - 1))}
        aria-label="Previous page"
        aria-disabled={page === 1}
        className={cn(arrow, page === 1 && "pointer-events-none opacity-40")}
      >
        <FaChevronLeft aria-hidden />
      </Link>
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={href(p)}
          aria-current={p === page ? "page" : undefined}
          className={cn(
            "flex h-10 min-w-10 items-center justify-center rounded-lg px-3 text-sm font-semibold",
            p === page ? "bg-navy-900 text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-brand-300",
          )}
        >
          {p}
        </Link>
      ))}
      <Link
        href={href(Math.min(pages, page + 1))}
        aria-label="Next page"
        aria-disabled={page === pages}
        className={cn(arrow, page === pages && "pointer-events-none opacity-40")}
      >
        <FaChevronRight aria-hidden />
      </Link>
    </nav>
  );
}

function NoticeBoardSkeleton() {
  return (
    <div aria-busy="true">
      <div className="skeleton-shimmer h-[76px] rounded-2xl" />
      <div className="mt-6 space-y-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="skeleton-shimmer h-16 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
