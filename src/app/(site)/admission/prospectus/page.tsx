import type { Metadata } from "next";
import { FaCheckCircle } from "react-icons/fa";
import { PrintButton } from "@/components/ui/client";
import { PageHero } from "@/components/ui/page-hero";
import { Eyebrow, ImageBox } from "@/components/ui/primitives";
import { SectionSidebar, SidebarLayout } from "@/components/ui/sidebar";
import { prospectus } from "@/content/admission";
import { banners } from "@/content/images";
import { sectionNav } from "@/content/navigation";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Prospectus",
  description: prospectus.intro,
  alternates: { canonical: "/admission/prospectus" },
};

export default function ProspectusPage() {
  return (
    <>
      <PageHero
        title="Prospectus"
        subtitle={`Admission · ${site.identity.name}`}
        image={banners.admission}
        crumbs={[{ label: "Admission", href: "/admission" }, { label: "Prospectus" }]}
      />
      <SidebarLayout
        sidebar={<SectionSidebar title="Admission" links={sectionNav("Admission")} current="/admission/prospectus" />}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>{prospectus.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-3xl text-navy-900">Prospectus</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <PrintButton label="Print prospectus" />
          </div>
        </div>
        <p className="prose-school mt-5">{prospectus.intro}</p>
        <ImageBox
          src={prospectus.image}
          sizes="(min-width: 1024px) 860px, 100vw"
          className="mt-8 aspect-[21/9] rounded-3xl bg-navy-900"
        >
          <div className="absolute inset-0 flex items-center bg-gradient-to-r from-navy-950/90 to-transparent p-8">
            <div>
              <p className="font-display text-2xl text-white md:text-3xl">{site.identity.name}</p>
              <p className="mt-1 font-display italic text-gold-300">{site.identity.tagline}</p>
            </div>
          </div>
        </ImageBox>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {prospectus.sections.map((s) => (
            <section key={s.title} data-reveal="" className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <FaCheckCircle className="mt-1 shrink-0 text-lg text-brand-600" aria-hidden />
              <div>
                <h3 className="font-display text-lg text-navy-900">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">{s.text}</p>
              </div>
            </section>
          ))}
        </div>
      </SidebarLayout>
    </>
  );
}
