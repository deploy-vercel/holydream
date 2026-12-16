export const TIME_ZONE = "Asia/Dhaka";

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Build a `tel:` link from a Bangladeshi phone number (01XXXXXXXXX → tel:+8801XXXXXXXXX). */
export function telHref(phone: string) {
  const digits = String(phone || "").replace(/\D/g, "");
  return digits.startsWith("880") ? `tel:+${digits}` : `tel:+880${digits.replace(/^0/, "")}`;
}

export const isExternal = (href = "") => /^https?:\/\//i.test(href);

/** "7 Nov 2026" */
export function formatDate(date: Date | string | number, withTime = false) {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: TIME_ZONE,
  };
  if (withTime) Object.assign(options, { hour: "2-digit", minute: "2-digit" });
  return new Date(date).toLocaleString("en-GB", options);
}

/** { day: "07", month: "Nov", year: "2026" } */
export function dateParts(date: Date | string | number) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: TIME_ZONE,
  })
    .formatToParts(new Date(date))
    .reduce<Record<string, string>>((acc, p) => ({ ...acc, [p.type]: p.value }), {});
  return { day: parts.day, month: parts.month, year: parts.year };
}

/** YYYY-MM-DD in the school's time zone (used by <input type="date">). */
export function toDateInputValue(date: Date | string | number | null | undefined) {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(date));
}

/** Within the last 7 days → show a "New" badge. */
export function isRecent(date: Date | string | number, now: number) {
  return now - new Date(date).getTime() < 7 * 24 * 60 * 60 * 1000;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Split a block of text into paragraphs (blank-line separated). */
export function paragraphs(text: string | null | undefined) {
  return String(text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}
