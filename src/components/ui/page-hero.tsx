import Link from "next/link";
import { Fragment } from "react";
import { FaChevronRight, FaHome } from "react-icons/fa";
import { Container, Img } from "./primitives";

export type Crumb = { label: string; href?: string };

/** Inner-page banner with title, subtitle and breadcrumb. */
export function PageHero({
  title,
  subtitle,
  image,
  crumbs = [],
}: {
  title: string;
  subtitle?: string;
  image?: string;
  /** Breadcrumb trail after "Home". The last item is the current page. */
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900">
      {image && (
        <Img
          src={image}
          alt=""
          fill
          sizes="100vw"
          quality={60}
          preload
          fetchPriority="high"
          className="-z-20 object-cover object-center opacity-40"
        />
      )}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-brand-800/60"
        aria-hidden
      />
      <Container className="py-12 md:py-16 lg:py-20">
        <h1 className="max-w-3xl text-balance font-display text-3xl text-white md:text-4xl lg:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-sm text-white/75 md:text-base">{subtitle}</p>}
        <nav aria-label="Breadcrumb" className="mt-5">
          <ol className="flex flex-wrap items-center gap-2 text-sm">
            <li>
              <Link href="/" className="inline-flex items-center gap-1.5 text-gold-300 hover:text-gold-200">
                <FaHome aria-hidden /> Home
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <Fragment key={`${c.label}-${i}`}>
                <FaChevronRight className="text-[9px] text-white/50" aria-hidden />
                <li>
                  {c.href && i < crumbs.length - 1 ? (
                    <Link href={c.href} className="inline-flex items-center gap-1.5 text-gold-300 hover:text-gold-200">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-white" aria-current="page">
                      {c.label}
                    </span>
                  )}
                </li>
              </Fragment>
            ))}
          </ol>
        </nav>
      </Container>
      <span
        className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500"
        aria-hidden
      />
    </section>
  );
}
