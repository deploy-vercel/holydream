import { calendarEvents, holidays, weeklyHolidays, type CalendarEvent, type Holiday } from "@/content/campus";

/* All dates are handled in UTC so results never depend on the server time zone. */

const DAY = 864e5;
const parse = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};
const fmtDay = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const fmtWeekday = new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: "UTC" });
const fmtMonth = new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" });

export type EntryType = "holiday" | "vacation" | "exam" | "event" | "meeting";

export const entryStyles: Record<EntryType, { dot: string; swatch: string; label: string }> = {
  holiday: { dot: "bg-rose-500", swatch: "bg-rose-100 text-rose-800", label: "Holiday" },
  vacation: { dot: "bg-violet-500", swatch: "bg-violet-100 text-violet-800", label: "Vacation" },
  exam: { dot: "bg-sky-500", swatch: "bg-sky-100 text-sky-800", label: "Examination" },
  event: { dot: "bg-amber-500", swatch: "bg-amber-100 text-amber-800", label: "Activities & Events" },
  meeting: { dot: "bg-emerald-500", swatch: "bg-emerald-100 text-emerald-800", label: "Parent–Teacher Meeting / Result" },
};

/** Precedence when several entries fall on the same day. */
const rank: Record<EntryType, number> = { holiday: 5, vacation: 4, exam: 3, meeting: 2, event: 1 };

export type Entry = {
  title: string;
  type: EntryType;
  start: number;
  end: number;
  tentative: boolean;
  category?: Holiday["category"];
};

const isWeekend = (t: number) => weeklyHolidays.days.includes(new Date(t).getUTCDay());

export function dateLabel(e: { start: number; end: number }) {
  return e.start === e.end ? fmtDay.format(e.start) : `${fmtDay.format(e.start)} – ${fmtDay.format(e.end)}`;
}

export function dayLabel(e: { start: number; end: number }) {
  return e.start === e.end ? fmtWeekday.format(e.start) : `${fmtWeekday.format(e.start)} – ${fmtWeekday.format(e.end)}`;
}

export const dayCount = (e: { start: number; end: number }) => Math.round((e.end - e.start) / DAY) + 1;

function fromHoliday(h: Holiday): Entry {
  return {
    title: h.title,
    type: h.kind,
    start: parse(h.start),
    end: parse(h.end ?? h.start),
    tentative: h.tentative,
    category: h.category,
  };
}

function fromEvent(e: CalendarEvent): Entry {
  return { title: e.title, type: e.type, start: parse(e.start), end: parse(e.end ?? e.start), tentative: e.tentative };
}

/* ------------------------------- Holidays list ------------------------------ */

export function getHolidayRows() {
  const entries = holidays.map(fromHoliday).sort((a, b) => a.start - b.start);
  const rows = entries.map((e) => ({
    ...e,
    date: dateLabel(e),
    day: dayLabel(e),
    days: dayCount(e),
    within: entries.filter((o) => o !== e && o.start <= e.end && e.start <= o.end).map((o) => o.title),
  }));

  const off = new Set<number>();
  for (const e of entries) for (let t = e.start; t <= e.end; t += DAY) off.add(t);
  const schoolDaysOff = [...off].filter((t) => !isWeekend(t)).length;

  return { rows, totalDaysOff: off.size, schoolDaysOff };
}

/* ----------------------------- Academic calendar ---------------------------- */

export function getCalendarEntries() {
  const events = calendarEvents.map(fromEvent);
  const hols = holidays.map(fromHoliday);
  // Same start date → events before holidays (matches the reference ordering).
  return [...events, ...hols].sort((a, b) => a.start - b.start || rank[a.type] - rank[b.type]);
}

export type CalendarCell = { day: number; type?: EntryType | "w"; title?: string } | null;

export function getCalendar(year: number) {
  const entries = getCalendarEntries();

  const months = Array.from({ length: 12 }, (_, m) => {
    const first = Date.UTC(year, m, 1);
    const daysInMonth = new Date(Date.UTC(year, m + 1, 0)).getUTCDate();
    const cells: CalendarCell[] = Array.from({ length: new Date(first).getUTCDay() }, () => null);
    for (let d = 1; d <= daysInMonth; d++) {
      const t = Date.UTC(year, m, d);
      const hits = entries.filter((e) => e.start <= t && t <= e.end);
      if (hits.length) {
        const top = hits.reduce((a, b) => (rank[b.type] > rank[a.type] ? b : a));
        cells.push({ day: d, type: top.type, title: hits.map((h) => h.title).join(" · ") });
      } else {
        cells.push({ day: d, type: isWeekend(t) ? "w" : undefined });
      }
    }
    const list = entries
      .filter((e) => new Date(e.start).getUTCMonth() === m && new Date(e.start).getUTCFullYear() === year)
      .map((e) => ({ ...e, date: dateLabel(e), day: dayLabel(e) }));
    return { index: m, name: fmtMonth.format(first), cells, entries: list };
  });

  // Working days: weekdays that are not holidays or vacations.
  const off = new Set<number>();
  for (const e of entries) {
    if (e.type !== "holiday" && e.type !== "vacation") continue;
    for (let t = e.start; t <= e.end; t += DAY) off.add(t);
  }
  let workingDays = 0;
  for (let t = Date.UTC(year, 0, 1); t < Date.UTC(year + 1, 0, 1); t += DAY) {
    if (!isWeekend(t) && !off.has(t)) workingDays++;
  }

  return { months, workingDays };
}
