"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

/** Keeps the public website in light mode (dark mode is only for the dashboard). */
export function SiteThemeReset() {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);
  return null;
}

/** Thin progress bar at the top of the page while navigating between pages. */
export function NavProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = `${pathname}?${searchParams}`;
  const [pendingFrom, setPendingFrom] = useState<string | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      setPendingFrom(`${window.location.pathname}?${new URLSearchParams(window.location.search)}`);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (pendingFrom !== current) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-[3px]" role="progressbar" aria-label="Loading page">
      <div className="h-full animate-[nav-progress_8s_cubic-bezier(0.1,0.7,0.3,1)_forwards] bg-gradient-to-r from-brand-600 via-brand-400 to-gold-400 shadow-[0_0_10px_rgba(18,108,181,0.6)]" />
    </div>
  );
}
