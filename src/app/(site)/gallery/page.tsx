import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/primitives";
import { banners } from "@/content/images";
import { site } from "@/content/site";
import { getGallery } from "@/lib/data";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: `Moments and memories from ${site.identity.shortName} — sports, cultural programmes and academic life.`,
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const items = await getGallery();
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  return (
    <>
      <PageHero
        title="Photo Gallery"
        subtitle={`Moments and memories from ${site.identity.shortName}.`}
        image={banners.gallery}
        crumbs={[{ label: "Photo Gallery" }]}
      />
      <Section
        eyebrow="Moments & memories"
        title={`Life at ${site.identity.shortName}`}
        text="Explore moments from our sports, cultural programmes and academic life."
      >
        <GalleryGrid items={items} categories={categories} />
      </Section>
    </>
  );
}
