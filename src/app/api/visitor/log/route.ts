import { rateLimit } from "@/lib/rate-limit";
import { logVisit } from "@/lib/visitors";

/** Records one visit per browser session (called by the website footer). */
export async function POST(req: Request) {
  const limit = await rateLimit("visit", 30, 60 * 60_000);
  if (!limit.ok) return Response.json({ success: false }, { status: 429 });
  let body: { path?: unknown; referrer?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    /* empty body */
  }
  try {
    await logVisit(body);
    return Response.json({ success: true });
  } catch (err) {
    console.error("visit log failed", err);
    return Response.json({ success: false }, { status: 500 });
  }
}
