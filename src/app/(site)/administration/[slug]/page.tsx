import { Suspense } from "react";
import Loading from "@/app/(site)/loading";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaPhoneAlt, FaUserTie } from "react-icons/fa";
import { Portrait } from "@/components/leader-message";
import { PageHero } from "@/components/ui/page-hero";
import { ContentHeading } from "@/components/ui/primitives";
import { SectionSidebar, SidebarLayout } from "@/components/ui/sidebar";
import { banners } from "@/content/images";
import { sectionNav } from "@/content/navigation";
import { site } from "@/content/site";
import { getStaffGroup, staffGroups } from "@/content/staff";
import { telHref } from "@/lib/utils";

export function generateStaticParams() {
  return staffGroups.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/administration/[slug]">): Promise<Metadata> {
  const group = getStaffGroup((await params).slug);
  if (!group) return {};
  return { title: group.title, description: group.description, alternates: { canonical: `/administration/${group.slug}` } };
}

export default function StaffGroupPage({ params }: PageProps<"/administration/[slug]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Pick<PageProps<"/administration/[slug]">, "params">) {
  const group = getStaffGroup((await params).slug);
  if (!group) notFound();
  const phone = site.contact.phones[0];

  return (
    <>
      <PageHero
        title={group.title}
        subtitle={group.description}
        image={banners.administration}
        crumbs={[{ label: "Administration", href: "/administration" }, { label: group.title }]}
      />
      <SidebarLayout
        sidebar={
          <SectionSidebar
            title="Administration"
            links={sectionNav("Administration")}
            current={`/administration/${group.slug}`}
          />
        }
      >
        <ContentHeading eyebrow={group.badge} title={group.title} />
        <p className="prose-school mt-3">{group.description}</p>
        <div className="mt-10">
          {group.members.length ? (
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {group.members.map((m) => (
                <li
                  key={m.name}
                  data-reveal=""
                  className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <Portrait photo={m.photo} name={m.name} className="h-32 w-32 rounded-full ring-4 ring-gold-200 ring-offset-2" />
                  <p className="mt-5 font-display text-lg text-navy-900">{m.name}</p>
                  <p className="mt-2 rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-700">{m.designation}</p>
                  {m.qualification && <p className="mt-1 text-xs text-slate-500">{m.qualification}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50/50 px-6 py-12 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-2xl text-brand-600 shadow-sm">
                <FaUserTie aria-hidden />
              </span>
              <h2 className="mt-5 font-display text-2xl text-navy-900">This list is being updated</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
                This list will be published here soon. For any information, please contact the school office.
              </p>
              {phone && (
                <a
                  href={telHref(phone)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  <FaPhoneAlt aria-hidden /> {phone}
                </a>
              )}
            </div>
          )}
        </div>
      </SidebarLayout>
    </>
  );
}
