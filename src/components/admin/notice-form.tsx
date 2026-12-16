"use client";

import Link from "next/link";
import { FaSave, FaSpinner } from "react-icons/fa";
import { saveNotice } from "@/app/actions/admin";
import { FormAlert } from "@/components/forms/fields";
import type { Notice } from "@/db/schema";
import { useFormAction } from "@/lib/use-form-action";
import { noticeCategoryOptions } from "@/lib/notice-meta";
import { toDateInputValue } from "@/lib/utils";
import { Input, PathField, Select, TextArea, Toggle } from "./form-fields";
import { adminBtn, card } from "./ui";

export function NoticeForm({
  notice,
  files,
}: {
  notice?: Notice | null;
  files: { images: string[]; pdfs: string[] };
}) {
  const { state, formAction, pending, formKey } = useFormAction(saveNotice.bind(null, notice?.id ?? null));
  const v = state.values;
  const e = state.errors ?? {};
  // After a failed submit, show what the user typed; otherwise the saved notice.
  const val = (k: keyof Notice & string, fallback = "") => (v ? (v[k] ?? "") : String(notice?.[k] ?? fallback));
  const checked = (k: "pinned" | "published", fallback: boolean) => (v ? v[k] === "on" : (notice?.[k] ?? fallback));

  return (
    <form key={formKey} action={formAction} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]" noValidate>
      <div className="space-y-6">
        {state.status === "error" && state.message && <FormAlert status="error" message={state.message} />}
        <section className={`${card} space-y-5 p-5 sm:p-6`}>
          <Input name="title" label="Title" required maxLength={200} defaultValue={val("title")} error={e.title} placeholder="e.g. Annual Examination 2027 — routine published" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Select name="category" label="Category" defaultValue={val("category", "general")} error={e.category} options={noticeCategoryOptions} />
            <Input
              name="date"
              label="Notice date"
              type="date"
              required
              defaultValue={v ? v.date : toDateInputValue(notice?.date ?? new Date())}
              error={e.date}
            />
          </div>
          <TextArea
            name="summary"
            label="Summary"
            hint="shown on cards & search; leave empty to use the first paragraph"
            rows={2}
            maxLength={500}
            defaultValue={val("summary")}
            error={e.summary}
          />
          <TextArea
            name="body"
            label="Notice text"
            hint="separate paragraphs with a blank line"
            rows={12}
            maxLength={20000}
            defaultValue={val("body")}
            error={e.body}
            placeholder={"Dear Parents and Students,\n\n…\n\nPrincipal\nHoly Dream Academy"}
          />
        </section>
      </div>

      <aside className="space-y-6">
        <section className={`${card} space-y-3 p-5`}>
          <h2 className="text-sm font-bold uppercase tracking-wider text-subtle">Visibility</h2>
          <Toggle name="published" label="Published" description="Visible on the website. Turn off to save as a draft." defaultChecked={checked("published", true)} />
          <Toggle name="pinned" label="Pinned" description="Shown first on the home page." defaultChecked={checked("pinned", false)} />
        </section>
        <section className={`${card} space-y-5 p-5`}>
          <h2 className="text-sm font-bold uppercase tracking-wider text-subtle">Media</h2>
          <PathField name="image" label="Cover image" kind="image" defaultValue={val("image")} error={e.image} suggestions={files.images} hint="optional" />
          <PathField name="attachment" label="PDF attachment" kind="pdf" defaultValue={val("attachment")} error={e.attachment} suggestions={files.pdfs} hint="optional" />
          <Input name="attachmentLabel" label="Attachment label" maxLength={120} defaultValue={val("attachmentLabel")} error={e.attachmentLabel} placeholder="e.g. Examination routine (PDF)" />
        </section>
        <div className="flex gap-2">
          <button type="submit" className={`${adminBtn.primary} flex-1`} disabled={pending}>
            {pending ? <FaSpinner className="animate-spin" aria-hidden /> : <FaSave aria-hidden />}
            {notice ? "Save changes" : "Create notice"}
          </button>
          <Link href="/dashboard/notices" className={adminBtn.secondary}>
            Cancel
          </Link>
        </div>
      </aside>
    </form>
  );
}
