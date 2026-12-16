import type { NoticeCategory } from "@/db/schema";

export const noticeCategoryMeta: Record<NoticeCategory, { label: string; className: string }> = {
  general: { label: "General", className: "bg-slate-100 text-slate-700" },
  admission: { label: "Admission", className: "bg-sky-100 text-sky-700" },
  exam: { label: "Exam", className: "bg-indigo-100 text-indigo-700" },
  holiday: { label: "Holiday", className: "bg-rose-100 text-rose-700" },
  event: { label: "Event", className: "bg-amber-100 text-amber-800" },
  result: { label: "Result", className: "bg-emerald-100 text-emerald-700" },
  important: { label: "Important", className: "bg-red-600 text-white" },
};

export const noticeCategoryOptions = Object.entries(noticeCategoryMeta).map(([value, { label }]) => ({
  value: value as NoticeCategory,
  label,
}));

export const categoryMeta = (c: string) => noticeCategoryMeta[c as NoticeCategory] ?? noticeCategoryMeta.general;
