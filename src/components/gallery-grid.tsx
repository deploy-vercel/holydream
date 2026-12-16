"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaSearchPlus } from "react-icons/fa";
import { HiX } from "react-icons/hi";
import { Img } from "@/components/ui/primitives";
import type { GalleryPhoto } from "@/lib/data";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;

function Lightbox({
  items,
  index,
  onClose,
  onMove,
}: {
  items: GalleryPhoto[];
  index: number;
  onClose: () => void;
  onMove: (step: number) => void;
}) {
  const item = items[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onMove(-1);
      if (e.key === "ArrowRight") onMove(1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onMove]);

  return (
    <div
      className="fixed inset-0 z-[60] flex animate-fade-in items-center justify-center bg-navy-950/95 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <button type="button" className="absolute inset-0 cursor-zoom-out" onClick={onClose} aria-label="Close" />
      <figure className="relative z-10 flex max-h-full w-full max-w-5xl flex-col items-center">
        <div className="relative h-[70vh] w-full">
          <Img src={item.src} alt={item.title} fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-contain" />
        </div>
        <figcaption className="mt-4 text-center text-white">
          <span className="font-display text-lg">{item.title}</span>
          <span className="ml-3 rounded-full bg-gold-400 px-2.5 py-0.5 text-[10px] font-bold uppercase text-navy-950">
            {item.category}
          </span>
          <p className="mt-1 text-xs text-white/50">
            {index + 1} / {items.length}
          </p>
        </figcaption>
      </figure>
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
        aria-label="Close"
      >
        <HiX size={22} />
      </button>
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => onMove(-1)}
            className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-gold-400 hover:text-navy-950"
            aria-label="Previous photo"
          >
            <FaChevronLeft aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => onMove(1)}
            className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-gold-400 hover:text-navy-950"
            aria-label="Next photo"
          >
            <FaChevronRight aria-hidden />
          </button>
        </>
      )}
    </div>
  );
}

/** Masonry-style photo grid with category filter, "show more" and lightbox. */
export function GalleryGrid({
  items,
  categories = [],
  limit,
}: {
  items: GalleryPhoto[];
  categories?: string[];
  /** Show a fixed number of photos (home page preview) with no paging. */
  limit?: number;
}) {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => (filter === "All" ? items : items.filter((i) => i.category === filter)), [items, filter]);
  const visible = useMemo(() => filtered.slice(0, limit || visibleCount), [filtered, limit, visibleCount]);

  const close = useCallback(() => setOpen(null), []);
  const move = useCallback(
    (step: number) => setOpen((cur) => (cur === null ? cur : (cur + step + visible.length) % visible.length)),
    [visible.length],
  );

  if (!items.length) {
    return <p className="text-center text-sm text-slate-500">Photos will be added soon.</p>;
  }

  return (
    <>
      {categories.length > 1 && (
        <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter photos">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => {
                setFilter(c);
                setVisibleCount(PAGE_SIZE);
              }}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition",
                filter === c
                  ? "bg-navy-900 text-white shadow-md"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <ul className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 md:grid-cols-3 lg:auto-rows-[230px]">
        {visible.map((item, i) => (
          <li key={item.id} className={cn(i % 7 === 0 && "col-span-2 row-span-2")}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block h-full w-full overflow-hidden rounded-2xl bg-slate-100 shadow-sm"
              aria-label={`Open photo: ${item.title || i + 1}`}
            >
              <Img
                src={item.src}
                alt={item.title || "School photo"}
                fill
                sizes={i % 7 === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
                quality={60}
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-950/60 p-3 text-center text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-400 text-navy-950">
                  <FaSearchPlus aria-hidden />
                </span>
                <span className="font-display text-sm sm:text-base">{item.title}</span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  {item.category}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {!limit && filtered.length > visible.length && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
            className="rounded-full border border-brand-300 bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition hover:bg-brand-50 active:scale-[0.98]"
          >
            Show more photos ({filtered.length - visible.length} more)
          </button>
        </div>
      )}
      {open !== null && visible[open] && <Lightbox items={visible} index={open} onClose={close} onMove={move} />}
    </>
  );
}
