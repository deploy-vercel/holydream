import type { Metadata } from "next";
import { HolidayTable, PrintActions } from "@/components/campus";
import { PageHero } from "@/components/ui/page-hero";
import { Eyebrow } from "@/components/ui/primitives";
import { SectionSidebar, SidebarLayout } from "@/components/ui/sidebar";
import { campusDocuments, weeklyHolidays } from "@/content/campus";
import { banners } from "@/content/images";
import { sectionNav } from "@/content/navigation";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "List of Holidays",
  description: `National, religious and school holidays for Session ${site.session} at ${site.identity.name}.`,
  alternates: { canonical: "/campus/holidays" },
};

export default function HolidaysPage() {
  return (
    <>
      <PageHero
        title="List of Holidays"
        subtitle={`Session ${site.session}`}
        image={banners.holidays}
        crumbs={[{ label: "Campus", href: "/campus" }, { label: "List of Holidays" }]}
      />
      <SidebarLayout sidebar={<SectionSidebar title="Campus" links={sectionNav("Campus")} current="/campus/holidays" />}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Session {site.session}</Eyebrow>
            <h2 className="mt-4 font-display text-3xl text-navy-900">Holidays &amp; Vacations</h2>
          </div>
          <PrintActions printHref="/campus/holidays/print" pdfHref={campusDocuments.holidaysPdf} />
        </div>
        <p className="prose-school mt-4">
          Weekly holidays: <strong>{weeklyHolidays.label}</strong>. Religious holidays depend on the sighting of the moon, so
          dates marked tentative may change — the school will confirm every holiday by notice.
        </p>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <HolidayTable />
        </div>
      </SidebarLayout>
    </>
  );
}
