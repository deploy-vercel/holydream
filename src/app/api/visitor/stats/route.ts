import { connection } from "next/server";
import { getVisitorStats } from "@/lib/visitors";

/** Public visitor counters shown in the footer. */
export async function GET() {
  await connection(); // always fresh
  try {
    return Response.json({ success: true, data: await getVisitorStats() }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("visitor stats failed", err);
    return Response.json({ success: false }, { status: 500 });
  }
}
