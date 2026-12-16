import Link from "next/link";
import type { ReactNode } from "react";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import { Icon, type IconName } from "@/components/icons";
import { cn } from "@/lib/utils";
import { Img } from "./primitives";

const cardBase =
  "group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5";

/** Centered card with a gradient icon tile (approach, mission, campus). */
export function FeatureCard({
  icon,
  title,
  text,
  href,
  cta,
}: {
  icon: IconName;
  title: string;
  text: string;
  href?: string;
  cta?: string;
}) {
  const inner = (
    <>
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-900 to-brand-600 text-xl text-white shadow-lg shadow-brand-900/20 transition-transform duration-300 group-hover:scale-110">
        <Icon name={icon} />
      </span>
      <h3 className="mt-5 font-display text-lg text-navy-900 group-hover:text-brand-700">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">{text}</p>
      {cta && (
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700">
          {cta} <FaArrowRight aria-hidden />
        </span>
      )}
    </>
  );
  return href ? (
    <Link href={href} className={cn(cardBase, "block text-center")} data-reveal="">
      {inner}
    </Link>
  ) : (
    <div className={cn(cardBase, "text-center")} data-reveal="">
      {inner}
    </div>
  );
}

/** Row card with a gold icon tile (facilities preview, approach, administration). */
export function FeatureRowCard({
  icon,
  title,
  text,
  href,
  footer,
}: {
  icon: IconName;
  title: string;
  text: string;
  href?: string;
  footer?: ReactNode;
}) {
  const inner = (
    <>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-xl text-gold-700 transition group-hover:bg-gold-400 group-hover:text-navy-950">
        <Icon name={icon} />
      </span>
      <div>
        <h3 className="font-display text-lg text-navy-900 group-hover:text-brand-700">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-500">{text}</p>
        {footer}
      </div>
    </>
  );
  return href ? (
    <Link href={href} className={cn(cardBase, "flex gap-4")} data-reveal="">
      {inner}
    </Link>
  ) : (
    <div className={cn(cardBase, "flex gap-4")} data-reveal="">
      {inner}
    </div>
  );
}

/** Photo card linking to a programme / facility. */
export function ImageLinkCard({
  href,
  image,
  title,
  text,
  badge,
  icon,
  tags,
  cta = "Details",
}: {
  href: string;
  image: string;
  title: string;
  text: string;
  badge?: string;
  icon?: IconName;
  tags?: readonly string[];
  cta?: string;
}) {
  return (
    <Link
      href={href}
      data-reveal=""
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-navy-900 to-brand-700">
        <Img
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" aria-hidden />
        {badge && (
          <span className="absolute bottom-3 left-3 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">
            {badge}
          </span>
        )}
      </div>
      <div className="relative flex flex-1 flex-col px-6 pb-6">
        {icon ? (
          <span className="-mt-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-900 to-brand-600 text-2xl text-white shadow-lg ring-4 ring-white">
            <Icon name={icon} />
          </span>
        ) : (
          <span className="h-6" aria-hidden />
        )}
        <h3 className="mt-4 font-display text-2xl text-navy-900 group-hover:text-brand-700">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">{text}</p>
        {tags && tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <li key={t} className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">
                {t}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700">
          {cta} <FaArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

/** Grid of checkmarked items. */
export function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-3 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li
          key={item}
          data-reveal=""
          className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm"
        >
          <FaCheckCircle className="mt-0.5 shrink-0 text-brand-600" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Numbered vertical timeline. */
export function Steps({ steps }: { steps: readonly { title: string; text: string }[] }) {
  return (
    <ol className="relative mt-6 space-y-4 border-l-2 border-dashed border-brand-200 pl-8">
      {steps.map((step, i) => (
        <li key={step.title} data-reveal="" className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="absolute -left-[3.05rem] top-5 flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white ring-4 ring-white">
            {i + 1}
          </span>
          <p className="font-semibold text-navy-900">{step.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-500">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Gold left-border callout. */
export function Callout({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-2xl border-l-4 border-gold-400 bg-gold-50 p-6", className)}>
      {title && <p className="font-display text-lg text-navy-900">{title}</p>}
      <div className={cn("text-sm leading-relaxed text-slate-600", title && "mt-2")}>{children}</div>
    </div>
  );
}
