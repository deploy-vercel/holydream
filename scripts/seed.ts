/**
 * Seeds the database with the initial admin account, notices and gallery.
 * Safe to run more than once: existing rows are left untouched.
 *
 *   npm run db:seed
 */
import { config } from "dotenv";
config({ path: ".env.local" });
config();

import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";
import { count, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../src/db/schema";
import { seedAnnouncements, seedGallery, seedNotices } from "../src/db/seed-data";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  const db = drizzle({ client: neon(url), schema });

  // 1. Admin account
  const email = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (email && password) {
    const existing = await db.select({ id: schema.admins.id }).from(schema.admins).where(eq(schema.admins.email, email));
    if (existing.length === 0) {
      await db.insert(schema.admins).values({
        name: process.env.ADMIN_NAME || "Administrator",
        email,
        passwordHash: await bcrypt.hash(password, 12),
      });
      console.log(`✔ Created admin ${email}`);
    } else {
      console.log(`• Admin ${email} already exists`);
    }
  } else {
    console.warn("! ADMIN_EMAIL / ADMIN_PASSWORD not set — skipping admin account");
  }

  // 2. Notices
  const inserted = await db
    .insert(schema.notices)
    .values(seedNotices.map((n) => ({ ...n, date: new Date(n.date) })))
    .onConflictDoNothing({ target: schema.notices.id })
    .returning({ id: schema.notices.id });
  console.log(`✔ Notices: ${inserted.length} inserted (${seedNotices.length - inserted.length} already present)`);

  // 3. Gallery (only when empty)
  const [{ value: galleryCount }] = await db.select({ value: count() }).from(schema.galleryItems);
  if (galleryCount === 0) {
    await db.insert(schema.galleryItems).values(seedGallery.map((g) => ({ ...g })));
    console.log(`✔ Gallery: ${seedGallery.length} photos inserted`);
  } else {
    console.log(`• Gallery already has ${galleryCount} photos`);
  }

  // 4. Announcement popup (only when empty)
  const [{ value: annCount }] = await db.select({ value: count() }).from(schema.announcements);
  if (annCount === 0) {
    await db.insert(schema.announcements).values(seedAnnouncements.map((a) => ({ ...a })));
    console.log(`✔ Announcements: ${seedAnnouncements.length} inserted`);
  } else {
    console.log(`• Announcements already present (${annCount})`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
