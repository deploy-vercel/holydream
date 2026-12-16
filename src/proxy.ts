import { jwtVerify } from "jose";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Optimistic auth check (cookie signature only). The dashboard also verifies
 * the session against the database in every page and server action.
 */
async function hasValidSession(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const secret = process.env.AUTH_SECRET;
  if (!token || !secret) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret), { algorithms: ["HS256"], audience: "dashboard" });
    return true;
  } catch {
    return false;
  }
}

export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const authed = await hasValidSession(req);

  if (pathname.startsWith("/dashboard") && !authed) {
    const url = new URL("/login", req.url);
    url.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(url);
  }
  if (pathname === "/login" && authed) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
