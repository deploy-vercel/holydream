import type { Metadata } from "next";
import { FaInfoCircle } from "react-icons/fa";
import { CalendarLegend, KeyDates, MonthGrid } from "@/components/academic-calendar";
import { PrintActions } from "@/components/campus";
import { PageHero } from "@/components/ui/page-hero";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { campusDocuments, weeklyHolidays } from "@/content/campus";
import { banners } from "@/content/images";
import { site } from "@/content/site";
import { getCalendar } from "@/lib/calendar";

const year = site.session;

export const metadata: Metadata = {
  title: "Academic Calendar",
  description: `Examinations, events, parent–teacher meetings, holidays and vacations for Session ${year}.`,
  alternates: { canonical: "/campus/academic-calendar" },
};

export default function AcademicCalendarPage() {
  const { workingDays } = getCalendar(year);
  return (
    <>
      <PageHero
        title="Academic Calendar"
        subtitle={`Session ${year}`}
        image={banners.academicCalendar}
        crumbs={[{ label: "Campus", href: "/campus" }, { label: "Academic Calendar" }]}
      />
      <section className="py-14 md:py-16">
        <Container>
          <SectionHeading
            eyebrow={`Session ${year}`}
            title={`Academic Calendar ${year}`}
            text="Examinations, events, parent–teacher meetings, holidays and vacations at a glance."
          />
          <p className="mx-auto mt-6 flex max-w-3xl items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
            <FaInfoCircle className="mt-0.5 shrink-0" aria-hidden />
            This is a tentative plan. Final dates for examinations, events and religious holidays are confirmed by notice —
            please check the Notice Board.
          </p>
          <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <CalendarLegend weekendLabel={weeklyHolidays.label} />
            <PrintActions
              printHref="/campus/academic-calendar/print"
              pdfHref={campusDocuments.calendarPdf}
              className="shrink-0"
            />
          </div>
          <div className="mt-6">
            <MonthGrid year={year} />
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
            <div className="space-y-4 lg:sticky lg:top-20 lg:self-start">
              <div className="rounded-2xl bg-navy-900 p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-300">Working days</p>
                <p className="mt-2 font-display text-5xl">{workingDays}</p>
                <p className="mt-2 text-sm text-white/70">School resumes in January with the new session &amp; book festival.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                <p className="font-semibold text-navy-900">Weekly holidays</p>
                <p className="mt-1">{weeklyHolidays.label}</p>
              </div>
            </div>
            <KeyDates year={year} />
          </div>
        </Container>
      </section>
    </>
  );
}
