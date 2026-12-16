import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { FeatureCard, FeatureRowCard } from "@/components/ui/cards";
import { CtaBanner } from "@/components/ui/cta-banner";
import { PageHero } from "@/components/ui/page-hero";
import { ContentHeading, ImageBox, Section } from "@/components/ui/primitives";
import { SectionSidebar, SidebarLayout } from "@/components/ui/sidebar";
import { about } from "@/content/about";
import { approach } from "@/content/home";
import { banners } from "@/content/images";
import { sectionNav } from "@/content/navigation";

export const metadata: Metadata = {
  title: about.title,
  description: about.paragraphs[0].slice(0, 155) + "…",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title={about.title} subtitle={about.subtitle} image={banners.about} crumbs={[{ label: "About Us" }]} />

      <SidebarLayout sidebar={<SectionSidebar title="About Us" links={sectionNav("About Us")} current="/about" />}>
        <div className="[&_h2]:md:text-4xl">
          <ContentHeading eyebrow={about.eyebrow} title={about.heading} />
        </div>
        <p className="mt-2 font-display text-lg italic text-gold-700">{about.subtitle}</p>
        <ImageBox
          src={about.image}
          alt={about.heading}
          sizes="(min-width: 1024px) 860px, 100vw"
          className="mt-8 aspect-[16/9] rounded-3xl shadow-xl shadow-navy-900/10"
        />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {about.highlights.map((h) => (
            <li
              key={h.label}
              className="flex items-center gap-3 rounded-xl bg-brand-50 px-4 py-3 text-sm font-semibold text-navy-900"
            >
              <Icon name={h.icon} className="text-brand-600" />
              {h.label}
            </li>
          ))}
        </ul>
        <div className="prose-school mt-8">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-lg font-medium leading-relaxed text-navy-900" : undefined}>
              {p}
            </p>
          ))}
        </div>
        <p className="mt-6 rounded-2xl border-l-4 border-gold-400 bg-gold-50 px-5 py-4 font-display text-xl italic text-navy-900">
          {about.quote}
        </p>
      </SidebarLayout>

      <Section className="bg-slate-50" eyebrow={about.purpose.eyebrow} title={about.purpose.title} text={about.purpose.text}>
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {about.purpose.items.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title} text={item.text} />
          ))}
        </div>
      </Section>

      <Section eyebrow={about.approach.eyebrow} title={about.approach.title}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {approach.map((a) => (
            <FeatureRowCard key={a.title} icon={a.icon} title={a.title} text={a.text} />
          ))}
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
