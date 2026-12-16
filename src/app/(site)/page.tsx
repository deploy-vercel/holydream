import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { GalleryGrid } from "@/components/gallery-grid";
import { HeroSlider } from "@/components/home/hero-slider";
import { Icon } from "@/components/icons";
import { NoticeCard } from "@/components/notices";
import { FeatureCard, FeatureRowCard, ImageLinkCard } from "@/components/ui/cards";
import { MapEmbed } from "@/components/ui/client";
import { CtaBanner } from "@/components/ui/cta-banner";
import { ButtonLink, Container, Eyebrow, Img, Section, SectionHeading } from "@/components/ui/primitives";
import { admissionLevels } from "@/content/admission";
import { facilities } from "@/content/facilities";
import { approach, heroButtons, heroSlides, quickLinks, sections, values, welcome } from "@/content/home";
import { site } from "@/content/site";
import { getFeaturedNotices, getGallery } from "@/lib/data";

export default async function HomePage() {
  const [notices, gallery] = await Promise.all([getFeaturedNotices(3), getGallery()]);

  return (
    <>
      <HeroSlider slides={heroSlides} buttons={heroButtons} />

      {/* Quick links overlapping the slider */}
      <Container className="relative z-20 -mt-20 sm:-mt-24">
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {quickLinks.map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className="group flex flex-col items-center rounded-2xl border-b-4 border-navy-900 bg-white p-4 text-center shadow-xl shadow-navy-900/10 transition hover:-translate-y-1 hover:border-gold-400 sm:p-6"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white sm:h-14 sm:w-14">
                <Icon name={q.icon} />
              </span>
              <span className="mt-3 font-display text-base font-bold text-navy-900 sm:text-lg">{q.title}</span>
              <span className="mt-1 hidden text-sm text-slate-500 sm:block">{q.text}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-700 sm:text-sm">
                {q.cta} <FaArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </Container>

      {/* Welcome */}
      <section className="py-16 md:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto w-full max-w-xl pb-10 pr-6 sm:pr-10 lg:mx-0" data-reveal="">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 shadow-2xl shadow-navy-900/20">
              <Img src={welcome.mainImage} alt={welcome.title} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 aspect-[4/3] w-1/2 overflow-hidden rounded-2xl border-[6px] border-white bg-slate-100 shadow-xl">
              <Img src={welcome.secondImage} alt="" fill sizes="280px" quality={60} className="object-cover" />
            </div>
            <div className="absolute -left-3 top-6 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-500 px-5 py-4 text-navy-950 shadow-xl sm:-left-6">
              <p className="font-display text-3xl font-bold leading-none">{welcome.badge.big}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider">{welcome.badge.small}</p>
            </div>
          </div>
          <div data-reveal="">
            <Eyebrow>{welcome.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight text-navy-900 md:text-4xl">{welcome.title}</h2>
            <p className="mt-2 font-display text-lg italic text-gold-700">{welcome.subtitle}</p>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate-600">
              {welcome.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "font-medium text-navy-900" : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {welcome.highlights.map((h) => (
                <li key={h.label} className="flex items-center gap-3 text-sm font-semibold text-navy-900">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-100 text-gold-700">
                    <Icon name={h.icon} />
                  </span>
                  {h.label}
                </li>
              ))}
            </ul>
            <ButtonLink href="/about" className="mt-8" arrow>
              Read More <span className="sr-only">about {welcome.title}</span>
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Latest notices */}
      <Section className="bg-slate-50" {...sections.notices}>
        {notices.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {notices.map((n) => (
              <NoticeCard key={n.id} notice={n} />
            ))}
          </div>
        ) : (
          <p className="text-center text-sm text-slate-500">No notices have been published yet.</p>
        )}
        <div className="mt-10 text-center">
          <ButtonLink href="/notices" arrow>
            View All Notices
          </ButtonLink>
        </div>
      </Section>

      {/* Programmes */}
      <Section className="bg-brand-50/60" {...sections.programmes}>
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {admissionLevels.map((level) => (
            <ImageLinkCard
              key={level.slug}
              href={`/admission/${level.slug}`}
              image={level.image}
              title={level.title}
              text={level.summary}
              badge={level.badge}
              tags={level.classes}
            />
          ))}
        </div>
      </Section>

      {/* Values */}
      <section className="relative isolate overflow-hidden bg-navy-900 py-16 md:py-20">
        <Img src={sections.values.background} alt="" fill sizes="100vw" quality={50} className="-z-20 object-cover opacity-20" />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-950/95 via-navy-900/90 to-brand-800/85"
          aria-hidden
        />
        <Container>
          <SectionHeading dark eyebrow={sections.values.eyebrow} title={sections.values.title} text={sections.values.text} />
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {values.map((v) => (
              <li
                key={v.label}
                data-reveal=""
                className="flex flex-col items-center rounded-2xl bg-white/5 px-3 py-6 text-center ring-1 ring-white/10 backdrop-blur transition hover:bg-white/10"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full text-xl text-gold-300 ring-2 ring-gold-400/60">
                  <Icon name={v.icon} />
                </span>
                <span className="mt-4 font-display text-lg text-white">{v.label}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Approach */}
      <Section {...sections.approach}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {approach.map((a) => (
            <FeatureCard key={a.title} icon={a.icon} title={a.title} text={a.text} />
          ))}
        </div>
      </Section>

      {/* Facilities */}
      <Section className="bg-slate-50" {...sections.facilities}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f) => (
            <FeatureRowCard key={f.slug} href={`/facilities/${f.slug}`} icon={f.icon} title={f.title} text={f.summary} />
          ))}
        </div>
      </Section>

      {/* Gallery preview */}
      <Section {...sections.gallery}>
        <GalleryGrid items={gallery} limit={6} />
        <div className="mt-10 text-center">
          <ButtonLink href="/gallery" arrow>
            View Full Gallery
          </ButtonLink>
        </div>
      </Section>

      <CtaBanner />

      {/* Map */}
      <section className="bg-slate-50">
        <Container className="pb-10 pt-16">
          <SectionHeading eyebrow={sections.map.eyebrow} title={sections.map.title} text={site.contact.address} />
        </Container>
        <MapEmbed
          src={site.contact.mapEmbed}
          title={`Map — ${site.identity.name}`}
          address={site.contact.address}
          directionsUrl={site.contact.mapUrl}
          className="h-[360px] md:h-[420px]"
        />
      </section>
    </>
  );
}
