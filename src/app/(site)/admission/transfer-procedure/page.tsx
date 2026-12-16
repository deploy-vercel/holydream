import type { Metadata } from "next";
import { Callout, CheckList, Steps } from "@/components/ui/cards";
import { PageHero } from "@/components/ui/page-hero";
import { ContentHeading } from "@/components/ui/primitives";
import { SectionSidebar, SidebarLayout } from "@/components/ui/sidebar";
import { transfer } from "@/content/admission";
import { banners } from "@/content/images";
import { sectionNav } from "@/content/navigation";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Transfer Procedure",
  description: transfer.intro,
  alternates: { canonical: "/admission/transfer-procedure" },
};

export default function TransferProcedurePage() {
  const short = site.identity.shortName;
  return (
    <>
      <PageHero
        title="Transfer Procedure"
        subtitle={`Admission · ${site.identity.name}`}
        image={banners.admission}
        crumbs={[{ label: "Admission", href: "/admission" }, { label: "Transfer Procedure" }]}
      />
      <SidebarLayout
        sidebar={
          <SectionSidebar title="Admission" links={sectionNav("Admission")} current="/admission/transfer-procedure" />
        }
      >
        <ContentHeading eyebrow={transfer.eyebrow} title="Transfer Procedure" />
        <p className="prose-school mt-5">{transfer.intro}</p>

        <h3 className="mt-10 font-display text-2xl text-navy-900">Leaving {short}</h3>
        <Steps steps={transfer.leavingSteps} />

        <h3 className="mt-12 font-display text-2xl text-navy-900">Joining {short} from another school</h3>
        <CheckList items={transfer.joiningDocuments} className="mt-5" />

        <Callout className="mt-10">
          <ul className="prose-school !text-sm">
            {transfer.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </Callout>
      </SidebarLayout>
    </>
  );
}
