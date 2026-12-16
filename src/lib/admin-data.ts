import "server-only";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { and, asc, count, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { db } from "@/db";
import {
  admissionApplications,
  announcements,
  contactMessages,
  galleryItems,
  NOTICE_CATEGORIES,
  notices,
  type NoticeCategory,
} from "@/db/schema";
import { requireAdmin } from "./auth";

/* All functions here are uncached and require an admin session. */

export async function getDashboardStats() {
  await requireAdmin();
  const [[n], [p], [m], [a], [g]] = await Promise.all([
    db.select({ value: count() }).from(notices),
    db.select({ value: count() }).from(notices).where(eq(notices.published, true)),
    db.select({ value: count() }).from(contactMessages).where(eq(contactMessages.isRead, false)),
    db.select({ value: count() }).from(admissionApplications).where(eq(admissionApplications.status, "new")),
    db.select({ value: count() }).from(galleryItems),
  ]);
  const [recentNotices, recentMessages, recentApplications] = await Promise.all([
    db
      .select({ id: notices.id, title: notices.title, category: notices.category, published: notices.published, date: notices.date })
      .from(notices)
      .orderBy(desc(notices.updatedAt))
      .limit(5),
    db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(5),
    db.select().from(admissionApplications).orderBy(desc(admissionApplications.createdAt)).limit(5),
  ]);
  return {
    notices: n.value,
    published: p.value,
    drafts: n.value - p.value,
    unreadMessages: m.value,
    newApplications: a.value,
    photos: g.value,
    recentNotices,
    recentMessages,
    recentApplications,
  };
}

export async function getNavBadges() {
  await requireAdmin();
  const [[m], [a]] = await Promise.all([
    db.select({ value: count() }).from(contactMessages).where(eq(contactMessages.isRead, false)),
    db.select({ value: count() }).from(admissionApplications).where(eq(admissionApplications.status, "new")),
  ]);
  return { unreadMessages: m.value, newApplications: a.value };
}

export const ADMIN_PAGE_SIZE = 15;

export async function listNotices(opts: { search?: string; status?: string; category?: string; page?: number }) {
  await requireAdmin();
  const filters: SQL[] = [];
  if (opts.status === "published") filters.push(eq(notices.published, true));
  if (opts.status === "draft") filters.push(eq(notices.published, false));
  if (opts.category && (NOTICE_CATEGORIES as readonly string[]).includes(opts.category)) {
    filters.push(eq(notices.category, opts.category as NoticeCategory));
  }
  if (opts.search) {
    const term = `%${opts.search.replace(/[%_\\]/g, (m) => `\\${m}`)}%`;
    filters.push(or(ilike(notices.title, term), ilike(notices.summary, term))!);
  }
  const where = filters.length ? and(...filters) : undefined;
  const [{ total }] = await db.select({ total: count() }).from(notices).where(where);
  const pages = Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE));
  const page = Math.min(Math.max(1, opts.page ?? 1), pages);
  const rows = await db
    .select()
    .from(notices)
    .where(where)
    .orderBy(desc(notices.pinned), desc(notices.date))
    .limit(ADMIN_PAGE_SIZE)
    .offset((page - 1) * ADMIN_PAGE_SIZE);
  return { rows, total, page, pages };
}

export async function getNotice(id: string) {
  await requireAdmin();
  const [row] = await db.select().from(notices).where(eq(notices.id, id)).limit(1);
  return row ?? null;
}

export async function listNoticeOptions() {
  await requireAdmin();
  return db
    .select({ id: notices.id, title: notices.title })
    .from(notices)
    .where(eq(notices.published, true))
    .orderBy(desc(notices.date))
    .limit(100);
}

export async function listGallery() {
  await requireAdmin();
  return db.select().from(galleryItems).orderBy(asc(galleryItems.sortOrder), asc(galleryItems.id));
}

export async function getGalleryItem(id: number) {
  await requireAdmin();
  const [row] = await db.select().from(galleryItems).where(eq(galleryItems.id, id)).limit(1);
  return row ?? null;
}

export async function listAnnouncements() {
  await requireAdmin();
  return db.select().from(announcements).orderBy(asc(announcements.sortOrder), desc(announcements.updatedAt));
}

export async function getAnnouncement(id: number) {
  await requireAdmin();
  const [row] = await db.select().from(announcements).where(eq(announcements.id, id)).limit(1);
  return row ?? null;
}

export async function listMessages(filter?: string) {
  await requireAdmin();
  const where = filter === "unread" ? eq(contactMessages.isRead, false) : undefined;
  return db.select().from(contactMessages).where(where).orderBy(desc(contactMessages.createdAt)).limit(200);
}

export async function listApplications(status?: string) {
  await requireAdmin();
  const valid = ["new", "contacted", "admitted", "rejected"].includes(status ?? "");
  return db
    .select()
    .from(admissionApplications)
    .where(valid ? eq(admissionApplications.status, status as "new") : undefined)
    .orderBy(desc(admissionApplications.createdAt))
    .limit(300);
}

/* ------------------------- Files available in /public ------------------------ */

async function walk(dir: string, base: string, exts: RegExp, out: string[] = []) {
  let entries: import("node:fs").Dirent[] = [];
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) await walk(full, base, exts, out);
    else if (exts.test(e.name)) out.push("/" + path.relative(base, full).split(path.sep).join("/"));
  }
  return out;
}

/** Image and PDF paths that exist in /public — used as suggestions in admin forms. */
export async function listPublicFiles() {
  await requireAdmin();
  const pub = path.join(process.cwd(), "public");
  const [images, pdfs] = await Promise.all([
    walk(path.join(pub, "images"), pub, /\.(jpe?g|png|webp|avif|gif|svg)$/i),
    walk(path.join(pub, "documents"), pub, /\.pdf$/i),
  ]);
  return { images: images.sort(), pdfs: pdfs.sort() };
}
