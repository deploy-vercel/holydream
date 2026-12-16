import { connection } from "next/server";
import { getActiveAnnouncements } from "@/lib/data";

/**
 * Public JSON feed of active announcements (used by the site popup).
 * Runs per request so dashboard changes apply immediately; the query itself
 * is cached with the "announcements" tag and invalidated on save.
 */
export async function GET() {
  await connection();
  try {
    const data = await getActiveAnnouncements();
    return Response.json({ success: true, data }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("announcements feed failed", err);
    return Response.json({ success: false, data: [] }, { status: 500 });
  }
}
