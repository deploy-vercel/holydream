import type { Metadata } from "next";
import { FaBook } from "react-icons/fa";
import { PrintButton } from "@/components/ui/client";
import { PageHero } from "@/components/ui/page-hero";
import { Eyebrow } from "@/components/ui/primitives";
import { SectionSidebar, SidebarLayout } from "@/components/ui/sidebar";
import { bookLists, type BookSource } from "@/content/campus";
import { banners } from "@/content/images";
import { sectionNav } from "@/content/navigation";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Books",
  description: `Class-wise book list for Session ${site.session} at ${site.identity.name}.`,
  alternates: { canonical: "/campus/books" },
};

const sourceClass: Record<BookSource, string> = {
  NCTB: "bg-brand-100 text-brand-700",
  School: "bg-gold-100 text-gold-700",
};

export default function BooksPage() {
  return (
    <>
      <PageHero
        title="Books"
        subtitle={`Book list · Session ${site.session}`}
        image={banners.books}
        crumbs={[{ label: "Campus", href: "/campus" }, { label: "Books" }]}
      />
      <SidebarLayout sidebar={<SectionSidebar title="Campus" links={sectionNav("Campus")} current="/campus/books" />}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Session {site.session}</Eyebrow>
            <h2 className="mt-4 font-display text-3xl text-navy-900">Book List</h2>
          </div>
          <PrintButton label="Print book list" />
        </div>
        <div className="prose-school mt-4">
          <p>
            From Class I, students follow the <strong>NCTB textbooks (English Version)</strong>, which are provided free
            of cost by the Government of Bangladesh. Books marked <strong>School</strong> are selected by{" "}
            {site.identity.shortName} and are available through the school office.
          </p>
        </div>
        <ul className="mt-4 flex flex-wrap gap-4 text-sm">
          <li className="flex items-center gap-2">
            <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-bold text-brand-700">NCTB</span>
            Government textbook
          </li>
          <li className="flex items-center gap-2">
            <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-bold text-gold-700">School</span>
            Selected by {site.identity.shortName}
          </li>
        </ul>
        <div className="mt-10 space-y-10">
          {bookLists.map((group) => (
            <section key={group.level}>
              <h3 className="flex items-center gap-3 font-display text-2xl text-navy-900">
                <span className="h-6 w-1.5 rounded-full bg-gold-400" aria-hidden />
                {group.level}
              </h3>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {group.classes.map((c) => (
                  <div key={c.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <p className="flex items-center gap-2 bg-navy-900 px-5 py-3 font-semibold text-white">
                      <FaBook className="text-gold-400" aria-hidden /> {c.name}
                    </p>
                    <ol className="divide-y divide-slate-100 text-sm">
                      {c.books.map((b, i) => (
                        <li key={b.title} className="flex items-center gap-3 px-5 py-2.5">
                          <span className="w-5 shrink-0 text-xs font-semibold text-slate-400">{i + 1}.</span>
                          <span className="flex-1 text-slate-700">{b.title}</span>
                          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold", sourceClass[b.source])}>
                            {b.source}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </SidebarLayout>
    </>
  );
}
