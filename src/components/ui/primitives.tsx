import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import type { ComponentProps, ElementType, ReactNode } from "react";
import { FaArrowRight } from "react-icons/fa";
import { shimmerPlaceholder } from "@/content/images";
import { cn, isExternal } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*                                  Container                                 */
/* -------------------------------------------------------------------------- */

export function Container<T extends ElementType = "div">({
  as,
  className,
  children,
  ...rest
}: { as?: T; className?: string; children?: ReactNode } & Omit<ComponentProps<T>, "as" | "className" | "children">) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag className={cn("container max-w-7xl 2xl:max-w-screen-2xl", className)} {...rest}>
      {children}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Image                                   */
/* -------------------------------------------------------------------------- */

/** next/image with the reference site's shimmer placeholder. */
export function Img(props: ImageProps) {
  const { placeholder, ...rest } = props;
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image placeholder={placeholder ?? shimmerPlaceholder} {...rest} />;
}

/** Relative image box (`fill` image inside). */
export function ImageBox({
  src,
  alt = "",
  className,
  imgClassName = "object-cover",
  sizes = "100vw",
  quality,
  preload,
  children,
}: {
  src: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  quality?: number;
  preload?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-slate-100", className)}>
      <Img src={src} alt={alt} fill sizes={sizes} quality={quality} preload={preload} className={imgClassName} />
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Eyebrow / badges                             */
/* -------------------------------------------------------------------------- */

export function Eyebrow({ children, dark = false, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]",
        dark ? "bg-white/10 text-gold-300 ring-1 ring-white/15" : "bg-gold-100 text-gold-700",
        className,
      )}
    >
      <span className={cn("h-px w-3", dark ? "bg-gold-300" : "bg-gold-600")} aria-hidden />
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Section heading                              */
/* -------------------------------------------------------------------------- */

export function SectionHeading({
  eyebrow,
  title,
  text,
  dark = false,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "mt-4 text-balance font-display text-3xl leading-tight md:text-4xl",
          dark ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {text && <p className={cn("mt-3 leading-relaxed", dark ? "text-white/75" : "text-slate-500")}>{text}</p>}
    </div>
  );
}

/** Page section with optional background and centred heading. */
export function Section({
  eyebrow,
  title,
  text,
  className,
  children,
}: {
  eyebrow?: ReactNode;
  title?: ReactNode;
  text?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn("py-16 md:py-20", className)}>
      <Container>
        {title && <SectionHeading eyebrow={eyebrow} title={title} text={text} />}
        <div className={title ? "mt-10" : undefined}>{children}</div>
      </Container>
    </section>
  );
}

/** Left-aligned heading used inside content columns. */
export function ContentHeading({ eyebrow, title, className }: { eyebrow?: ReactNode; title: ReactNode; className?: string }) {
  return (
    <div className={className}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-700">
          <span className="h-px w-3 bg-gold-600" aria-hidden />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 font-display text-3xl text-navy-900">{title}</h2>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Buttons                                  */
/* -------------------------------------------------------------------------- */

const buttonVariants = {
  primary: "bg-gradient-to-r from-navy-900 to-brand-700 text-white shadow-lg shadow-navy-900/20 hover:brightness-110",
  gold: "bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 shadow-lg shadow-gold-500/25 hover:brightness-105",
  glass: "border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20",
  outline: "border border-brand-300 bg-white text-brand-700 hover:bg-brand-50",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

export const buttonClass = (variant: ButtonVariant = "primary", className?: string) =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition active:scale-[0.98]",
    buttonVariants[variant],
    className,
  );

/** Link styled as a button. Handles internal, external, tel: and mailto: links. */
export function ButtonLink({
  href,
  variant = "primary",
  className,
  arrow = false,
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  arrow?: boolean;
  children: ReactNode;
}) {
  const content = (
    <>
      {children}
      {arrow && <FaArrowRight aria-hidden />}
    </>
  );
  if (isExternal(href) || /^(tel:|mailto:)/.test(href) || /\.pdf$/i.test(href)) {
    return (
      <a
        href={href}
        className={buttonClass(variant, className)}
        {...(isExternal(href) || /\.pdf$/i.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {content}
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Rich text                                 */
/* -------------------------------------------------------------------------- */

const SAFE_HREF = /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i;

/** Inline **bold** and [link](href) support. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold)
          return (
            <strong key={i} className="font-semibold text-navy-900">
              {bold[1]}
            </strong>
          );
        const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link && SAFE_HREF.test(link[2])) {
          return isExternal(link[2]) ? (
            <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">
              {link[1]}
            </a>
          ) : (
            <Link key={i} href={link[2]}>
              {link[1]}
            </Link>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/** Renders simple text: blank-line paragraphs and "- " bullet lists. */
export function RichText({ value, className = "prose-school" }: { value: string; className?: string }) {
  const blocks = value
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  return (
    <div className={className}>
      {blocks.map((block, i) => {
        const lines = block.split("\n");
        if (lines.every((l) => /^\s*-\s+/.test(l))) {
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>
                  <Inline text={l.replace(/^\s*-\s+/, "")} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i}>
            <Inline text={block} />
          </p>
        );
      })}
    </div>
  );
}
