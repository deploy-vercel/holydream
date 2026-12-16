import Link from "next/link";
import { FaArrowRight, FaUserTie } from "react-icons/fa";
import { Container, Img } from "@/components/ui/primitives";
import type { LeaderMessage as Leader } from "@/content/about";
import { site } from "@/content/site";

/** Leader photo or a placeholder avatar when no photo is set. */
export function Portrait({ photo, name, className }: { photo: string | null; name: string; className: string }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-brand-50 to-brand-100 ${className}`}>
      {photo ? (
        <Img src={photo} alt={name} fill sizes="240px" className="object-cover object-top" />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center text-brand-300" role="img" aria-label={name}>
          <FaUserTie className="h-2/5 w-2/5" aria-hidden />
        </div>
      )}
    </div>
  );
}

export function LeaderMessage({ leader }: { leader: Leader }) {
  const school = site.identity.name;
  return (
    <section className="bg-slate-50 py-12 md:py-16">
      <Container>
        <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 md:grid-cols-[240px_1fr] md:gap-10 md:p-10">
          <aside className="mx-auto w-full max-w-[240px] md:sticky md:top-20 md:self-start">
            <Portrait photo={leader.photo} name={leader.name} className="aspect-[5/6] rounded-xl border border-slate-200" />
            <div className="mt-4 border-t-4 border-gold-400 pt-3 text-center">
              <p className="font-display text-lg font-bold leading-snug text-navy-900">{leader.name}</p>
              <p className="text-sm font-medium text-brand-700">{leader.role}</p>
              <p className="text-xs text-slate-500">{school}</p>
            </div>
          </aside>
          <article>
            <h2 className="font-display text-2xl text-navy-900 sm:text-3xl">{leader.heading}</h2>
            <div className="mt-3 h-1 w-14 rounded-full bg-gold-400" aria-hidden />
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-600 sm:text-base">
              {leader.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-8 border-t border-slate-200 pt-5">
              <p className="text-sm text-slate-500">With best wishes,</p>
              <p className="mt-1 font-display text-lg font-bold text-navy-900">{leader.name}</p>
              <p className="text-sm text-slate-500">
                {leader.role}, {school}
              </p>
            </div>
          </article>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
          <p className="text-sm text-slate-600">
            Also read the <span className="font-semibold text-navy-900">{leader.other.label}</span>
          </p>
          <Link
            href={leader.other.href}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-gold-600"
          >
            Read message <FaArrowRight aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}
