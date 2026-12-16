import { randomBytes } from "node:crypto";
import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

/** 24-char hex id (same shape as the reference site's notice URLs). */
const hexId = () => randomBytes(12).toString("hex");

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

/* -------------------------------------------------------------------------- */
/*                                   Notices                                  */
/* -------------------------------------------------------------------------- */

export const NOTICE_CATEGORIES = [
  "general",
  "admission",
  "exam",
  "holiday",
  "event",
  "result",
  "important",
] as const;

export const noticeCategory = pgEnum("notice_category", NOTICE_CATEGORIES);

export const notices = pgTable(
  "notices",
  {
    id: varchar("id", { length: 32 }).primaryKey().$defaultFn(hexId),
    title: varchar("title", { length: 200 }).notNull(),
    category: noticeCategory("category").notNull().default("general"),
    /** Short text shown on cards and in the ticker. */
    summary: varchar("summary", { length: 500 }).notNull().default(""),
    /** Full notice body. Paragraphs are separated by a blank line. */
    body: text("body").notNull().default(""),
    /** Relative path to an image inside /public, e.g. /images/school/school-bus.jpg */
    image: varchar("image", { length: 300 }),
    /** Relative path to a PDF inside /public, e.g. /documents/notices/routine.pdf */
    attachment: varchar("attachment", { length: 300 }),
    attachmentLabel: varchar("attachment_label", { length: 120 }),
    pinned: boolean("pinned").notNull().default(false),
    published: boolean("published").notNull().default(true),
    /** Notice date shown to visitors. */
    date: timestamp("date", { withTimezone: true }).notNull().defaultNow(),
    ...timestamps,
  },
  (t) => [index("notices_published_date_idx").on(t.published, t.date)],
);

export type Notice = typeof notices.$inferSelect;
export type NewNotice = typeof notices.$inferInsert;
export type NoticeCategory = (typeof NOTICE_CATEGORIES)[number];

/* -------------------------------------------------------------------------- */
/*                                Photo gallery                               */
/* -------------------------------------------------------------------------- */

export const galleryItems = pgTable(
  "gallery_items",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 160 }).notNull(),
    category: varchar("category", { length: 60 }).notNull(),
    /** Relative path to an image inside /public */
    src: varchar("src", { length: 300 }).notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    published: boolean("published").notNull().default(true),
    ...timestamps,
  },
  (t) => [index("gallery_sort_idx").on(t.published, t.sortOrder)],
);

export type GalleryItem = typeof galleryItems.$inferSelect;

/* -------------------------------------------------------------------------- */
/*                         Announcements (site popup)                         */
/* -------------------------------------------------------------------------- */

export const announcements = pgTable("announcements", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  /** Small red badge in the header, e.g. "NEW" */
  badge: varchar("badge", { length: 20 }),
  heading: varchar("heading", { length: 200 }),
  /** Body text: **bold**, [link](/path), blank-line paragraphs */
  text: text("text").notNull().default(""),
  image: varchar("image", { length: 300 }),
  imageCaption: varchar("image_caption", { length: 200 }),
  imageLink: varchar("image_link", { length: 300 }),
  /** Optional notice shown as a card inside the popup */
  noticeId: varchar("notice_id", { length: 32 }),
  pdf: varchar("pdf", { length: 300 }),
  primaryLabel: varchar("primary_label", { length: 60 }),
  primaryHref: varchar("primary_href", { length: 300 }),
  secondaryLabel: varchar("secondary_label", { length: 60 }),
  secondaryHref: varchar("secondary_href", { length: 300 }),
  /** "home" = home page only, "all" = every public page */
  showOn: varchar("show_on", { length: 10 }).notNull().default("home"),
  /** "always" | "session" (once per browser session) | "once" (once per browser) */
  frequency: varchar("frequency", { length: 10 }).notNull().default("session"),
  size: varchar("size", { length: 4 }).notNull().default("md"),
  startAt: timestamp("start_at", { withTimezone: true }),
  endAt: timestamp("end_at", { withTimezone: true }),
  active: boolean("active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

export type Announcement = typeof announcements.$inferSelect;

/* -------------------------------------------------------------------------- */
/*                              Form submissions                              */
/* -------------------------------------------------------------------------- */

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  topic: varchar("topic", { length: 60 }),
  fullName: varchar("full_name", { length: 120 }).notNull(),
  email: varchar("email", { length: 160 }).notNull(),
  phone: varchar("phone", { length: 30 }),
  subject: varchar("subject", { length: 200 }),
  message: text("message").notNull(),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type ContactMessage = typeof contactMessages.$inferSelect;

export const APPLICATION_STATUSES = ["new", "contacted", "admitted", "rejected"] as const;
export const applicationStatus = pgEnum("application_status", APPLICATION_STATUSES);

export const admissionApplications = pgTable("admission_applications", {
  id: serial("id").primaryKey(),
  studentName: varchar("student_name", { length: 120 }).notNull(),
  className: varchar("class_name", { length: 40 }).notNull(),
  mobile: varchar("mobile", { length: 20 }).notNull(),
  fatherName: varchar("father_name", { length: 120 }).notNull(),
  motherName: varchar("mother_name", { length: 120 }).notNull(),
  status: applicationStatus("status").notNull().default("new"),
  note: text("note"),
  ...timestamps,
});

export type AdmissionApplication = typeof admissionApplications.$inferSelect;

/* -------------------------------------------------------------------------- */
/*                               Visitor counter                              */
/* -------------------------------------------------------------------------- */

/** One row per browser session (logged once per session by the website). */
export const siteVisits = pgTable(
  "site_visits",
  {
    id: serial("id").primaryKey(),
    path: varchar("path", { length: 300 }).notNull(),
    referrer: varchar("referrer", { length: 300 }),
    userAgent: varchar("user_agent", { length: 300 }),
    /** Salted hash of IP + user agent (raw IPs are never stored). */
    visitorHash: varchar("visitor_hash", { length: 64 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("site_visits_created_idx").on(t.createdAt)],
);

/* -------------------------------------------------------------------------- */
/*                                   Admins                                   */
/* -------------------------------------------------------------------------- */

export const admins = pgTable("admins", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 160 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  ...timestamps,
});

export type Admin = typeof admins.$inferSelect;
