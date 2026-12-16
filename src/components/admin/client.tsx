"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition, type ReactNode } from "react";
import { FaCheckCircle, FaSpinner } from "react-icons/fa";
import { HiX } from "react-icons/hi";
import { cn } from "@/lib/utils";

/** Runs a server action on click (optionally after a confirm prompt). */
export function ActionButton({
  action,
  confirm,
  className,
  title,
  children,
}: {
  action: () => Promise<void>;
  confirm?: string;
  className?: string;
  title?: string;
  children: ReactNode;
}) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      disabled={pending}
      className={cn(className, pending && "opacity-60")}
      onClick={() => {
        if (confirm && !window.confirm(confirm)) return;
        start(async () => {
          await action();
        });
      }}
    >
      {pending ? <FaSpinner className="animate-spin" aria-hidden /> : children}
    </button>
  );
}

/** Small toast driven by a `?saved=` query parameter after a redirect. */
export function SavedToast() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const saved = params.get("saved");
  const [visible, setVisible] = useState(Boolean(saved));

  useEffect(() => {
    if (!saved) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- show toast for a new ?saved value
    setVisible(true);
    const t = setTimeout(() => {
      setVisible(false);
      const next = new URLSearchParams(params);
      next.delete("saved");
      router.replace(next.size ? `${pathname}?${next}` : pathname, { scroll: false });
    }, 3500);
    return () => clearTimeout(t);
  }, [saved, params, pathname, router]);

  if (!saved || !visible) return null;
  return (
    <div
      role="status"
      className="fixed bottom-5 right-5 z-[80] flex animate-fade-up items-center gap-3 rounded-xl border border-emerald-500/30 bg-surface px-4 py-3 text-sm font-medium text-ink shadow-2xl"
    >
      <FaCheckCircle className="text-emerald-500" aria-hidden />
      Saved successfully ({saved}).
      <button type="button" onClick={() => setVisible(false)} aria-label="Dismiss" className="text-muted hover:text-ink">
        <HiX aria-hidden />
      </button>
    </div>
  );
}

/** Auto-submitting <select> for status filters. */
export function SelectNav({ options, value, param, className }: { options: { value: string; label: string }[]; value: string; param: string; className?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  return (
    <select
      value={value}
      onChange={(e) => {
        const next = new URLSearchParams(params);
        if (e.target.value) next.set(param, e.target.value);
        else next.delete(param);
        next.delete("page");
        router.push(next.size ? `${pathname}?${next}` : pathname);
      }}
      className={className}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
