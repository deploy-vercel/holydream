import { Suspense } from "react";
import Loading from "@/app/(site)/loading";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaCalendarAlt, FaThumbtack } from "react-icons/fa";
import { CategoryBadge, DateBadge } from "@/components/notices";
import { PdfAttachment } from "@/components/pdf-attachment";
import { PrintButton } from "@/components/ui/client";
import { PageHero } from "@/components/ui/page-hero";
import { ImageBox } from "@/components/ui/primitives";
import { HelpCard, SidebarLayout } from "@/components/ui/sidebar";
import { banners } from "@/content/images";
import { getAllPublishedNoticeIds, getPublishedNotice, getRecentNotices } from "@/lib/data";
import { formatDate, paragraphs } from "@/lib/utils";

export async function generateStaticParams() {
  try {
    const rows = await getAllPublishedNoticeIds();
    if (rows.length) return rows.map((r) => ({ id: r.id }));
  } catch {
    // Database unavailable at build time — pages render on demand instead.
  }
  return [{ id: "none" }];
}

export async function generateMetadata({ params }: PageProps<"/notices/[id]">): Promise<Metadata> {
  const notice = await getPublishedNotice((await params).id);
  if (!notice) return { title: "Notice not found" };
  return {
    title: notice.title,
    description: notice.summary || notice.title,
    alternates: { canonical: `/notices/${notice.id}` },
    openGraph: { type: "article", images: notice.image ? [notice.image] : undefined },
  };
}

export default function NoticeDetailPage({ params }: PageProps<"/notices/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Pick<PageProps<"/notices/[id]">, "params">) {
  const { id } = await params;
  const notice = await getPublishedNotice(id);
  if (!notice) notFound();
  const recent = await getRecentNotices(notice.id, 5);

  return (
    <>
      <PageHero
        title="Notice Details"
        image={banners.notices}
        crumbs={[{ label: "Notice Board", href: "/notices" }, { label: "Details" }]}
      />
      <SidebarLayout
        wide
        sidebar={
          <>
            {recent.length > 0 && (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <p className="bg-gradient-to-r from-brand-700 to-brand-600 px-5 py-3.5 font-display text-lg text-white">
                  Recent notices
                </p>
                <ul className="divide-y divide-slate-100">
                  {recent.map((r) => (
                    <li key={r.id}>
                      <Link href={`/notices/${r.id}`} className="flex gap-3 px-5 py-3.5 hover:bg-slate-50">
                        <ImageBox
                          src={r.image || banners.notices}
                          sizes="64px"
                          className="h-12 w-16 shrink-0 rounded-lg"
                        />
                        <span className="min-w-0">
                          <span className="line-clamp-2 text-sm font-medium text-navy-900">{r.title}</span>
                          <span className="mt-1 block text-xs text-slate-500">{formatDate(r.date)}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <HelpCard />
          </>
        }
      >
        <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex items-start gap-5">
            <DateBadge date={notice.date} />
            <div className="min-w-0">
              <CategoryBadge category={notice.category} />
              {notice.pinned && (
                <span className="ml-2 inline-flex items-center gap-1 text-xs font-semibold text-gold-700">
                  <FaThumbtack aria-hidden /> Pinned
                </span>
              )}
              <h2 className="mt-3 font-display text-2xl leading-snug text-navy-900 sm:text-3xl">{notice.title}</h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                <FaCalendarAlt className="text-gold-500" aria-hidden /> {formatDate(notice.date)}
              </p>
            </div>
          </div>
          {notice.image && (
            <ImageBox
              src={notice.image}
              alt={notice.title}
              sizes="(min-width: 1024px) 800px, 100vw"
              className="mt-8 aspect-[16/9] rounded-2xl"
            />
          )}
          <div className="prose-school mt-8">
            {paragraphs(notice.body || notice.summary).map((p, i) => (
              <p key={i} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
          {notice.attachment && <PdfAttachment href={notice.attachment} label={notice.attachmentLabel} className="mt-8" />}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
            <Link href="/notices" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-gold-600">
              <FaArrowLeft aria-hidden /> All notices
            </Link>
            <PrintButton label="Print notice" />
          </div>
        </article>
      </SidebarLayout>
    </>
  );
}
