"use client";

import { useEffect, useState } from "react";

type Stats = { today: number; total: number; online: number };

/** Logs one visit per browser session and shows Today / Total / Online counters. */
export function VisitorStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        if (!sessionStorage.getItem("visitor_logged")) {
          await fetch("/api/visitor/log", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ path: window.location.pathname, referrer: document.referrer || "" }),
          });
          sessionStorage.setItem("visitor_logged", "true");
        }
      } catch {
        /* storage or network unavailable */
      }
      try {
        const res = await fetch("/api/visitor/stats", { cache: "no-store" });
        const json = await res.json();
        if (!cancelled && json?.data) setStats(json.data);
      } catch {
        /* ignore */
      }
    };
    const t = setTimeout(run, 400);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, []);

  if (!stats) return null;
  const items: [string, number][] = [
    ["Today", stats.today],
    ["Total", stats.total],
    ["Online", stats.online],
  ];
  return (
    <ul className="flex flex-wrap justify-center gap-2" aria-label="Visitors">
      {items.map(([label, value]) => (
        <li key={label} className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 ring-1 ring-white/10">
          {label === "Online" && <span className="h-1.5 w-1.5 rounded-full bg-green-400" aria-hidden />}
          {label}: <span className="font-semibold text-gold-300">{value.toLocaleString("en-US")}</span>
        </li>
      ))}
    </ul>
  );
}
