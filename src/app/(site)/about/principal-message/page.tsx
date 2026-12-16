import type { Metadata } from "next";
import { LeaderMessage } from "@/components/leader-message";
import { PageHero } from "@/components/ui/page-hero";
import { leaders } from "@/content/about";
import { banners } from "@/content/images";
import { site } from "@/content/site";

const leader = leaders["principal-message"];

export const metadata: Metadata = {
  title: leader.pageTitle,
  description: leader.paragraphs[1].slice(0, 155) + "…",
  alternates: { canonical: "/about/principal-message" },
};

export default function PrincipalMessagePage() {
  return (
    <>
      <PageHero
        title={leader.pageTitle}
        subtitle={site.identity.name}
        image={banners.principalMessage}
        crumbs={[{ label: "About Us", href: "/about" }, { label: leader.pageTitle }]}
      />
      <LeaderMessage leader={leader} />
    </>
  );
}
