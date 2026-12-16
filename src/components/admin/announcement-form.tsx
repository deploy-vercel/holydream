"use client";

import Link from "next/link";
import { FaSave, FaSpinner } from "react-icons/fa";
import { saveAnnouncement } from "@/app/actions/admin";
import { FormAlert } from "@/components/forms/fields";
import type { Announcement } from "@/db/schema";
import { useFormAction } from "@/lib/use-form-action";
import { Input, PathField, Select, TextArea, Toggle } from "./form-fields";
import { adminBtn, card } from "./ui";

/** Format a timestamp for <input type="datetime-local"> in Dhaka time (UTC+6). */
function toLocalInput(d: Date | null | undefined) {
  if (!d) return "";
  const t = new Date(new Date(d).getTime() + 6 * 3600_000);
  return t.toISOString().slice(0, 16);
}

export function AnnouncementForm({
  item,
  files,
  notices,
}: {
  item?: Announcement | null;
  files: { images: string[]; pdfs: string[] };
  notices: { id: string; title: string }[];
}) {
  const { state, formAction, pending, formKey } = useFormAction(saveAnnouncement.bind(null, item?.id ?? null));
  const v = state.values;
  const e = state.errors ?? {};
  const val = (k: keyof Announcement & string, fallback = "") => (v ? (v[k] ?? "") : String(item?.[k] ?? fallback));

  return (
    <form key={formKey} action={formAction} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]" noValidate>
      <div className="space-y-6">
        {state.status === "error" && state.message && <FormAlert status="error" message={state.message} />}
        <section className={`${card} space-y-5 p-5 sm:p-6`}>
          <h2 className="text-sm font-bold uppercase tracking-wider text-subtle">Popup header</h2>
          <div className="grid gap-5 sm:grid-cols-[1fr_140px]">
            <Input name="title" label="Title" required maxLength={200} defaultValue={val("title")} error={e.title} />
            <Input name="badge" label="Badge" maxLength={20} defaultValue={val("badge")} error={e.badge} placeholder="NEW" />
          </div>
        </section>
        <section className={`${card} space-y-5 p-5 sm:p-6`}>
          <h2 className="text-sm font-bold uppercase tracking-wider text-subtle">Content</h2>
          <Input name="heading" label="Heading" maxLength={200} defaultValue={val("heading")} error={e.heading} />
          <TextArea
            name="text"
            label="Text"
            hint="**bold**, [link](/path), blank line = new paragraph"
            rows={5}
            maxLength={5000}
            defaultValue={val("text")}
            error={e.text}
          />
          <PathField name="image" label="Image" kind="image" defaultValue={val("image")} error={e.image} suggestions={files.images} hint="optional" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Input name="imageCaption" label="Image caption" maxLength={200} defaultValue={val("imageCaption")} error={e.imageCaption} />
            <Input name="imageLink" label="Image link" maxLength={300} defaultValue={val("imageLink")} error={e.imageLink} placeholder="/admission" />
          </div>
          <Select
            name="noticeId"
            label="Featured notice"
            hint="optional card linking to a notice"
            defaultValue={val("noticeId")}
            options={[{ value: "", label: "— None —" }, ...notices.map((n) => ({ value: n.id, label: n.title }))]}
          />
          <PathField name="pdf" label="PDF" kind="pdf" defaultValue={val("pdf")} error={e.pdf} suggestions={files.pdfs} hint="optional, shown with preview" />
        </section>
        <section className={`${card} space-y-5 p-5 sm:p-6`}>
          <h2 className="text-sm font-bold uppercase tracking-wider text-subtle">Buttons</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input name="primaryLabel" label="Primary button" maxLength={60} defaultValue={val("primaryLabel")} placeholder="Apply Online" />
            <Input name="primaryHref" label="Primary link" maxLength={300} defaultValue={val("primaryHref")} placeholder="/admission/apply" />
            <Input name="secondaryLabel" label="Secondary button" maxLength={60} defaultValue={val("secondaryLabel")} placeholder="Admission Information" />
            <Input name="secondaryHref" label="Secondary link" maxLength={300} defaultValue={val("secondaryHref")} placeholder="/admission/information" />
          </div>
        </section>
      </div>
      <aside className="space-y-6">
        <section className={`${card} space-y-4 p-5`}>
          <h2 className="text-sm font-bold uppercase tracking-wider text-subtle">Display</h2>
          <Toggle name="active" label="Active" description="Show this popup on the website." defaultChecked={v ? v.active === "on" : (item?.active ?? true)} />
          <Select
            name="showOn"
            label="Show on"
            defaultValue={val("showOn", "home")}
            options={[
              { value: "home", label: "Home page only" },
              { value: "all", label: "All public pages" },
            ]}
          />
          <Select
            name="frequency"
            label="How often"
            defaultValue={val("frequency", "session")}
            options={[
              { value: "always", label: "Every page load" },
              { value: "session", label: "Once per visit (session)" },
              { value: "once", label: "Only once per browser" },
            ]}
          />
          <Select
            name="size"
            label="Size"
            defaultValue={val("size", "md")}
            options={[
              { value: "md", label: "Medium" },
              { value: "lg", label: "Large" },
            ]}
          />
          <Input name="startAt" label="Start" type="datetime-local" defaultValue={v ? v.startAt : toLocalInput(item?.startAt)} hint="optional" />
          <Input name="endAt" label="End" type="datetime-local" defaultValue={v ? v.endAt : toLocalInput(item?.endAt)} error={e.endAt} hint="optional" />
        </section>
        <div className="flex gap-2">
          <button type="submit" className={`${adminBtn.primary} flex-1`} disabled={pending}>
            {pending ? <FaSpinner className="animate-spin" aria-hidden /> : <FaSave aria-hidden />}
            {item ? "Save changes" : "Create announcement"}
          </button>
          <Link href="/dashboard/announcements" className={adminBtn.secondary}>
            Cancel
          </Link>
        </div>
      </aside>
    </form>
  );
}
