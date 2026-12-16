import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.identity.name,
    short_name: site.identity.shortName,
    description: site.identity.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: site.branding.themeColor,
    icons: [
      { src: "/logos/ma-haad-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/logos/ma-haad-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
