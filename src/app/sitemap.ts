import type { MetadataRoute } from "next";
import { admissionLevels } from "@/content/admission";
import { facilities } from "@/content/facilities";
import { legalDocs } from "@/content/legal";
import { siteUrl } from "@/content/site";
import { staffGroups } from "@/content/staff";
import { getAllPublishedNoticeIds } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    "/",
    "/about",
    "/about/ceo-message",
    "/about/principal-message",
    "/facilities",
    ...facilities.map((f) => `/facilities/${f.slug}`),
    "/admission",
    ...admissionLevels.map((l) => `/admission/${l.slug}`),
    "/admission/information",
    "/admission/rules-and-regulations",
    "/admission/transfer-procedure",
    "/admission/prospectus",
    "/admission/apply",
    "/campus",
    "/campus/books",
    "/campus/holidays",
    "/campus/academic-calendar",
    "/administration",
    ...staffGroups.map((g) => `/administration/${g.slug}`),
    "/gallery",
    "/contact",
    "/notices",
    ...legalDocs.map((d) => `/legal/${d.slug}`),
  ];

  let notices: { id: string; updatedAt: Date }[] = [];
  try {
    notices = await getAllPublishedNoticeIds();
  } catch {
    notices = [];
  }

  return [
    ...staticPaths.map((p) => ({
      url: `${siteUrl}${p === "/" ? "" : p}`,
      changeFrequency: p === "/" || p === "/notices" ? ("daily" as const) : ("monthly" as const),
      priority: p === "/" ? 1 : 0.7,
    })),
    ...notices.map((n) => ({
      url: `${siteUrl}/notices/${n.id}`,
      lastModified: n.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
  ];
}
