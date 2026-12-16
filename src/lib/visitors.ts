import "server-only";
import { createHash } from "node:crypto";
import { count, countDistinct, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import { siteVisits } from "@/db/schema";
import { clientIp } from "./rate-limit";
import { TIME_ZONE } from "./utils";
import { headers } from "next/headers";

export async function logVisit(input: { path?: unknown; referrer?: unknown }) {
  const h = await headers();
  const ua = (h.get("user-agent") ?? "").slice(0, 300);
  if (/bot|crawl|spider|slurp|headless/i.test(ua)) return;
  const ip = await clientIp();
  const visitorHash = createHash("sha256")
    .update(`${ip}|${ua}|${process.env.AUTH_SECRET ?? ""}`)
    .digest("hex");
  const path = typeof input.path === "string" && input.path.startsWith("/") ? input.path.slice(0, 300) : "/";
  const referrer = typeof input.referrer === "string" ? input.referrer.slice(0, 300) || null : null;
  await db.insert(siteVisits).values({ path, referrer, userAgent: ua || null, visitorHash });
}

/** Today (school time zone), all-time, and visitors active in the last 5 minutes. */
export async function getVisitorStats() {
  const startOfToday = sql`(date_trunc('day', now() at time zone ${TIME_ZONE}) at time zone ${TIME_ZONE})`;
  const [[today], [total], [online]] = await Promise.all([
    db.select({ value: count() }).from(siteVisits).where(gte(siteVisits.createdAt, startOfToday)),
    db.select({ value: count() }).from(siteVisits),
    db
      .select({ value: countDistinct(siteVisits.visitorHash) })
      .from(siteVisits)
      .where(gte(siteVisits.createdAt, sql`now() - interval '5 minutes'`)),
  ]);
  return { today: today.value, total: total.value, online: Math.max(1, online.value) };
}
