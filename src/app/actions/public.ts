"use server";

import { db } from "@/db";
import { admissionApplications, contactMessages } from "@/db/schema";
import type { FormState } from "@/lib/form-state";
import { rateLimit } from "@/lib/rate-limit";
import { admissionSchema, contactSchema, fieldErrors } from "@/lib/validation";

const pick = (formData: FormData, keys: string[]) =>
  Object.fromEntries(keys.map((k) => [k, String(formData.get(k) ?? "")]));

/** Contact form → contact_messages table. */
export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = pick(formData, ["topic", "fullName", "email", "phone", "subject", "message"]);

  // Honeypot: bots fill the hidden "website" field. Pretend success.
  if (String(formData.get("website") ?? "")) return { status: "success", message: "Thank you! Your message has been sent." };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return { status: "error", message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error), values };
  }

  // Only valid submissions count towards the limit.
  const limit = await rateLimit("contact", 5, 10 * 60_000);
  if (!limit.ok) {
    return { status: "error", message: `Too many messages. Please try again in ${limit.retryAfter} seconds.`, values };
  }

  try {
    await db.insert(contactMessages).values(parsed.data);
  } catch (err) {
    console.error("submitContact failed", err);
    return { status: "error", message: "Sorry, your message could not be sent. Please try again or call us.", values };
  }
  return {
    status: "success",
    message: "Thank you! Your message has been sent. We will get back to you soon.",
  };
}

/** Online admission form → admission_applications table. */
export async function submitAdmission(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = pick(formData, ["studentName", "className", "mobile", "fatherName", "motherName"]);

  if (String(formData.get("website") ?? "")) return { status: "success", message: "Application received." };

  const parsed = admissionSchema.safeParse(values);
  if (!parsed.success) {
    return { status: "error", message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error), values };
  }

  // Only valid submissions count towards the limit.
  const limit = await rateLimit("admission", 5, 10 * 60_000);
  if (!limit.ok) {
    return { status: "error", message: `Too many submissions. Please try again in ${limit.retryAfter} seconds.`, values };
  }

  try {
    await db.insert(admissionApplications).values(parsed.data);
  } catch (err) {
    console.error("submitAdmission failed", err);
    return { status: "error", message: "Sorry, the application could not be submitted. Please try again or call us.", values };
  }
  return {
    status: "success",
    message: `Thank you! The application for ${parsed.data.studentName} (${parsed.data.className}) has been received. The school office will call ${parsed.data.mobile} to complete the admission.`,
  };
}
