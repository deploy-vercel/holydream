import { ctaBand } from "@/content/home";
import { ctaBackground } from "@/content/images";
import { site } from "@/content/site";
import { telHref } from "@/lib/utils";
import { ButtonLink, Container, Img } from "./primitives";

/** "Ready to join the family?" call-to-action band. */
export function CtaBanner() {
  const phone = site.contact.phones[0];
  return (
    <section className="relative isolate overflow-hidden bg-navy-900">
      <Img src={ctaBackground} alt="" fill sizes="100vw" quality={50} className="-z-20 object-cover opacity-25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-900/95 to-brand-800/80" aria-hidden />
      <Container
        className="flex flex-col items-start gap-6 py-12 md:flex-row md:items-center md:justify-between md:py-14"
        data-reveal=""
      >
        <div>
          <span className="inline-flex rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-navy-950">
            {ctaBand.badge}
          </span>
          <h2 className="mt-4 font-display text-3xl text-white md:text-4xl">{ctaBand.title}</h2>
          <p className="mt-2 max-w-xl text-white/75">{ctaBand.text}</p>
          {phone && (
            <p className="mt-2 text-sm text-white/60">
              <a href={telHref(phone)} className="font-semibold text-gold-300 hover:text-gold-200">
                {phone}
              </a>{" "}
              · {site.contact.callingTime}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={ctaBand.primary.href} variant="gold" arrow>
            {ctaBand.primary.label}
          </ButtonLink>
          <ButtonLink href={ctaBand.secondary.href} variant="glass">
            {ctaBand.secondary.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
