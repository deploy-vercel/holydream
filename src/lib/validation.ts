import { z } from "zod";
import { admissionClasses } from "@/content/admission";
import { NOTICE_CATEGORIES } from "@/db/schema";

const trimmed = (max: number, label: string) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be at most ${max} characters.`);

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Must be at most ${max} characters.`)
    .optional()
    .transform((v) => (v ? v : null));

/** Bangladeshi mobile numbers: 01XXXXXXXXX (with optional +88 / 88 prefix). */
export const bdMobile = z
  .string({ error: "Mobile number is required." })
  .trim()
  .transform((v) => v.replace(/[\s-]/g, ""))
  .refine((v) => /^(?:\+?88)?01[3-9]\d{8}$/.test(v), "Enter a valid mobile number, e.g. 01XXXXXXXXX.");

export const contactSchema = z.object({
  topic: optional(60),
  fullName: trimmed(120, "Full name"),
  email: z.string().trim().min(1, "Email is required.").max(160).pipe(z.email("Enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .transform((v) => (v ? v : null))
    .refine((v) => !v || /^[+\d][\d\s-]{5,}$/.test(v), "Enter a valid phone number."),
  subject: optional(200),
  message: trimmed(5000, "Message").refine((v) => v.length >= 10, "Message must be at least 10 characters."),
});

export const admissionSchema = z.object({
  studentName: trimmed(120, "Student name"),
  className: z
    .string({ error: "Please choose a class." })
    .refine((v) => (admissionClasses as string[]).includes(v), "Please choose a class."),
  mobile: bdMobile,
  fatherName: trimmed(120, "Father’s name"),
  motherName: trimmed(120, "Mother’s name"),
});

/** Paths must point inside /public (no external URLs, no traversal). */
const publicPath = (kind: "image" | "pdf") =>
  z
    .string()
    .trim()
    .max(300)
    .optional()
    .transform((v) => (v ? v : null))
    .refine((v) => !v || (/^\/[\w\-./]+$/.test(v) && !v.includes("..")), "Use a path inside /public, e.g. /images/photo.jpg")
    .refine(
      (v) => !v || (kind === "pdf" ? /\.pdf$/i.test(v) : /\.(jpe?g|png|webp|avif|gif|svg)$/i.test(v)),
      kind === "pdf" ? "The attachment must be a .pdf file." : "The image must be a .jpg, .png, .webp, .avif, .gif or .svg file.",
    );

export const noticeSchema = z.object({
  title: trimmed(200, "Title"),
  category: z.enum(NOTICE_CATEGORIES, { error: "Choose a category." }),
  date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date."),
  summary: z.string().trim().max(500, "Summary must be at most 500 characters.").default(""),
  body: z.string().trim().max(20000, "Body is too long.").default(""),
  image: publicPath("image"),
  attachment: publicPath("pdf"),
  attachmentLabel: optional(120),
  pinned: z.boolean(),
  published: z.boolean(),
});

export const gallerySchema = z.object({
  title: trimmed(160, "Title"),
  category: trimmed(60, "Category"),
  src: publicPath("image").refine((v) => Boolean(v), "Image path is required."),
  sortOrder: z.coerce.number().int().min(0).max(100000).default(0),
  published: z.boolean(),
});

export const announcementSchema = z.object({
  title: trimmed(200, "Title"),
  badge: optional(20),
  heading: optional(200),
  text: z.string().trim().max(5000).default(""),
  image: publicPath("image"),
  imageCaption: optional(200),
  imageLink: optional(300),
  noticeId: optional(32),
  pdf: publicPath("pdf"),
  primaryLabel: optional(60),
  primaryHref: optional(300),
  secondaryLabel: optional(60),
  secondaryHref: optional(300),
  showOn: z.enum(["home", "all"]),
  frequency: z.enum(["always", "session", "once"]),
  size: z.enum(["md", "lg"]),
  startAt: z.string().trim().optional(),
  endAt: z.string().trim().optional(),
  active: z.boolean(),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")),
  password: z.string().min(1, "Password is required.").max(200),
  captcha: z.string().trim().regex(/^\d{1,3}$/, "Answer the security question."),
  captchaToken: z.string().min(10),
});

export const passwordSchema = z
  .object({
    current: z.string().min(1, "Enter your current password."),
    next: z.string().min(10, "Use at least 10 characters.").max(200),
    confirm: z.string(),
  })
  .refine((v) => v.next === v.confirm, { path: ["confirm"], message: "Passwords do not match." });

/** Flatten Zod issues into { field: message }. */
export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}

export { initialFormState, type FormState } from "./form-state";
