import type { Metadata } from "next";
import { FeatureCard } from "@/components/ui/cards";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/primitives";
import { campusPage } from "@/content/campus";
import { banners } from "@/content/images";

export const metadata: Metadata = {
  title: campusPage.title,
  description: campusPage.subtitle,
  alternates: { canonical: "/campus" },
};

export default function CampusPage() {
  return (
    <>
      <PageHero title={campusPage.title} subtitle={campusPage.subtitle} image={banners.campus} crumbs={[{ label: "Campus" }]} />
      <Section eyebrow={campusPage.eyebrow} title={campusPage.heading}>
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {campusPage.cards.map((c) => (
            <FeatureCard key={c.href} icon={c.icon} title={c.title} text={c.text} href={c.href} cta="Open" />
          ))}
        </div>
      </Section>
    </>
  );
}
