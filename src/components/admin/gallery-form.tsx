"use client";

import Link from "next/link";
import { FaSave, FaSpinner } from "react-icons/fa";
import { saveGalleryItem } from "@/app/actions/admin";
import { FormAlert } from "@/components/forms/fields";
import type { GalleryItem } from "@/db/schema";
import { useFormAction } from "@/lib/use-form-action";
import { Input, PathField, Toggle } from "./form-fields";
import { adminBtn, card } from "./ui";

export function GalleryForm({
  item,
  images,
  categories,
}: {
  item?: GalleryItem | null;
  images: string[];
  categories: string[];
}) {
  const { state, formAction, pending, formKey } = useFormAction(saveGalleryItem.bind(null, item?.id ?? null));
  const v = state.values;
  const e = state.errors ?? {};
  const val = (k: "title" | "category" | "src" | "sortOrder", fallback = "") => (v ? (v[k] ?? "") : String(item?.[k] ?? fallback));

  return (
    <form key={formKey} action={formAction} className={`${card} max-w-3xl space-y-5 p-5 sm:p-6`} noValidate>
      {state.status === "error" && state.message && <FormAlert status="error" message={state.message} />}
      <Input name="title" label="Caption" required maxLength={160} defaultValue={val("title")} error={e.title} placeholder="e.g. Annual Sports 2027" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Input
            name="category"
            label="Category"
            required
            maxLength={60}
            list="gallery-categories"
            defaultValue={val("category")}
            error={e.category}
            placeholder="e.g. Annual Sports"
            hint="filter tab on the gallery page"
          />
          <datalist id="gallery-categories">
            {categories.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>
        <Input name="sortOrder" label="Sort order" type="number" min={0} defaultValue={val("sortOrder", "0")} error={e.sortOrder} hint="lower shows first" />
      </div>
      <PathField name="src" label="Photo" kind="image" required defaultValue={val("src")} error={e.src} suggestions={images} />
      <Toggle name="published" label="Published" description="Show this photo in the gallery." defaultChecked={v ? v.published === "on" : (item?.published ?? true)} />
      <div className="flex gap-2 border-t border-line/10 pt-5">
        <button type="submit" className={adminBtn.primary} disabled={pending}>
          {pending ? <FaSpinner className="animate-spin" aria-hidden /> : <FaSave aria-hidden />}
          {item ? "Save changes" : "Add photo"}
        </button>
        <Link href="/dashboard/gallery" className={adminBtn.secondary}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
