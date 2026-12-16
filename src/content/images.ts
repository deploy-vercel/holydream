/**
 * Page banner (hero) images. All files live in /public — drop in your own
 * photos with the same names, or point these paths to new files.
 */
export const banners = {
  about: "/images/school/sports-march-past.jpg",
  ceoMessage: "/images/school/annual-sports-guests.jpg",
  principalMessage: "/images/school/annual-sports-teachers.jpg",
  facilities: "/images/school/science-lab.jpg",
  admission: "/images/school/new-year-celebration.jpg",
  campus: "/images/school/book-festival.jpg",
  books: "/images/school/book-festival.jpg",
  holidays: "/images/school/cultural-programme.jpg",
  academicCalendar: "/images/school/sports-podium.jpg",
  administration: "/images/school/annual-sports-teachers.jpg",
  gallery: "/images/hero/sports-celebration.jpg",
  contact: "/images/school/school-bus.jpg",
  notices: "/images/school/sports-opening-ceremony.jpg",
  legal: "/images/school/annual-sports-guests.jpg",
} as const;

/** Background of the "Ready to join the family?" call-to-action band. */
export const ctaBackground = "/images/school/annual-sports-team.jpg";

/** Shimmering placeholder shown while images load (same as the reference site). */
export const shimmerPlaceholder = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="30" viewBox="0 0 40 30"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#e2e8f0"/><stop offset=".5" stop-color="#f1f5f9"/><stop offset="1" stop-color="#e2e8f0"/></linearGradient></defs><rect width="40" height="30" fill="url(#g)"/></svg>',
)}` as `data:image/${string}`;
