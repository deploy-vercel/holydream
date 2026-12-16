import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FaClock, FaDirections, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaSchool, FaWhatsapp } from "react-icons/fa";
import { ContactForm } from "@/components/forms/contact-form";
import { MapEmbed } from "@/components/ui/client";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { banners } from "@/content/images";
import { site } from "@/content/site";
import { telHref } from "@/lib/utils";

const { contact, identity } = site;

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Address, phone numbers, email and calling time of ${identity.name}. ${contact.address} · ${contact.phones.join(", ")}`,
  alternates: { canonical: "/contact" },
};

function InfoCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div
      data-reveal=""
      className="flex min-w-0 flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-6"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-navy-900 to-brand-600 text-lg text-white shadow-lg sm:h-14 sm:w-14 sm:text-xl">
        {icon}
      </span>
      <p className="mt-3 font-display text-base text-navy-900 sm:mt-4 sm:text-lg">{title}</p>
      <div className="mt-1.5 break-words text-xs leading-relaxed text-slate-600 sm:mt-2 sm:text-sm">{children}</div>
    </div>
  );
}

export default function ContactPage() {
  const phone = contact.phones[0];
  return (
    <>
      <PageHero title="Contact Us" subtitle="We'd love to hear from you." image={banners.contact} crumbs={[{ label: "Contact Us" }]} />

      <Section
        eyebrow="Get in touch"
        title="For Any Inquiries & Assistance"
        text="Call us during office calling time or send us a message."
      >
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          <InfoCard icon={<FaMapMarkerAlt aria-hidden />} title="Visit Us">
            <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-700">
              {contact.address}
            </a>
          </InfoCard>
          <InfoCard icon={<FaPhoneAlt aria-hidden />} title="Call Us">
            {contact.phones.map((p) => (
              <a key={p} href={telHref(p)} className="block font-semibold text-navy-900 hover:text-brand-700">
                {p}
              </a>
            ))}
            {site.social.whatsapp && (
              <a
                href={site.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800"
              >
                <FaWhatsapp aria-hidden /> WhatsApp
              </a>
            )}
          </InfoCard>
          <InfoCard icon={<FaEnvelope aria-hidden />} title="Email Us">
            <a href={`mailto:${contact.email}`} className="break-all hover:text-brand-700">
              {contact.email}
            </a>
          </InfoCard>
          <InfoCard icon={<FaClock aria-hidden />} title="Calling Time">
            {contact.callingTime}
          </InfoCard>
        </div>
        {site.branches.length > 0 && (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {site.branches.map((b) => (
              <div
                key={b.name}
                data-reveal=""
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-xl text-gold-700">
                  <FaSchool aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-lg text-navy-900">
                    {b.name} <span className="ml-1 font-sans text-sm font-medium text-slate-500">{b.nameBn}</span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{b.address}</p>
                  <a href={telHref(b.phone)} className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-gold-600">
                    <FaPhoneAlt className="text-xs" aria-hidden /> {b.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      <section className="bg-slate-50 py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div data-reveal="">
            <Eyebrow>Send message</Eyebrow>
            <h2 className="mt-4 font-display text-3xl text-navy-900">Drop Us a Line</h2>
            <p className="mt-2 text-slate-500">
              Have a question about admission, or want to visit the school? Send us a message and we will get back to you.
            </p>
            <div className="mt-6 rounded-2xl bg-white p-6 shadow-xl shadow-navy-900/5 ring-1 ring-slate-200 sm:p-8">
              <ContactForm />
            </div>
          </div>
          <div className="flex flex-col" data-reveal="">
            <Eyebrow>Find us</Eyebrow>
            <h2 className="mt-4 font-display text-3xl text-navy-900">Our Location</h2>
            <p className="mt-2 text-slate-500">{contact.address}</p>
            <MapEmbed
              src={contact.mapEmbed}
              title={`Map — ${identity.name}`}
              address={contact.address}
              directionsUrl={contact.mapUrl}
              className="mt-6 min-h-[360px] flex-1 rounded-2xl shadow-xl shadow-navy-900/5 ring-1 ring-slate-200"
            />
            <div className="mt-4 grid grid-cols-2 gap-3">
              {phone && (
                <a
                  href={telHref(phone)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-navy-900 py-3 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  <FaPhoneAlt aria-hidden /> Call Now
                </a>
              )}
              <a
                href={contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-brand-300 bg-white py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50"
              >
                <FaDirections aria-hidden /> Directions
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
