import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Server-safe presentational building blocks for the dashboard. */

export const card = "rounded-2xl border border-line/10 bg-surface shadow-sm";
export const adminInput =
  "h-10 w-full rounded-lg border border-line/15 bg-canvas/60 px-3 text-sm text-ink outline-none transition-colors placeholder:text-faint hover:border-brand-500/50 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";
export const adminTextarea =
  "w-full rounded-lg border border-line/15 bg-canvas/60 px-3 py-2 text-sm text-ink outline-none transition-colors placeholder:text-faint hover:border-brand-500/50 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60";
export const adminBtn = {
  primary: cn(btnBase, "bg-gradient-to-r from-navy-900 to-brand-600 text-white shadow-lg shadow-brand-600/20 hover:opacity-90"),
  secondary: cn(btnBase, "border border-line/15 bg-surface text-ink hover:border-brand-500/60 hover:text-brand-600"),
  danger: cn(btnBase, "border border-red-500/30 bg-red-500/10 text-red-600 hover:bg-red-500/20 dark:text-red-400"),
  ghost: cn(btnBase, "px-2.5 text-muted hover:bg-surface-2 hover:text-ink"),
};

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold text-ink">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  href,
  icon,
  accent = "from-navy-900 to-brand-600",
}: {
  label: string;
  value: number | string;
  hint?: string;
  href?: string;
  icon: ReactNode;
  accent?: string;
}) {
  const inner = (
    <div className={cn(card, "flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-lg")}>
      <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-xl text-white", accent)}>
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-subtle">{label}</p>
        <p className="mt-0.5 text-2xl font-extrabold text-ink">{value}</p>
        {hint && <p className="text-xs text-muted">{hint}</p>}
      </div>
    </div>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

export function Pill({ children, tone = "slate" }: { children: ReactNode; tone?: "slate" | "green" | "amber" | "red" | "blue" | "violet" }) {
  const tones = {
    slate: "bg-slate-500/10 text-slate-600 dark:text-slate-300",
    green: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    amber: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
    red: "bg-red-500/10 text-red-600 dark:text-red-400",
    blue: "bg-brand-500/10 text-brand-700 dark:text-brand-300",
    violet: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
  };
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide", tones[tone])}>{children}</span>;
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-line/15 px-6 py-14 text-center">
      <p className="font-semibold text-ink">{title}</p>
      {text && <p className="mx-auto mt-1 max-w-md text-sm text-muted">{text}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

export function FieldLabel({ htmlFor, label, hint, required }: { htmlFor: string; label: string; hint?: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-body">
      {label} {required && <span className="text-red-500">*</span>}
      {hint && <span className="ml-1 font-normal text-subtle">— {hint}</span>}
    </label>
  );
}

export function FieldError({ error }: { error?: string }) {
  return error ? <p className="mt-1 text-xs text-red-500">{error}</p> : null;
}
