import { TentativeBadge } from "@/components/campus";
import { entryStyles, getCalendar, type EntryType } from "@/lib/calendar";
import { cn } from "@/lib/utils";

const WEEK = ["S", "M", "T", "W", "T", "F", "S"];

/** Colour legend for the calendar. */
export function CalendarLegend({ weekendLabel }: { weekendLabel: string }) {
  const types: EntryType[] = ["holiday", "vacation", "exam", "event", "meeting"];
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
      {types.map((t) => (
        <li key={t} className="flex items-center gap-2">
          <span className={cn("h-4 w-4 rounded", entryStyles[t].swatch)} aria-hidden />
          {entryStyles[t].label}
        </li>
      ))}
      <li className="flex items-center gap-2">
        <span className="h-4 w-4 rounded bg-emerald-50 ring-1 ring-emerald-200" aria-hidden />
        Weekend ({weekendLabel})
      </li>
    </ul>
  );
}

/** Twelve mini month grids. */
export function MonthGrid({ year, compact = false }: { year: number; compact?: boolean }) {
  const { months } = getCalendar(year);
  const yy = String(year).slice(-2);
  return (
    <div className={cn("grid", compact ? "cal-compact grid-cols-4 gap-2" : "gap-4 sm:grid-cols-2 xl:grid-cols-3")}>
      {months.map((m) => (
        <div
          key={m.name}
          className={cn("rounded-2xl border border-slate-200 bg-white shadow-sm", compact ? "rounded-md p-1.5 shadow-none" : "p-4")}
        >
          <p className={cn("font-display text-navy-900", compact ? "mb-1 text-xs" : "mb-3 text-lg")}>
            {m.name} <span className="text-gold-700">’{yy}</span>
          </p>
          <div className={cn("grid grid-cols-7 text-center", compact ? "gap-0.5 text-[8px]" : "gap-1 text-xs")}>
            {WEEK.map((d, i) => (
              <span key={i} className={cn("font-semibold", compact ? "py-0" : "py-1", i >= 5 ? "text-emerald-700" : "text-slate-400")}>
                {d}
              </span>
            ))}
            {m.cells.map((c, i) =>
              c ? (
                <span key={i} className="cal-day" data-t={c.type} title={c.title}>
                  {c.day}
                </span>
              ) : (
                <span key={i} />
              ),
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Month-by-month list of key dates. */
export function KeyDates({ year, compact = false }: { year: number; compact?: boolean }) {
  const { months } = getCalendar(year);
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div
        className={cn(
          "grid bg-navy-900 px-5 text-sm font-semibold text-white",
          compact ? "grid-cols-[110px_1fr] py-2" : "grid-cols-[130px_1fr] py-3 sm:grid-cols-[160px_1fr]",
        )}
      >
        <span>Key dates</span>
        <span>Details / activities</span>
      </div>
      {months
        .filter((m) => m.entries.length > 0)
        .map((m) => (
          <div key={m.name}>
            <p className={cn("bg-brand-50 px-5 text-center text-sm font-bold text-brand-800", compact ? "py-1" : "py-2")}>
              {m.name} {year}
            </p>
            <ul className="divide-y divide-slate-100">
              {m.entries.map((e) => (
                <li
                  key={`${e.title}-${e.start}`}
                  className={cn(
                    "grid items-start gap-2 px-5 text-sm",
                    compact ? "grid-cols-[110px_1fr] py-1 text-xs" : "grid-cols-[130px_1fr] py-2.5 sm:grid-cols-[160px_1fr]",
                  )}
                >
                  <span className="font-medium text-navy-900">
                    {e.date}
                    <span className="block text-xs font-normal text-slate-400">{e.day}</span>
                  </span>
                  <span className="flex flex-wrap items-center gap-2 text-slate-600">
                    <span className={cn("h-2 w-2 shrink-0 rounded-full", entryStyles[e.type].dot)} aria-hidden />
                    {e.title}
                    {e.tentative && <TentativeBadge small />}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
    </div>
  );
}
