import Link from "next/link";
import { FaArrowRight, FaFilePdf, FaThumbtack } from "react-icons/fa";
import { Img } from "@/components/ui/primitives";
import type { NoticeCardData } from "@/lib/data";
import { categoryMeta } from "@/lib/notice-meta";
import { cn, dateParts } from "@/lib/utils";

export const NOTICE_FALLBACK_IMAGE = "/images/school/sports-opening-ceremony.jpg";

export function CategoryBadge({ category }: { category: string }) {
  const meta = categoryMeta(category);
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
        meta.className,
      )}
    >
      {meta.label}
    </span>
  );
}

export function DateBadge({ date, className }: { date: Date | string; className?: string }) {
  const d = dateParts(date);
  return (
    <div
      className={cn(
        "flex w-16 shrink-0 flex-col items-center overflow-hidden rounded-xl bg-navy-900 text-white shadow-md",
        className,
      )}
    >
      <span className="h-1 w-full bg-gold-400" aria-hidden />
      <span className="pt-1.5 text-2xl font-bold leading-none">{d.day}</span>
      <span className="mt-1 text-[11px] font-semibold uppercase">{d.month}</span>
      <span className="pb-2 text-[10px] text-white/60">{d.year}</span>
    </div>
  );
}

/** Card used on the home page "Latest Notices" section. */
export function NoticeCard({ notice }: { notice: NoticeCardData }) {
  return (
    <div data-reveal="">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5">
        <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
          <Img
            src={notice.image || NOTICE_FALLBACK_IMAGE}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 gap-4 p-5">
          <DateBadge date={notice.date} className="relative z-10 -mt-12 self-start ring-4 ring-white" />
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex flex-wrap items-center gap-1.5">
              <CategoryBadge category={notice.category} />
              {notice.pinned && <FaThumbtack className="text-xs text-gold-700" aria-label="Pinned" />}
              {notice.attachment && <FaFilePdf className="text-xs text-red-600" aria-label="Has PDF attachment" />}
            </div>
            <h3 className="mt-2 line-clamp-2 text-base font-semibold leading-snug text-navy-900">
              <Link href={`/notices/${notice.id}`} className="after:absolute after:inset-0 group-hover:text-brand-700">
                {notice.title}
              </Link>
            </h3>
            {notice.summary && (
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-500">{notice.summary}</p>
            )}
            <div className="mt-auto flex items-center gap-3 pt-3 text-xs font-semibold text-gold-700">
              Read More <FaArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
