"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { FaArrowRight, FaBullhorn, FaCalendarAlt, FaDownload, FaExternalLinkAlt, FaFilePdf, FaPaperclip } from "react-icons/fa";
import { HiX } from "react-icons/hi";
import { shimmerPlaceholder } from "@/content/images";
import type { PublicAnnouncement } from "@/lib/data";
import { categoryMeta } from "@/lib/notice-meta";
import { cn, formatDate, isExternal } from "@/lib/utils";

const storageKey = (a: PublicAnnouncement) => `announcement:${a.id}:${a.updatedAt}`;

function alreadySeen(a: PublicAnnouncement) {
  try {
    if (a.frequency === "once") return Boolean(localStorage.getItem(storageKey(a)));
    if (a.frequency === "session") return Boolean(sessionStorage.getItem(storageKey(a)));
  } catch {
    /* storage unavailable */
  }
  return false;
}

function markSeen(a: PublicAnnouncement) {
  try {
    if (a.frequency === "once") localStorage.setItem(storageKey(a), "1");
    if (a.frequency === "session") sessionStorage.setItem(storageKey(a), "1");
  } catch {
    /* storage unavailable */
  }
}

const SAFE = /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i;

/** **bold** and [link](href) inline formatting. */
function Inline({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold)
          return (
            <strong key={i} className="font-semibold text-navy-900">
              {bold[1]}
            </strong>
          );
        const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link && SAFE.test(link[2])) {
          const cls = "font-medium text-brand-600 underline-offset-2 hover:underline";
          return isExternal(link[2]) ? (
            <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className={cls}>
              {link[1]}
            </a>
          ) : (
            <Link key={i} href={link[2]} onClick={onNavigate} className={cls}>
              {link[1]}
            </Link>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

function SmartLink({ href, children, className, onNavigate }: { href: string; children: ReactNode; className?: string; onNavigate: () => void }) {
  if (isExternal(href) || /^(tel:|mailto:)/.test(href) || /\.pdf$/i.test(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onNavigate}>
      {children}
    </Link>
  );
}

const buttonStyle = {
  primary: "bg-gradient-to-r from-navy-900 to-brand-600 text-white shadow-lg shadow-brand-600/20 hover:opacity-90",
  outline: "border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white",
};
const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition";

function AnnouncementDialog({
  a,
  counter,
  onClose,
}: {
  a: PublicAnnouncement;
  counter?: string;
  onClose: () => void;
}) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const paragraphs = a.text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-950/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "flex max-h-[92vh] w-full animate-fade-in flex-col overflow-hidden rounded-2xl bg-white shadow-2xl",
          a.size === "lg" ? "max-w-4xl" : "max-w-xl",
        )}
      >
        <div className="flex items-center gap-3 bg-gradient-to-r from-navy-900 via-navy-800 to-brand-700 px-5 py-4 text-white">
          <FaBullhorn className="shrink-0 text-2xl text-gold-400" aria-hidden />
          <h2 id={titleId} className="min-w-0 flex-1 font-display text-lg leading-snug !text-white sm:text-xl">
            {a.title}
          </h2>
          {a.badge && (
            <span className="shrink-0 rounded bg-red-600 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider">{a.badge}</span>
          )}
          {counter && <span className="shrink-0 text-xs text-white/60">{counter}</span>}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
            aria-label="Close announcement"
          >
            <HiX aria-hidden />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
          {(a.heading || paragraphs.length > 0) && (
            <div className="text-center">
              {a.heading && <p className="font-display text-xl text-brand-700 sm:text-2xl">{a.heading}</p>}
              {paragraphs.length > 0 && (
                <div className={cn("space-y-2 text-[15px] leading-relaxed text-slate-700", a.heading && "mt-2")}>
                  {paragraphs.map((p, i) => (
                    <p key={i}>
                      <Inline text={p} onNavigate={onClose} />
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}

          {a.image && (
            <figure>
              {a.imageLink ? (
                <SmartLink href={a.imageLink} onNavigate={onClose}>
                  <Image
                    src={a.image}
                    alt={a.imageCaption || a.title}
                    width={1100}
                    height={720}
                    placeholder={shimmerPlaceholder}
                    className="mx-auto max-h-[60vh] w-auto max-w-full rounded-xl object-contain"
                  />
                </SmartLink>
              ) : (
                <Image
                  src={a.image}
                  alt={a.imageCaption || a.title}
                  width={1100}
                  height={720}
                  placeholder={shimmerPlaceholder}
                  className="mx-auto max-h-[60vh] w-auto max-w-full rounded-xl object-contain"
                />
              )}
              {a.imageCaption && <figcaption className="mt-2 text-center text-sm text-slate-500">{a.imageCaption}</figcaption>}
            </figure>
          )}

          {a.notice && (
            <div className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm">
              {a.notice.image && (
                <Image
                  src={a.notice.image}
                  alt=""
                  width={80}
                  height={80}
                  className="hidden h-20 w-20 shrink-0 rounded-lg object-cover sm:block"
                />
              )}
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 font-semibold capitalize text-brand-700">
                    {categoryMeta(a.notice.category).label}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FaCalendarAlt aria-hidden /> {formatDate(a.notice.date)}
                  </span>
                </p>
                <p className="mt-1.5 font-display text-lg leading-snug text-navy-900">{a.notice.title}</p>
                {a.notice.summary && <p className="mt-1 line-clamp-3 text-sm text-slate-600">{a.notice.summary}</p>}
                <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold">
                  <Link
                    href={`/notices/${a.notice.id}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 text-brand-700 hover:text-gold-600"
                  >
                    Read notice <FaArrowRight aria-hidden />
                  </Link>
                  {a.notice.attachment && (
                    <a
                      href={a.notice.attachment}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-600 hover:text-brand-700"
                    >
                      <FaPaperclip aria-hidden /> Attachment
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {a.pdf && (
            <div>
              <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:block">
                <iframe src={a.pdf} title="PDF document" className="h-[55vh] w-full" loading="lazy" />
              </div>
              <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:hidden">
                <FaFilePdf className="shrink-0 text-4xl text-red-600" aria-hidden />
                <p className="text-sm text-slate-600">
                  Tap <strong>View full</strong> to open the PDF.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <a href={a.pdf} target="_blank" rel="noopener noreferrer" className={cn(btn, buttonStyle.outline)}>
                  <FaExternalLinkAlt aria-hidden /> View full
                </a>
                <a href={a.pdf} download="" className={cn(btn, "bg-gold-400 text-navy-950 shadow-lg shadow-gold-500/20 hover:bg-gold-300")}>
                  <FaDownload aria-hidden /> Download PDF
                </a>
              </div>
            </div>
          )}
        </div>

        {(a.primaryLabel || a.secondaryLabel) && (
          <div className="flex flex-wrap justify-center gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-4">
            {a.primaryLabel && a.primaryHref && (
              <SmartLink href={a.primaryHref} onNavigate={onClose} className={cn(btn, buttonStyle.primary)}>
                {a.primaryLabel}
              </SmartLink>
            )}
            {a.secondaryLabel && a.secondaryHref && (
              <SmartLink href={a.secondaryHref} onNavigate={onClose} className={cn(btn, buttonStyle.outline)}>
                {a.secondaryLabel}
              </SmartLink>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/** Loads active announcements and shows them one after another as a modal. */
export function AnnouncementPopup() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [queue, setQueue] = useState<PublicAnnouncement[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(() => {
      fetch("/api/announcements/active")
        .then((r) => (r.ok ? r.json() : null))
        .then((json: { data?: PublicAnnouncement[] } | null) => {
          if (cancelled || !json?.data) return;
          const list = json.data.filter((a) => (a.showOn === "all" || isHome) && !alreadySeen(a));
          setQueue(list);
          setTotal(list.length);
        })
        .catch(() => {});
    }, 700);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [isHome, pathname]);

  const close = useCallback(() => {
    setQueue((q) => {
      if (q[0]) markSeen(q[0]);
      return q.slice(1);
    });
  }, []);

  const current = queue[0];
  if (!current) return null;
  return (
    <AnnouncementDialog
      key={current.id}
      a={current}
      counter={total > 1 ? `${total - queue.length + 1} / ${total}` : undefined}
      onClose={close}
    />
  );
}
