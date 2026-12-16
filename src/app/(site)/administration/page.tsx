import type { Metadata } from "next";
import { FeatureRowCard } from "@/components/ui/cards";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/primitives";
import { banners } from "@/content/images";
import { administrationPage, staffGroups } from "@/content/staff";

export const metadata: Metadata = {
  title: administrationPage.title,
  description: administrationPage.subtitle,
  alternates: { canonical: "/administration" },
};

export default function AdministrationPage() {
  return (
    <>
      <PageHero
        title={administrationPage.title}
        subtitle={administrationPage.subtitle}
        image={banners.administration}
        crumbs={[{ label: "Administration" }]}
      />
      <Section eyebrow={administrationPage.eyebrow} title={administrationPage.heading}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {staffGroups.map((g) => (
            <FeatureRowCard
              key={g.slug}
              href={`/administration/${g.slug}`}
              icon="users"
              title={g.title}
              text={g.description}
              footer={<p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-600">{g.badge}</p>}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
