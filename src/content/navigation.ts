/** Header menu, footer link columns and legal links. */

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About Holy Dream Academy", href: "/about" },
      { label: "CEO's Message", href: "/about/ceo-message" },
      { label: "Message From Chairman", href: "/about/ceo-message" },
      { label: "Principal's Message", href: "/about/principal-message" },
    ],
  },
  {
    label: "Facilities",
    href: "/facilities",
    children: [
      { label: "Library", href: "/facilities/library" },
      { label: "Laboratory", href: "/facilities/laboratory" },
      { label: "Medical", href: "/facilities/medical" },
      { label: "Digital Class Room", href: "/facilities/digital-classroom" },
      { label: "Computer Lab", href: "/facilities/computer-lab" },
      { label: "Debate Club", href: "/facilities/debate-club" },
    ],
  },
  {
    label: "Admission",
    href: "/admission",
    children: [
      { label: "PG – KG", href: "/admission/pg-kg" },
      { label: "Class I – Class V", href: "/admission/class-1-5" },
      { label: "Class VI – Class VII", href: "/admission/class-6-7" },
      { label: "Admission Information", href: "/admission/information" },
      { label: "Rules and Regulations", href: "/admission/rules-and-regulations" },
      { label: "Transfer Procedure", href: "/admission/transfer-procedure" },
      { label: "Prospectus", href: "/admission/prospectus" },
    ],
  },
  {
    label: "Campus",
    href: "/campus",
    children: [
      { label: "Books", href: "/campus/books" },
      { label: "List of Holidays", href: "/campus/holidays" },
      { label: "Academic Calendar", href: "/campus/academic-calendar" },
    ],
  },
  {
    label: "Administration",
    href: "/administration",
    children: [
      { label: "Board of Trustees", href: "/administration/board-of-trustees" },
      { label: "Managements", href: "/administration/management" },
      { label: "Primary School Teachers", href: "/administration/primary-teachers" },
      { label: "Junior School Teachers", href: "/administration/junior-teachers" },
      { label: "Support Staff", href: "/administration/support-staff" },
    ],
  },
  { label: "Photo Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

export const footerColumns = {
  quick: {
    title: "Quick Links",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Notice Board", href: "/notices" },
      { label: "Academic Calendar", href: "/campus/academic-calendar" },
      { label: "List of Holidays", href: "/campus/holidays" },
      { label: "Photo Gallery", href: "/gallery" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  admission: {
    title: "Admission",
    links: [
      { label: "PG – KG", href: "/admission/pg-kg" },
      { label: "Class I – Class V", href: "/admission/class-1-5" },
      { label: "Class VI – Class VII", href: "/admission/class-6-7" },
      { label: "Admission Information", href: "/admission/information" },
      { label: "Rules and Regulations", href: "/admission/rules-and-regulations" },
      { label: "Prospectus", href: "/admission/prospectus" },
    ],
  },
  useful: {
    title: "Useful Links",
    links: [
      { label: "Ministry of Education", href: "https://moedu.gov.bd" },
      { label: "Ministry of Primary & Mass Education", href: "https://mopme.gov.bd" },
      { label: "Comilla Education Board", href: "https://comillaboard.gov.bd" },
      { label: "NCTB", href: "https://nctb.gov.bd" },
      { label: "Directorate of Secondary & Higher Education", href: "https://dshe.gov.bd" },
      { label: "Directorate of Primary Education", href: "https://dpe.gov.bd" },
    ],
  },
} satisfies Record<string, { title: string; links: NavLink[] }>;

export const legalLinks: NavLink[] = [
  { label: "Terms of Use", href: "/legal/termsofuse" },
  { label: "Privacy Policy", href: "/legal/appprivacypolicy" },
  { label: "Cookie Policy", href: "/legal/cookiepolicy" },
  { label: "Refund Policy", href: "/legal/refundpolicy" },
];

/** Sidebar menus on inner pages reuse the header children. */
export function sectionNav(label: string): NavLink[] {
  return mainNav.find((item) => item.label === label)?.children ?? [];
}
