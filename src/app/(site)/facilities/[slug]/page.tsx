import { Suspense } from "react";
import Loading from "@/app/(site)/loading";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckList } from "@/components/ui/cards";
import { PageHero } from "@/components/ui/page-hero";
import { ContentHeading, ImageBox } from "@/components/ui/primitives";
import { SectionSidebar, SidebarLayout } from "@/components/ui/sidebar";
import { facilities, getFacility } from "@/content/facilities";
import { sectionNav } from "@/content/navigation";

export function generateStaticParams() {
  return facilities.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/facilities/[slug]">): Promise<Metadata> {
  const facility = getFacility((await params).slug);
  if (!facility) return {};
  return {
    title: facility.title,
    description: facility.summary,
    alternates: { canonical: `/facilities/${facility.slug}` },
    openGraph: { images: [facility.image] },
  };
}

export default function FacilityPage({ params }: PageProps<"/facilities/[slug]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Pick<PageProps<"/facilities/[slug]">, "params">) {
  const facility = getFacility((await params).slug);
  if (!facility) notFound();
  const href = `/facilities/${facility.slug}`;

  return (
    <>
      <PageHero
        title={facility.title}
        subtitle={facility.summary}
        image={facility.image}
        crumbs={[{ label: "Facilities", href: "/facilities" }, { label: facility.title }]}
      />
      <SidebarLayout sidebar={<SectionSidebar title="Facilities" links={sectionNav("Facilities")} current={href} />}>
        <ImageBox
          src={facility.image}
          alt={facility.title}
          sizes="(min-width: 1024px) 860px, 100vw"
          className="aspect-[16/9] rounded-3xl shadow-xl shadow-navy-900/10"
        />
        <ContentHeading eyebrow="Facilities" title={facility.title} className="mt-10" />
        <div className="prose-school mt-5">
          {facility.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <h3 className="mt-10 font-display text-2xl text-navy-900">Highlights</h3>
        <CheckList items={facility.highlights} className="mt-5" />
      </SidebarLayout>
    </>
  );
}
