import type { Metadata } from "next";
import { PrintButton } from "@/components/ui/client";
import { PageHero } from "@/components/ui/page-hero";
import { ContentHeading } from "@/components/ui/primitives";
import { SectionSidebar, SidebarLayout } from "@/components/ui/sidebar";
import { rules } from "@/content/admission";
import { banners } from "@/content/images";
import { sectionNav } from "@/content/navigation";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Rules and Regulations",
  description: rules.intro,
  alternates: { canonical: "/admission/rules-and-regulations" },
};

export default function RulesPage() {
  return (
    <>
      <PageHero
        title="Rules and Regulations"
        subtitle={`Admission · ${site.identity.name}`}
        image={banners.admission}
        crumbs={[{ label: "Admission", href: "/admission" }, { label: "Rules and Regulations" }]}
      />
      <SidebarLayout
        sidebar={
          <SectionSidebar title="Admission" links={sectionNav("Admission")} current="/admission/rules-and-regulations" />
        }
      >
        <ContentHeading eyebrow={rules.eyebrow} title="Rules and Regulations" />
        <p className="prose-school mt-5">{rules.intro}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {rules.sections.map((section, i) => (
            <section key={section.title} data-reveal="" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-3 font-display text-xl text-navy-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-100 text-sm font-bold text-gold-700">
                  {i + 1}
                </span>
                {section.title}
              </h3>
              <ul className="prose-school mt-4 !text-sm">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="mt-8">
          <PrintButton label="Print rules" />
        </div>
      </SidebarLayout>
    </>
  );
}
