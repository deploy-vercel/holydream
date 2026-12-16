import type { Metadata } from "next";
import { CheckList, Steps } from "@/components/ui/cards";
import { PageHero } from "@/components/ui/page-hero";
import { ContentHeading } from "@/components/ui/primitives";
import { SectionSidebar, SidebarLayout } from "@/components/ui/sidebar";
import { admissionInfo, admissionLevels, admissionPage } from "@/content/admission";
import { banners } from "@/content/images";
import { sectionNav } from "@/content/navigation";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Admission Information",
  description: admissionPage.intro,
  alternates: { canonical: "/admission/information" },
};

export default function AdmissionInformationPage() {
  const rows = admissionLevels.flatMap((level) => level.ages.map((a) => ({ ...a, level: level.badge })));
  return (
    <>
      <PageHero
        title="Admission Information"
        subtitle={`Admission · ${site.identity.name}`}
        image={banners.admission}
        crumbs={[{ label: "Admission", href: "/admission" }, { label: "Admission Information" }]}
      />
      <SidebarLayout
        sidebar={<SectionSidebar title="Admission" links={sectionNav("Admission")} current="/admission/information" />}
      >
        <ContentHeading eyebrow={admissionInfo.eyebrow} title="Admission Information" />
        <p className="prose-school mt-5">{admissionPage.intro}</p>

        <h3 className="mt-10 font-display text-2xl text-navy-900">Admission steps</h3>
        <Steps steps={admissionInfo.steps} />

        <h3 className="mt-12 font-display text-2xl text-navy-900">Documents required</h3>
        <CheckList items={admissionInfo.documents} className="mt-5" />

        <h3 className="mt-12 font-display text-2xl text-navy-900">Age guideline</h3>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[420px] text-sm">
            <thead className="bg-navy-900 text-left text-white">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Class
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Level
                </th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">
                  Minimum age
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.className} className="even:bg-slate-50/60">
                  <td className="px-5 py-2.5 font-medium text-navy-900">{r.className}</td>
                  <td className="px-5 py-2.5 text-slate-500">{r.level}</td>
                  <td className="px-5 py-2.5 text-right text-slate-600">{r.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 rounded-2xl bg-brand-50 p-6">
          <p className="font-display text-lg text-navy-900">Please note</p>
          <ul className="prose-school mt-3">
            {admissionInfo.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </SidebarLayout>
    </>
  );
}
