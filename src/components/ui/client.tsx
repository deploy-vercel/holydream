"use client";

import { useEffect, useRef, useState } from "react";
import { FaMapMarkedAlt, FaPrint } from "react-icons/fa";
import { cn } from "@/lib/utils";

/** Prints the current page. */
export function PrintButton({ label = "Print", className = "" }: { label?: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-brand-300 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50 print:hidden",
        className,
      )}
    >
      <FaPrint aria-hidden /> {label}
    </button>
  );
}

/** Opens the browser print dialog once the page has loaded (used by A4 print views). */
export function AutoPrint() {
  useEffect(() => {
    const t = setTimeout(() => window.print(), 600);
    return () => clearTimeout(t);
  }, []);
  return null;
}

/**
 * Google Map that loads lazily when scrolled near (or on "Show map").
 * Saves data on slow connections by showing a placeholder first.
 */
export function MapEmbed({
  src,
  title,
  address,
  directionsUrl,
  className,
}: {
  src: string;
  title: string;
  address?: string;
  directionsUrl?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ""))) return;
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setShow(true), {
      rootMargin: "200px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-slate-100", className)}>
      {show ? (
        <iframe
          title={title}
          src={src}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_center,#eef6fc,#e2e8f0)] p-6 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl text-brand-600 shadow">
            <FaMapMarkedAlt aria-hidden />
          </span>
          {address && <p className="max-w-sm text-sm text-slate-600">{address}</p>}
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setShow(true)}
              className="rounded-full bg-navy-900 px-5 py-2 text-sm font-semibold text-white hover:bg-navy-800"
            >
              Show map
            </button>
            {directionsUrl && (
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-brand-300 bg-white px-5 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
              >
                Directions
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
