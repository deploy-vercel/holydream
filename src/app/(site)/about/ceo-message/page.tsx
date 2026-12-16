import type { Metadata } from "next";
import { LeaderMessage } from "@/components/leader-message";
import { PageHero } from "@/components/ui/page-hero";
import { leaders } from "@/content/about";
import { banners } from "@/content/images";
import { site } from "@/content/site";

const leader = leaders["ceo-message"];

export const metadata: Metadata = {
  title: leader.pageTitle,
  description: leader.paragraphs[0].slice(0, 155) + "…",
  alternates: { canonical: "/about/ceo-message" },
};

export default function CeoMessagePage() {
  return (
    <>
      <PageHero
        title={leader.pageTitle}
        subtitle={site.identity.name}
        image={banners.ceoMessage}
        crumbs={[{ label: "About Us", href: "/about" }, { label: leader.pageTitle }]}
      />
      <LeaderMessage leader={leader} />
    </>
  );
}
