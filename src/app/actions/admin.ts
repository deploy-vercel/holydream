"use server";

import { eq, not } from "drizzle-orm";
import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import {
  admissionApplications,
  announcements,
  APPLICATION_STATUSES,
  contactMessages,
  galleryItems,
  notices,
} from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { TAGS } from "@/lib/data";
import type { FormState } from "@/lib/form-state";
import { announcementSchema, fieldErrors, gallerySchema, noticeSchema } from "@/lib/validation";

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "");
const bool = (fd: FormData, k: string) => fd.get(k) === "on" || fd.get(k) === "true";
const values = (fd: FormData) =>
  Object.fromEntries([...fd.entries()].filter(([k]) => !k.startsWith("$")).map(([k, v]) => [k, String(v)]));

/** Convert YYYY-MM-DD (school time zone, Asia/Dhaka = UTC+6) to a timestamp at 10:00 local. */
const fromDateInput = (d: string) => new Date(`${d}T10:00:00+06:00`);
const fromDateTimeInput = (d?: string) => (d ? new Date(`${d}:00+06:00`) : null);

/* ---------------------------------- Notices --------------------------------- */

export async function saveNotice(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = noticeSchema.safeParse({
    title: str(fd, "title"),
    category: str(fd, "category"),
    date: str(fd, "date"),
    summary: str(fd, "summary"),
    body: str(fd, "body"),
    image: str(fd, "image"),
    attachment: str(fd, "attachment"),
    attachmentLabel: str(fd, "attachmentLabel"),
    pinned: bool(fd, "pinned"),
    published: bool(fd, "published"),
  });
  if (!parsed.success) {
    return { status: "error", message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error), values: values(fd) };
  }
  const data = { ...parsed.data, date: fromDateInput(parsed.data.date) };
  if (!data.summary) {
    // Default summary: first paragraph of the body (trimmed).
    const first = data.body.split(/\n\s*\n/).find((p) => p.trim() && !/^dear\b/i.test(p.trim())) ?? "";
    data.summary = first.trim().slice(0, 300);
  }

  try {
    if (id) {
      await db.update(notices).set(data).where(eq(notices.id, id));
    } else {
      await db.insert(notices).values(data);
    }
  } catch (err) {
    console.error("saveNotice failed", err);
    return { status: "error", message: "Could not save the notice. Please try again.", values: values(fd) };
  }
  updateTag(TAGS.notices);
  redirect(`/dashboard/notices?saved=${id ? "updated" : "created"}`);
}

export async function deleteNotice(id: string) {
  await requireAdmin();
  await db.delete(notices).where(eq(notices.id, id));
  updateTag(TAGS.notices);
  refresh();
}

export async function toggleNoticePublished(id: string) {
  await requireAdmin();
  await db.update(notices).set({ published: not(notices.published) }).where(eq(notices.id, id));
  updateTag(TAGS.notices);
  refresh();
}

export async function toggleNoticePinned(id: string) {
  await requireAdmin();
  await db.update(notices).set({ pinned: not(notices.pinned) }).where(eq(notices.id, id));
  updateTag(TAGS.notices);
  refresh();
}

/* ---------------------------------- Gallery --------------------------------- */

export async function saveGalleryItem(id: number | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = gallerySchema.safeParse({
    title: str(fd, "title"),
    category: str(fd, "category"),
    src: str(fd, "src"),
    sortOrder: str(fd, "sortOrder") || "0",
    published: bool(fd, "published"),
  });
  if (!parsed.success) {
    return { status: "error", message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error), values: values(fd) };
  }
  const data = { ...parsed.data, src: parsed.data.src! };
  try {
    if (id) await db.update(galleryItems).set(data).where(eq(galleryItems.id, id));
    else await db.insert(galleryItems).values(data);
  } catch (err) {
    console.error("saveGalleryItem failed", err);
    return { status: "error", message: "Could not save the photo. Please try again.", values: values(fd) };
  }
  updateTag(TAGS.gallery);
  redirect(`/dashboard/gallery?saved=${id ? "updated" : "created"}`);
}

export async function deleteGalleryItem(id: number) {
  await requireAdmin();
  await db.delete(galleryItems).where(eq(galleryItems.id, id));
  updateTag(TAGS.gallery);
  refresh();
}

export async function toggleGalleryPublished(id: number) {
  await requireAdmin();
  await db.update(galleryItems).set({ published: not(galleryItems.published) }).where(eq(galleryItems.id, id));
  updateTag(TAGS.gallery);
  refresh();
}

/* ------------------------------- Announcements ------------------------------ */

export async function saveAnnouncement(id: number | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = announcementSchema.safeParse({
    ...values(fd),
    active: bool(fd, "active"),
  });
  if (!parsed.success) {
    return { status: "error", message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error), values: values(fd) };
  }
  const { startAt, endAt, ...rest } = parsed.data;
  const data = { ...rest, startAt: fromDateTimeInput(startAt), endAt: fromDateTimeInput(endAt) };
  if (data.startAt && data.endAt && data.endAt < data.startAt) {
    return { status: "error", message: "Please fix the highlighted fields.", errors: { endAt: "End must be after start." }, values: values(fd) };
  }
  try {
    if (id) await db.update(announcements).set(data).where(eq(announcements.id, id));
    else await db.insert(announcements).values(data);
  } catch (err) {
    console.error("saveAnnouncement failed", err);
    return { status: "error", message: "Could not save the announcement. Please try again.", values: values(fd) };
  }
  updateTag(TAGS.announcements);
  redirect(`/dashboard/announcements?saved=${id ? "updated" : "created"}`);
}

export async function deleteAnnouncement(id: number) {
  await requireAdmin();
  await db.delete(announcements).where(eq(announcements.id, id));
  updateTag(TAGS.announcements);
  refresh();
}

export async function toggleAnnouncementActive(id: number) {
  await requireAdmin();
  await db.update(announcements).set({ active: not(announcements.active) }).where(eq(announcements.id, id));
  updateTag(TAGS.announcements);
  refresh();
}

/* --------------------------------- Messages -------------------------------- */

export async function setMessageRead(id: number, read: boolean) {
  await requireAdmin();
  await db.update(contactMessages).set({ isRead: read }).where(eq(contactMessages.id, id));
  refresh();
}

export async function deleteMessage(id: number) {
  await requireAdmin();
  await db.delete(contactMessages).where(eq(contactMessages.id, id));
  refresh();
}

/* ------------------------------- Applications ------------------------------ */

export async function setApplicationStatus(id: number, status: string) {
  await requireAdmin();
  if (!(APPLICATION_STATUSES as readonly string[]).includes(status)) return;
  await db
    .update(admissionApplications)
    .set({ status: status as (typeof APPLICATION_STATUSES)[number] })
    .where(eq(admissionApplications.id, id));
  refresh();
}

export async function saveApplicationNote(id: number, note: string) {
  await requireAdmin();
  await db
    .update(admissionApplications)
    .set({ note: note.trim().slice(0, 2000) || null })
    .where(eq(admissionApplications.id, id));
  refresh();
}

export async function deleteApplication(id: number) {
  await requireAdmin();
  await db.delete(admissionApplications).where(eq(admissionApplications.id, id));
  refresh();
}
