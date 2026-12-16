import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { site, siteUrl } from "@/content/site";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const { identity, branding, seo, contact } = site;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${identity.name} — ${identity.tagline}`,
    template: `%s | ${identity.name}`,
  },
  description: identity.description,
  applicationName: identity.name,
  keywords: [...seo.keywords],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    siteName: identity.name,
    title: `${identity.name} — ${identity.tagline}`,
    description: identity.description,
    url: "/",
    images: [{ url: branding.ogImage, alt: identity.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: identity.name,
    description: identity.description,
    images: [branding.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: branding.themeColor,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["School", "EducationalOrganization"],
  name: identity.name,
  alternateName: identity.shortName,
  description: identity.description,
  url: siteUrl,
  logo: `${siteUrl}${branding.logo}`,
  image: `${siteUrl}${branding.ogImage}`,
  email: contact.email,
  telephone: contact.phones[0],
  address: { "@type": "PostalAddress", streetAddress: contact.address, addressCountry: "BD" },
  hasMap: contact.mapUrl,
  sameAs: Object.values(site.social).filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
