import type { Metadata } from "next";
import { HolidayTable } from "@/components/campus";
import { PrintSheet } from "@/components/print-sheet";
import { weeklyHolidays } from "@/content/campus";
import { site } from "@/content/site";

export const metadata: Metadata = { title: `List of Holidays ${site.session} — Print` };

export default function HolidaysPrintPage() {
  return (
    <PrintSheet title={`List of Holidays — Session ${site.session}`} subtitle={`Weekly holidays: ${weeklyHolidays.label}`} backHref="/campus/holidays">
      <p className="mb-4 text-xs text-slate-500">
        Religious holidays depend on the sighting of the moon, so dates marked tentative may change — the school will
        confirm every holiday by notice.
      </p>
      <div className="overflow-hidden rounded-lg border border-slate-200">
        <HolidayTable compact />
      </div>
    </PrintSheet>
  );
}
