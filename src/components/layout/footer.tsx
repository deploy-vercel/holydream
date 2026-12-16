import Link from "next/link";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaApple } from "react-icons/fa";
import {
  FaArrowUpRightFromSquare,
  FaChevronRight,
  FaClock,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaLocationDot,
  FaPhone,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { cacheLife } from "next/cache";
import { Container } from "@/components/ui/primitives";
import { footerColumns, legalLinks, type NavLink } from "@/content/navigation";
import { site } from "@/content/site";
import { cn, isExternal, telHref } from "@/lib/utils";
import { Logo } from "./logo";
import { VisitorStats } from "./visitor-stats";

const socialIcons: Record<string, IconType> = {
  facebook: FaFacebookF,
  youtube: FaYoutube,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  whatsapp: FaWhatsapp,
};

function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden>
      <path fill="#00D7FE" d="M48 36.5c-5 5.3-8 13.5-8 24v391c0 10.5 3 18.7 8 24l2 2L269 258.7v-5.4L50 34.5l-2 2Z" />
      <path fill="#FFCE00" d="m342 331.7-73-73v-5.4l73-73 1.7 1 86.5 49.1c24.7 14 24.7 37 0 51l-86.5 49.2-1.7 1.1Z" />
      <path fill="#FF3A44" d="M343.7 330.6 269 256 48 477c8.2 8.7 21.7 9.7 36.9 1.1l258.8-147.5" />
      <path fill="#00F076" d="M343.7 181.4 84.9 34c-15.2-8.7-28.7-7.6-36.9 1.1L269 256l74.7-74.6Z" />
    </svg>
  );
}

/** App Store / Google Play badges ("Coming soon" until links are set in site.ts). */
export function AppBadges({ className }: { className?: string }) {
  const badges = [
    { href: site.apps.appStore, label: "App Store", small: "Available on the", icon: <FaApple className="shrink-0 text-[28px] text-white" /> },
    { href: site.apps.googlePlay, label: "Google Play", small: "GET IT ON", icon: <GooglePlayIcon className="h-7 w-7 shrink-0" /> },
  ];
  const base =
    "inline-flex h-[52px] w-[184px] items-center gap-3 whitespace-nowrap rounded-xl border border-white/30 bg-black px-4 transition";
  return (
    <div className={cn("flex flex-wrap gap-3", className)} aria-label="Get our app">
      {badges.map((b) => {
        const inner = (
          <>
            {b.icon}
            <span className="flex flex-col leading-none">
              <span className={cn("text-[10px] text-white/85", b.small === b.small.toUpperCase() && "tracking-wide")}>
                {b.small}
              </span>
              <span className="mt-1 text-[18px] font-semibold tracking-tight text-white">{b.label}</span>
            </span>
          </>
        );
        return b.href ? (
          <a
            key={b.label}
            href={b.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${b.small} ${b.label}`}
            className={cn(base, "hover:border-gold-400 hover:shadow-lg hover:shadow-black/30")}
          >
            {inner}
          </a>
        ) : (
          <span key={b.label} className={cn(base, "cursor-default")} title="Coming soon" aria-label={`${b.label} app — coming soon`}>
            {inner}
          </span>
        );
      })}
    </div>
  );
}

function FooterLinks({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title}>
      <h3 className="font-display text-lg text-white">{title}</h3>
      <span className="mt-2 block h-0.5 w-10 rounded-full bg-gold-400" aria-hidden />
      <ul className="mt-5 space-y-1 text-sm">
        {links.map((link) => {
          const external = isExternal(link.href);
          return (
            <li key={`${link.href}-${link.label}`}>
              <Link
                href={link.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-start gap-2 py-1 text-white/70 transition-colors hover:text-gold-300"
              >
                <FaChevronRight
                  className="mt-1.5 shrink-0 text-[9px] text-gold-400 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
                <span>
                  {link.label}
                  {external && (
                    <FaArrowUpRightFromSquare className="ml-1.5 inline text-[9px] opacity-50" aria-label="(opens in a new tab)" />
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function ContactRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-xs text-gold-400 ring-1 ring-white/10">
        {icon}
      </span>
      <div className="min-w-0 flex-1 pt-1.5 leading-relaxed">{children}</div>
    </div>
  );
}

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  const { identity, contact, social } = site;
  const socials = Object.entries(social).filter(([, url]) => Boolean(url));
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/80">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,rgba(18,108,181,0.35),transparent_55%)]"
        aria-hidden
      />
      <Container className="relative grid gap-x-10 gap-y-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-16">
        <div>
          <Logo size="h-12" card />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">{identity.about}</p>
          <div className="mt-6 space-y-3 text-sm">
            <ContactRow icon={<FaLocationDot aria-hidden />}>
              <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
                {contact.address}
              </a>
            </ContactRow>
            <ContactRow icon={<FaPhone aria-hidden />}>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {[...contact.phones, ...site.branches.map((b) => b.phone)].map((p) => (
                  <a key={p} href={telHref(p)} className="whitespace-nowrap hover:text-gold-300">
                    {p}
                  </a>
                ))}
              </div>
            </ContactRow>
            <ContactRow icon={<FaClock aria-hidden />}>Calling Time: {contact.callingTime}</ContactRow>
            <ContactRow icon={<FaEnvelope aria-hidden />}>
              <a href={`mailto:${contact.email}`} className="break-all hover:text-gold-300">
                {contact.email}
              </a>
            </ContactRow>
          </div>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-2">
              {socials.map(([key, url]) => {
                const SocialIcon = socialIcons[key];
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={key}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 transition-colors hover:bg-gold-400 hover:text-navy-950"
                  >
                    {SocialIcon && <SocialIcon size={15} />}
                  </a>
                );
              })}
            </div>
          )}
        </div>
        <div>
          <FooterLinks {...footerColumns.quick} />
          <AppBadges className="mt-8 flex-col items-start" />
        </div>
        <FooterLinks {...footerColumns.admission} />
        <FooterLinks {...footerColumns.useful} />
      </Container>
      <div className="relative border-t border-white/10">
        <Container className="flex flex-col items-center gap-4 py-6 text-center text-xs text-white/60 lg:flex-row lg:justify-between lg:text-left">
          <p>
            © <CopyrightYear /> {identity.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <VisitorStats />
        </Container>
      </div>
    </footer>
  );
}
