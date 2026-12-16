import { Suspense } from "react";
import Loading from "@/app/(site)/loading";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaPhoneAlt } from "react-icons/fa";
import { Callout } from "@/components/ui/cards";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink, ContentHeading, ImageBox } from "@/components/ui/primitives";
import { SectionSidebar, SidebarLayout } from "@/components/ui/sidebar";
import { admissionLevels, getAdmissionLevel } from "@/content/admission";
import { sectionNav } from "@/content/navigation";
import { site } from "@/content/site";
import { telHref } from "@/lib/utils";

export function generateStaticParams() {
  return admissionLevels.map((l) => ({ level: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/admission/[level]">): Promise<Metadata> {
  const level = getAdmissionLevel((await params).level);
  if (!level) return {};
  return {
    title: level.title,
    description: level.summary,
    alternates: { canonical: `/admission/${level.slug}` },
  };
}

export default function AdmissionLevelPage({ params }: PageProps<"/admission/[level]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Pick<PageProps<"/admission/[level]">, "params">) {
  const level = getAdmissionLevel((await params).level);
  if (!level) notFound();
  const phone = site.contact.phones[0];

  return (
    <>
      <PageHero
        title={level.title}
        subtitle={level.summary}
        image={level.image}
        crumbs={[{ label: "Admission", href: "/admission" }, { label: level.title }]}
      />
      <SidebarLayout
        sidebar={<SectionSidebar title="Admission" links={sectionNav("Admission")} current={`/admission/${level.slug}`} />}
      >
        <ImageBox
          src={level.image}
          alt={level.title}
          sizes="(min-width: 1024px) 860px, 100vw"
          className="aspect-[16/9] rounded-3xl shadow-xl shadow-navy-900/10"
        >
          <span className="absolute left-4 top-4 rounded-full bg-gold-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-950">
            {level.badge}
          </span>
        </ImageBox>
        <ContentHeading eyebrow="Admission" title={level.title} className="mt-10" />
        <div className="prose-school mt-5">
          {level.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <p className="bg-navy-900 px-5 py-3 font-display text-lg text-white">Age guideline</p>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-slate-100">
                {level.ages.map((a) => (
                  <tr key={a.className}>
                    <th scope="row" className="px-5 py-3 text-left font-semibold text-navy-900">
                      {a.className}
                    </th>
                    <td className="px-5 py-3 text-right text-slate-600">{a.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-slate-100 bg-slate-50 px-5 py-3 text-xs text-slate-500">
              Age as of 1 January of the admission year.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="font-display text-lg text-navy-900">Main subjects</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {level.subjects.map((s) => (
                <li key={s} className="rounded-full bg-brand-50 px-3 py-1.5 text-sm font-medium text-brand-700">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Callout title="Admission test" className="mt-6">
          {level.test}
        </Callout>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/admission/information">How to apply</ButtonLink>
          {phone && (
            <ButtonLink href={telHref(phone)} variant="outline">
              <FaPhoneAlt aria-hidden /> {phone}
            </ButtonLink>
          )}
        </div>
      </SidebarLayout>
    </>
  );
}
