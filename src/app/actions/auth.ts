"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { admins } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import type { FormState } from "@/lib/form-state";
import { clientIp, rateLimit, resetRateLimit } from "@/lib/rate-limit";
import { createCaptcha, createSession, deleteSession, verifyCaptcha } from "@/lib/session";
import { fieldErrors, loginSchema, passwordSchema } from "@/lib/validation";

export async function newCaptcha() {
  return createCaptcha();
}

// Used to keep response time similar whether or not the email exists.
const DUMMY_HASH = "$2b$12$7eJer.fgWltT4Cw0whHL6u8Q..PVVMmRb561mxYkB9nsimOF1KyDS";

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    captcha: String(formData.get("captcha") ?? ""),
    captchaToken: String(formData.get("captchaToken") ?? ""),
  };
  const keep = { email: values.email };

  const limit = await rateLimit("login", 8, 15 * 60_000);
  if (!limit.ok) {
    return { status: "error", message: `Too many sign-in attempts. Try again in ${Math.ceil(limit.retryAfter / 60)} minute(s).`, values: keep };
  }

  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) {
    return { status: "error", message: "Please check the form.", errors: fieldErrors(parsed.error), values: keep };
  }
  if (!(await verifyCaptcha(parsed.data.captchaToken, parsed.data.captcha))) {
    return { status: "error", message: "The security answer is incorrect or expired.", errors: { captcha: "Wrong answer — try the new question." }, values: keep };
  }

  const [admin] = await db.select().from(admins).where(eq(admins.email, parsed.data.email)).limit(1);
  const ok = await bcrypt.compare(parsed.data.password, admin?.passwordHash ?? DUMMY_HASH);
  if (!admin || !ok) {
    return { status: "error", message: "Incorrect email or password.", values: keep };
  }

  await db.update(admins).set({ lastLoginAt: new Date() }).where(eq(admins.id, admin.id));
  await createSession(admin.id);
  resetRateLimit("login", await clientIp());

  const next = String(formData.get("next") ?? "");
  redirect(next.startsWith("/dashboard") ? next : "/dashboard");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const me = await requireAdmin();
  const parsed = passwordSchema.safeParse({
    current: String(formData.get("current") ?? ""),
    next: String(formData.get("next") ?? ""),
    confirm: String(formData.get("confirm") ?? ""),
  });
  if (!parsed.success) return { status: "error", message: "Please check the form.", errors: fieldErrors(parsed.error) };

  const [admin] = await db.select().from(admins).where(eq(admins.id, me.id)).limit(1);
  if (!admin || !(await bcrypt.compare(parsed.data.current, admin.passwordHash))) {
    return { status: "error", message: "Your current password is incorrect.", errors: { current: "Incorrect password." } };
  }
  await db
    .update(admins)
    .set({ passwordHash: await bcrypt.hash(parsed.data.next, 12) })
    .where(eq(admins.id, me.id));
  return { status: "success", message: "Password updated." };
}

export async function updateProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const me = await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  if (name.length < 2 || name.length > 120) {
    return { status: "error", message: "Please check the form.", errors: { name: "Enter 2–120 characters." } };
  }
  await db.update(admins).set({ name }).where(eq(admins.id, me.id));
  return { status: "success", message: "Profile updated." };
}
