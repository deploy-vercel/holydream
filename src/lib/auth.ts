import "server-only";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "@/db";
import { admins } from "@/db/schema";
import { readSession } from "./session";

export type CurrentAdmin = { id: number; name: string; email: string };

/**
 * Data Access Layer: verifies the session cookie AND that the admin still exists.
 * Memoised per request.
 */
export const getCurrentAdmin = cache(async (): Promise<CurrentAdmin | null> => {
  const session = await readSession();
  if (!session) return null;
  const [admin] = await db
    .select({ id: admins.id, name: admins.name, email: admins.email })
    .from(admins)
    .where(eq(admins.id, session.uid))
    .limit(1);
  return admin ?? null;
});

/** Use in every dashboard page and server action. */
export async function requireAdmin(): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/login");
  return admin;
}
