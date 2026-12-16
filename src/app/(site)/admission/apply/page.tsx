import type { Metadata } from "next";
import { AdmissionForm } from "@/components/forms/admission-form";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/primitives";
import { admissionClasses } from "@/content/admission";
import { banners } from "@/content/images";

export const metadata: Metadata = {
  title: "Online Admission",
  description: "Fill in the form and the school office will contact you to complete the admission.",
  alternates: { canonical: "/admission/apply" },
};

export default function ApplyPage() {
  return (
    <>
      <PageHero
        title="Online Admission"
        subtitle="Fill in the form and the school office will contact you to complete the admission."
        image={banners.admission}
        crumbs={[{ label: "Admission", href: "/admission" }, { label: "Online Admission" }]}
      />
      <section className="bg-slate-50 py-16 md:py-20">
        <Container>
          <div
            className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-xl shadow-navy-900/5 ring-1 ring-slate-200 sm:p-8"
            data-reveal=""
          >
            <h2 className="font-display text-2xl text-navy-900">Admission application</h2>
            <p className="mb-6 mt-1 text-sm text-slate-500">All fields are required.</p>
            <AdmissionForm classes={admissionClasses} />
          </div>
        </Container>
      </section>
    </>
  );
}
