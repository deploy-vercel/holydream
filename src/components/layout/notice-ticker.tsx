import Link from "next/link";
import type { CSSProperties } from "react";
import { FaBullhorn } from "react-icons/fa";
import { getTickerNotices } from "@/lib/data";
import { dateParts } from "@/lib/utils";

/** Shown when there are no published notices yet. */
const fallbackTicker = [
  "Welcome to Holy Dream Academy — Modern, Islamic & Digital Education",
  "Session 2027 admission is going on — Play to Class Seven. Call 01965-571547",
  "English Medium (Play–Five) · English Version (Six–Seven) · Chhengarchar, Matlab Uttar, Chandpur",
];

type TickerItem = { title: string; href: string; date?: Date; isNew?: boolean };

function TickerLink({ item, copy = false }: { item: TickerItem; copy?: boolean }) {
  const d = item.date ? dateParts(item.date) : null;
  return (
    <Link
      href={item.href}
      tabIndex={copy ? -1 : undefined}
      className="group inline-flex items-center gap-2.5 whitespace-nowrap pr-10 text-sm text-navy-900"
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden />
      {item.isNew && (
        <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none text-white">
          New
        </span>
      )}
      {d && (
        <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-semibold text-white">
          {d.day} {d.month}, {d.year}
        </span>
      )}
      <span className="font-medium group-hover:text-brand-600 group-hover:underline">{item.title}</span>
    </Link>
  );
}

export async function NoticeTicker() {
  let items: TickerItem[];
  try {
    const notices = await getTickerNotices();
    items = notices.length
      ? notices.map((n) => ({ title: n.title, date: n.date, isNew: n.isNew, href: `/notices/${n.id}` }))
      : fallbackTicker.map((title) => ({ title, href: "/notices" }));
  } catch {
    items = fallbackTicker.map((title) => ({ title, href: "/notices" }));
  }

  const duration = Math.max(25, Math.round(items.reduce((sum, i) => sum + i.title.length, 0) / 5));

  return (
    <div className="relative z-30 flex h-11 items-stretch border-b border-gold-200 bg-gold-50">
      <Link
        href="/notices"
        className="relative z-10 flex shrink-0 items-center gap-2 bg-gold-400 pl-4 pr-6 text-xs font-bold uppercase tracking-wider text-navy-950 [clip-path:polygon(0_0,100%_0,calc(100%-14px)_100%,0_100%)] sm:pl-6 sm:pr-8 sm:text-[13px]"
      >
        <FaBullhorn aria-hidden /> <span className="hidden sm:inline">Latest</span> Notice
      </Link>
      <div className="relative flex min-w-0 flex-1 items-center overflow-hidden">
        <div
          className="marquee-track flex w-max animate-marquee items-center"
          style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
        >
          <div className="flex items-center">
            {items.map((item, i) => (
              <TickerLink key={`a-${i}`} item={item} />
            ))}
          </div>
          <div className="flex items-center" aria-hidden="true">
            {items.map((item, i) => (
              <TickerLink key={`b-${i}`} item={item} copy />
            ))}
          </div>
        </div>
        <span
          className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-gold-50 to-transparent"
          aria-hidden
        />
      </div>
    </div>
  );
}

/** Static placeholder with the same height while notices stream in. */
export function NoticeTickerFallback() {
  return (
    <div className="relative z-30 flex h-11 items-stretch border-b border-gold-200 bg-gold-50">
      <span className="relative z-10 flex shrink-0 items-center gap-2 bg-gold-400 pl-4 pr-6 text-xs font-bold uppercase tracking-wider text-navy-950 [clip-path:polygon(0_0,100%_0,calc(100%-14px)_100%,0_100%)] sm:pl-6 sm:pr-8 sm:text-[13px]">
        <FaBullhorn aria-hidden /> <span className="hidden sm:inline">Latest</span> Notice
      </span>
    </div>
  );
}
