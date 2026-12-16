"use client";

import { useEffect, useState } from "react";
import { FaDesktop, FaMoon, FaSun } from "react-icons/fa";
import { cn } from "@/lib/utils";

type Mode = "system" | "light" | "dark";
const order: Mode[] = ["system", "light", "dark"];

function apply(mode: Mode) {
  const dark = mode === "dark" || (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

/** Cycles System → Light → Dark (stored in localStorage). */
export function ThemeToggle({ className }: { className?: string }) {
  const [mode, setMode] = useState<Mode>("system");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with storage after mount
      if (saved === "light" || saved === "dark") setMode(saved);
    } catch {
      /* ignore */
    }
  }, []);

  const next = order[(order.indexOf(mode) + 1) % order.length];
  const Icon = mode === "dark" ? FaMoon : mode === "light" ? FaSun : FaDesktop;
  const label = `${mode[0].toUpperCase()}${mode.slice(1)} theme`;

  return (
    <button
      type="button"
      title={`${label} — switch to ${next} mode`}
      aria-label={`${label}. Switch to ${next} mode`}
      onClick={() => {
        setMode(next);
        try {
          if (next === "system") localStorage.removeItem("theme");
          else localStorage.setItem("theme", next);
        } catch {
          /* ignore */
        }
        apply(next);
      }}
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line/10 text-muted transition-colors hover:border-brand-500/60 hover:text-brand-500",
        className,
      )}
    >
      <Icon aria-hidden />
    </button>
  );
}
