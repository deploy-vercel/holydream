import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { FaBullhorn, FaClock, FaEnvelope, FaGraduationCap, FaMapMarkerAlt, FaPhoneAlt, FaUserLock } from "react-icons/fa";
import { Container } from "@/components/ui/primitives";
import { mainNav } from "@/content/navigation";
import { site } from "@/content/site";
import { telHref } from "@/lib/utils";
import { Logo } from "./logo";
import { MainNav, MainNavView, MobileMenu, MobileMenuButtonFallback } from "./nav";

function TopBar() {
  const { contact, header } = site;
  const phone = contact.phones[0];
  return (
    <div className="hidden bg-navy-950 text-[13px] text-white/80 md:block">
      <Container className="flex h-9 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-5">
          {phone && (
            <a href={telHref(phone)} className="flex items-center gap-2 hover:text-gold-300">
              <FaPhoneAlt className="text-[11px] text-gold-400" aria-hidden /> {contact.phones.join(", ")}
            </a>
          )}
          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="flex min-w-0 items-center gap-2 truncate hover:text-gold-300"
            >
              <FaEnvelope className="text-[11px] text-gold-400" aria-hidden /> {contact.email}
            </a>
          )}
          {contact.callingTime && (
            <span className="hidden items-center gap-2 lg:flex">
              <FaClock className="text-[11px] text-gold-400" aria-hidden /> Calling Time: {contact.callingTime}
            </span>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link href="/notices" className="flex items-center gap-1.5 rounded px-2 py-1 hover:text-gold-300">
            <FaBullhorn className="text-[11px] text-gold-400" aria-hidden /> Notice Board
          </Link>
          {header.showStaffLogin && (
            <Link
              href="/login"
              className="flex items-center gap-1.5 rounded-full bg-gold-400 px-3 py-1 text-xs font-semibold text-navy-950 transition-colors hover:bg-gold-300"
            >
              <FaUserLock aria-hidden /> Staff Login
            </Link>
          )}
        </div>
      </Container>
    </div>
  );
}

function ContactChip({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100">
        {icon}
      </span>
      <div className="leading-tight">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{label}</p>
        <div className="mt-0.5 text-sm font-semibold text-navy-900">{children}</div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const { contact, header } = site;
  const phone = contact.phones[0];
  return (
    <>
      <TopBar />
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur xl:static xl:border-0 xl:bg-white">
        <Container className="flex h-16 items-center justify-between gap-4 sm:h-20 xl:h-24">
          <Logo size="lg" preload />
          <div className="hidden items-center gap-7 lg:flex">
            {phone && (
              <ContactChip icon={<FaPhoneAlt aria-hidden />} label="Call us">
                <a href={telHref(phone)} className="hover:text-brand-600">
                  {phone}
                </a>
              </ContactChip>
            )}
            {contact.addressShort && (
              <ContactChip icon={<FaMapMarkerAlt aria-hidden />} label="Visit us">
                {contact.addressShort}
              </ContactChip>
            )}
            {header.ctaLabel && (
              <Link
                href={header.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-md shadow-gold-500/30 transition hover:brightness-105"
              >
                <FaGraduationCap aria-hidden /> {header.ctaLabel}
              </Link>
            )}
          </div>
          <Suspense fallback={<MobileMenuButtonFallback />}>
            <MobileMenu
              items={mainNav}
              logo={<Logo size="sm" />}
              phones={contact.phones}
              callingTime={contact.callingTime}
              showStaffLogin={header.showStaffLogin}
            />
          </Suspense>
        </Container>
      </div>
      <Suspense fallback={<MainNavView items={mainNav} pathname="" />}>
        <MainNav items={mainNav} />
      </Suspense>
    </>
  );
}
