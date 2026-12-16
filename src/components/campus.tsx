import { FaFilePdf, FaPrint } from "react-icons/fa";
import { Img } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { entryStyles, getHolidayRows } from "@/lib/calendar";
import { cn, telHref } from "@/lib/utils";

const actionBase =
  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition active:scale-[0.98]";

/** "Print (A4)" + "Download PDF" buttons. */
export function PrintActions({ printHref, pdfHref, className }: { printHref: string; pdfHref: string; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-2 print:hidden", className)}>
      <a
        href={printHref}
        target="_blank"
        rel="noopener"
        className={cn(actionBase, "border border-brand-300 bg-white text-brand-700 hover:bg-brand-50")}
      >
        <FaPrint aria-hidden /> Print (A4)
      </a>
      <a
        href={pdfHref}
        download=""
        className={cn(actionBase, "bg-gradient-to-r from-navy-900 to-brand-700 text-white shadow-md hover:brightness-110")}
      >
        <FaFilePdf aria-hidden /> Download PDF
      </a>
    </div>
  );
}

export function TentativeBadge({ small = false }: { small?: boolean }) {
  return (
    <span className={cn("rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-800", small && "text-[10px]")}>
      Tentative
    </span>
  );
}

/** Holiday table (used by the page and the A4 print view). */
export function HolidayTable({ compact = false }: { compact?: boolean }) {
  const { rows, totalDaysOff, schoolDaysOff } = getHolidayRows();
  const cell = compact ? "px-3 py-1.5" : "px-4 py-3";
  return (
    <table className={cn("w-full text-sm", !compact && "min-w-[560px]")}>
      <thead className="bg-navy-900 text-left text-white">
        <tr>
          <th scope="col" className={cn(cell, "font-semibold")}>
            #
          </th>
          <th scope="col" className={cn(cell, "font-semibold")}>
            Occasion
          </th>
          <th scope="col" className={cn(cell, "font-semibold")}>
            Date
          </th>
          <th scope="col" className={cn(cell, "font-semibold")}>
            Day
          </th>
          <th scope="col" className={cn(cell, "text-right font-semibold")}>
            Days
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {rows.map((r, i) => (
          <tr key={`${r.title}-${r.start}`} className="even:bg-slate-50/60">
            <td className={cn(cell, "text-slate-400")}>{i + 1}</td>
            <td className={cell}>
              <p className="font-medium text-navy-900">{r.title}</p>
              <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className={cn("h-2 w-2 rounded-full", entryStyles[r.type].dot)} aria-hidden />
                {r.category}
                {r.tentative && <TentativeBadge />}
                {r.within.length > 0 && <span className="italic">Falls within: {r.within.join(", ")}</span>}
              </p>
            </td>
            <td className={cn(cell, "whitespace-nowrap text-slate-700")}>{r.date}</td>
            <td className={cn(cell, "whitespace-nowrap text-slate-500")}>{r.day}</td>
            <td className={cn(cell, "text-right font-semibold text-navy-900")}>{r.days}</td>
          </tr>
        ))}
      </tbody>
      <tfoot className="bg-brand-50">
        <tr>
          <td colSpan={4} className={cn(cell, "text-right font-semibold text-navy-900")}>
            Total days off (including weekends; overlaps counted once)
          </td>
          <td className={cn(cell, "text-right font-bold text-brand-700")}>{totalDaysOff}</td>
        </tr>
        <tr className="border-t border-brand-100">
          <td colSpan={4} className={cn(cell, "text-right font-semibold text-navy-900")}>
            School days off (excluding weekly holidays)
          </td>
          <td className={cn(cell, "text-right font-bold text-brand-700")}>{schoolDaysOff}</td>
        </tr>
      </tfoot>
    </table>
  );
}

/** Letterhead used on A4 print views. */
export function PrintLetterhead({ title, subtitle }: { title: string; subtitle?: string }) {
  const { identity, contact, branding } = site;
  return (
    <header className="flex items-center justify-between gap-6 border-b-4 border-gold-400 pb-4">
      <div className="flex items-center gap-4">
        <Img src={branding.logo} alt={identity.name} width={180} height={56} className="h-14 w-auto" />
      </div>
      <div className="text-right text-xs text-slate-600">
        <p className="font-display text-base font-bold text-navy-900">{identity.name}</p>
        <p>{contact.address}</p>
        <p>
          <a href={telHref(contact.phones[0])}>{contact.phones.join(", ")}</a> · {contact.email}
        </p>
      </div>
      <span className="sr-only">
        {title} {subtitle}
      </span>
    </header>
  );
}
