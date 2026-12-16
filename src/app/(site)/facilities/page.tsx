import type { Metadata } from "next";
import { ImageLinkCard } from "@/components/ui/cards";
import { CtaBanner } from "@/components/ui/cta-banner";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/primitives";
import { facilities, facilitiesPage } from "@/content/facilities";
import { banners } from "@/content/images";

export const metadata: Metadata = {
  title: facilitiesPage.title,
  description: facilitiesPage.subtitle,
  alternates: { canonical: "/facilities" },
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        title={facilitiesPage.title}
        subtitle={facilitiesPage.subtitle}
        image={banners.facilities}
        crumbs={[{ label: "Facilities" }]}
      />
      <Section eyebrow={facilitiesPage.eyebrow} title={facilitiesPage.heading} text={facilitiesPage.text}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f) => (
            <ImageLinkCard
              key={f.slug}
              href={`/facilities/${f.slug}`}
              image={f.image}
              title={f.title}
              text={f.summary}
              icon={f.icon}
              cta="Learn more"
            />
          ))}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
