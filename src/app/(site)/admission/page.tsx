import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { ImageLinkCard } from "@/components/ui/cards";
import { CtaBanner } from "@/components/ui/cta-banner";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section } from "@/components/ui/primitives";
import { admissionLevels, admissionPage } from "@/content/admission";
import { banners } from "@/content/images";

export const metadata: Metadata = {
  title: admissionPage.title,
  description: admissionPage.intro,
  alternates: { canonical: "/admission" },
};

export default function AdmissionPage() {
  const band = admissionPage.applyBand;
  return (
    <>
      <PageHero
        title={admissionPage.title}
        subtitle={admissionPage.intro}
        image={banners.admission}
        crumbs={[{ label: "Admission" }]}
      />

      <section className="bg-gold-400/10">
        <Container
          className="flex flex-col items-start gap-4 py-8 sm:flex-row sm:items-center sm:justify-between"
          data-reveal=""
        >
          <div>
            <h2 className="font-display text-2xl text-navy-900">{band.title}</h2>
            <p className="mt-1 text-slate-600">{band.text}</p>
          </div>
          <Link
            href={band.href}
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 font-semibold text-white transition hover:bg-brand-700"
          >
            {band.cta} <FaArrowRight className="text-gold-400" aria-hidden />
          </Link>
        </Container>
      </section>

      <Section eyebrow={admissionPage.levelsHeading.eyebrow} title={admissionPage.levelsHeading.title}>
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {admissionLevels.map((level) => (
            <ImageLinkCard
              key={level.slug}
              href={`/admission/${level.slug}`}
              image={level.image}
              title={level.title}
              text={level.summary}
              badge={level.badge}
            />
          ))}
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {admissionPage.quickLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              data-reveal=""
              className="group flex items-center justify-between rounded-2xl bg-navy-900 px-6 py-5 font-display text-lg text-white transition hover:bg-brand-700"
            >
              {l.label}
              <FaArrowRight className="text-gold-400 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          ))}
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
