import type { Metadata } from "next";
import { CalendarLegend, KeyDates, MonthGrid } from "@/components/academic-calendar";
import { PrintSheet } from "@/components/print-sheet";
import { weeklyHolidays } from "@/content/campus";
import { site } from "@/content/site";
import { getCalendar } from "@/lib/calendar";

export const metadata: Metadata = { title: `Academic Calendar ${site.session} — Print` };

export default function CalendarPrintPage() {
  const { workingDays } = getCalendar(site.session);
  return (
    <PrintSheet
      title={`Academic Calendar ${site.session}`}
      subtitle={`Working days: ${workingDays} · Weekly holidays: ${weeklyHolidays.label} · Tentative plan — final dates are confirmed by notice.`}
      backHref="/campus/academic-calendar"
    >
      <div className="text-xs">
        <CalendarLegend weekendLabel={weeklyHolidays.label} />
      </div>
      <div className="mt-3">
        <MonthGrid year={site.session} compact />
      </div>
      <div className="mt-5 break-before-page">
        <KeyDates year={site.session} compact />
      </div>
    </PrintSheet>
  );
}
