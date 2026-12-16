import "server-only";
import { and, asc, count, desc, eq, ilike, inArray, ne, or, type SQL } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/db";
import { announcements, galleryItems, NOTICE_CATEGORIES, notices, type NoticeCategory } from "@/db/schema";

/** Cache tags — admin mutations call updateTag() with these. */
export const TAGS = { notices: "notices", gallery: "gallery", announcements: "announcements" } as const;

export const NOTICES_PER_PAGE = 12;

export const noticeCardColumns = {
  id: notices.id,
  title: notices.title,
  category: notices.category,
  summary: notices.summary,
  image: notices.image,
  attachment: notices.attachment,
  pinned: notices.pinned,
  date: notices.date,
};

export type NoticeCardData = {
  id: string;
  title: string;
  category: NoticeCategory;
  summary: string;
  image: string | null;
  attachment: string | null;
  pinned: boolean;
  date: Date;
};

const published = eq(notices.published, true);

/** Latest notices for the header ticker. */
export async function getTickerNotices(limit = 6) {
  "use cache";
  cacheTag(TAGS.notices);
  cacheLife("hours");
  const rows = await db
    .select({ id: notices.id, title: notices.title, date: notices.date })
    .from(notices)
    .where(published)
    .orderBy(desc(notices.date))
    .limit(limit);
  const now = Date.now();
  return rows.map((r) => ({ ...r, isNew: now - r.date.getTime() < 7 * 864e5 }));
}

/** Pinned first, then newest — used on the home page. */
export async function getFeaturedNotices(limit = 3): Promise<NoticeCardData[]> {
  "use cache";
  cacheTag(TAGS.notices);
  cacheLife("hours");
  return db
    .select(noticeCardColumns)
    .from(notices)
    .where(published)
    .orderBy(desc(notices.pinned), desc(notices.date))
    .limit(limit);
}

export function normaliseNoticeFilters(input: { page?: string; search?: string; category?: string }): {
  page: number;
  search: string;
  category: NoticeCategory | "";
} {
  const page = Math.max(1, Number.parseInt(input.page ?? "1", 10) || 1);
  const search = (input.search ?? "").trim().slice(0, 100);
  const category = (NOTICE_CATEGORIES as readonly string[]).includes(input.category ?? "")
    ? (input.category as NoticeCategory)
    : "";
  return { page, search, category };
}

/** Paginated, searchable notice list for the notice board. */
export async function getNoticePage(page: number, search: string, category: NoticeCategory | "") {
  "use cache";
  cacheTag(TAGS.notices);
  cacheLife("hours");
  const filters: SQL[] = [published];
  if (category) filters.push(eq(notices.category, category));
  if (search) {
    const term = `%${search.replace(/[%_\\]/g, (m) => `\\${m}`)}%`;
    filters.push(or(ilike(notices.title, term), ilike(notices.summary, term), ilike(notices.body, term))!);
  }
  const where = and(...filters);
  const [{ total }] = await db.select({ total: count() }).from(notices).where(where);
  const pages = Math.max(1, Math.ceil(total / NOTICES_PER_PAGE));
  const current = Math.min(page, pages);
  const items: NoticeCardData[] = await db
    .select(noticeCardColumns)
    .from(notices)
    .where(where)
    .orderBy(desc(notices.date))
    .limit(NOTICES_PER_PAGE)
    .offset((current - 1) * NOTICES_PER_PAGE);
  return { items, total, pages, page: current };
}

export async function getPublishedNotice(id: string) {
  "use cache";
  cacheTag(TAGS.notices, `notice:${id}`);
  cacheLife("hours");
  if (!/^[a-zA-Z0-9_-]{1,32}$/.test(id)) return null;
  const [row] = await db
    .select()
    .from(notices)
    .where(and(eq(notices.id, id), published))
    .limit(1);
  return row ?? null;
}

export async function getRecentNotices(excludeId: string, limit = 5) {
  "use cache";
  cacheTag(TAGS.notices);
  cacheLife("hours");
  return db
    .select({ id: notices.id, title: notices.title, image: notices.image, date: notices.date })
    .from(notices)
    .where(and(published, ne(notices.id, excludeId)))
    .orderBy(desc(notices.date))
    .limit(limit);
}

export async function getAllPublishedNoticeIds() {
  "use cache";
  cacheTag(TAGS.notices);
  cacheLife("hours");
  return db.select({ id: notices.id, updatedAt: notices.updatedAt }).from(notices).where(published);
}

/* --------------------------------- Gallery -------------------------------- */

export type GalleryPhoto = { id: number; title: string; category: string; src: string };

export async function getGallery(): Promise<GalleryPhoto[]> {
  "use cache";
  cacheTag(TAGS.gallery);
  cacheLife("days");
  return db
    .select({ id: galleryItems.id, title: galleryItems.title, category: galleryItems.category, src: galleryItems.src })
    .from(galleryItems)
    .where(eq(galleryItems.published, true))
    .orderBy(asc(galleryItems.sortOrder), asc(galleryItems.id));
}

/* ------------------------------ Announcements ----------------------------- */

export type PublicAnnouncement = {
  id: number;
  title: string;
  badge: string | null;
  heading: string | null;
  text: string;
  image: string | null;
  imageCaption: string | null;
  imageLink: string | null;
  pdf: string | null;
  primaryLabel: string | null;
  primaryHref: string | null;
  secondaryLabel: string | null;
  secondaryHref: string | null;
  showOn: string;
  frequency: string;
  size: string;
  updatedAt: string;
  notice: { id: string; title: string; summary: string; image: string | null; category: string; date: string; attachment: string | null } | null;
};

/** Active announcements within their start/end window (refreshed every few minutes). */
export async function getActiveAnnouncements(): Promise<PublicAnnouncement[]> {
  "use cache";
  cacheTag(TAGS.announcements, TAGS.notices);
  cacheLife("minutes");
  const rows = await db
    .select()
    .from(announcements)
    .where(eq(announcements.active, true))
    .orderBy(asc(announcements.sortOrder), desc(announcements.updatedAt));
  const now = Date.now();
  const live = rows.filter((a) => (!a.startAt || a.startAt.getTime() <= now) && (!a.endAt || a.endAt.getTime() >= now));
  const noticeIds = live.map((a) => a.noticeId).filter((v): v is string => Boolean(v));
  const linked = noticeIds.length
    ? await db
        .select(noticeCardColumns)
        .from(notices)
        .where(and(published, inArray(notices.id, noticeIds)))
    : [];
  return live.map((a) => {
    const n = linked.find((x) => x.id === a.noticeId);
    return {
      id: a.id,
      title: a.title,
      badge: a.badge,
      heading: a.heading,
      text: a.text,
      image: a.image,
      imageCaption: a.imageCaption,
      imageLink: a.imageLink,
      pdf: a.pdf,
      primaryLabel: a.primaryLabel,
      primaryHref: a.primaryHref,
      secondaryLabel: a.secondaryLabel,
      secondaryHref: a.secondaryHref,
      showOn: a.showOn,
      frequency: a.frequency,
      size: a.size,
      updatedAt: a.updatedAt.toISOString(),
      notice: n
        ? {
            id: n.id,
            title: n.title,
            summary: n.summary,
            image: n.image,
            category: n.category,
            date: n.date.toISOString(),
            attachment: n.attachment,
          }
        : null,
    };
  });
}
