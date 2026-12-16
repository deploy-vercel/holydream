/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SCHOOL IDENTITY & CONTACT DETAILS
 *  Edit this file to replace the school's name, logo, phone, email, address,
 *  social links and SEO settings across the whole website.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  identity: {
    name: "Holy Dream Academy",
    /** Name in Bangla (shown in the announcement popup and available for future use). */
    nameBn: "হলি ড্রিম একাডেমি",
    shortName: "Holy Dream",
    tagline: "Modern, Islamic & Digital Education",
    motto: "Blending modern, Islamic and digital learning",
    description:
      "Holy Dream Academy is a school at Chhengarchar Bazar, Matlab Uttar, Chandpur, offering classes from Play to Class Seven — English Medium from Play to Class Five and English Version for Classes Six and Seven — run with a blend of modern, Islamic and digital learning.",
    about:
      "A school at Chhengarchar, Matlab Uttar, Chandpur, offering Play to Class Seven through a blend of modern, Islamic and digital learning — English Medium (Play–Five) and English Version (Six–Seven).",
    curriculum: "English Medium (Play–Five) · English Version (Six–Seven)",
    levels: "Play to Class Seven",
    founded: "18 March 2023",
  },

  branding: {
    /** Logo file inside /public. Set logoWidth/logoHeight to the image's pixel size. */
    logo: "/logos/holy-dream-logo.png",
    logoWidth: 564,
    logoHeight: 364,
    /** Default social-share image. */
    ogImage: "/images/holy-dream/admission-2027-banner.png",
    themeColor: "#0A1C3D",
  },

  contact: {
    email: "holydreamacademy@gmail.com",
    /** Main office number (shown in the header, top bar and footer). */
    phones: ["01965-571547"],
    whatsapp: "+880 1965-571547",
    // NOT on the Facebook page — please confirm your office hours.
    callingTime: "9:00 am – 6:00 pm",
    address: "Chhengarchar Bazar, Matlab Uttar, Chandpur, Bangladesh",
    addressShort: "Chhengarchar Bazar, Matlab Uttar, Chandpur",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Chhengarchar+Bazar,+Matlab+Uttar,+Chandpur",
    mapEmbed: "https://maps.google.com/maps?q=Chhengarchar+Bazar,+Matlab+Uttar,+Chandpur&z=15&hl=en&output=embed",
  },

  /** Campuses (from the school's Facebook cover). */
  branches: [
    {
      name: "Primary Branch",
      nameBn: "প্রাথমিক শাখা",
      address: "M M Tower, east side of Chhengarchar College, Chhengarchar, Matlab Uttar, Chandpur",
      phone: "01918373619",
    },
    {
      name: "High School Branch",
      nameBn: "হাইস্কুল শাখা",
      address: "Saiful Tower, next to the old police station (Puraton Thana), Chhengarchar, Matlab Uttar, Chandpur",
      phone: "01601040435",
    },
  ],

  /** Leave a value empty ("") to hide that icon. */
  social: {
    facebook: "https://www.facebook.com/TheHolyDreamAcademy",
    whatsapp: "https://wa.me/8801965571547",
    youtube: "",
    instagram: "",
    linkedin: "",
    x: "",
  },

  /** App store links — empty shows a "Coming soon" badge. */
  apps: {
    appStore: "",
    googlePlay: "",
  },

  seo: {
    keywords: [
      "Holy Dream Academy",
      "হলি ড্রিম একাডেমি",
      "school in Chhengarchar",
      "Matlab Uttar school",
      "Chandpur school",
      "English medium school Chandpur",
      "English version school Matlab",
      "Islamic school Chandpur",
      "Play to Class Seven",
    ],
  },

  header: {
    ctaLabel: "Admission",
    ctaHref: "/admission/information",
    showStaffLogin: true,
  },

  /** Current academic session shown on campus pages. */
  session: 2027,
} as const;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
