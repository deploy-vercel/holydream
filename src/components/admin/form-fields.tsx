"use client";

import { useState, type InputHTMLAttributes } from "react";
import { FaExternalLinkAlt, FaFilePdf, FaImage } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { adminInput, adminTextarea, FieldError, FieldLabel } from "./ui";

export function Input({
  label,
  hint,
  error,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string; name: string }) {
  const id = props.id ?? props.name;
  return (
    <div className={className}>
      <FieldLabel htmlFor={id} label={label} hint={hint} required={props.required} />
      <input id={id} {...props} aria-invalid={error ? true : undefined} className={cn(adminInput, error && "border-red-500/60")} />
      <FieldError error={error} />
    </div>
  );
}

export function TextArea({
  label,
  hint,
  error,
  className,
  name,
  defaultValue,
  rows = 4,
  maxLength,
  placeholder,
  required,
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  name: string;
  defaultValue?: string;
  rows?: number;
  maxLength?: number;
  placeholder?: string;
  required?: boolean;
}) {
  const [len, setLen] = useState(defaultValue?.length ?? 0);
  return (
    <div className={className}>
      <FieldLabel htmlFor={name} label={label} hint={hint} required={required} />
      <textarea
        id={name}
        name={name}
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
        onChange={(e) => setLen(e.target.value.length)}
        aria-invalid={error ? true : undefined}
        className={cn(adminTextarea, error && "border-red-500/60")}
      />
      <div className="flex justify-between">
        <FieldError error={error} />
        {maxLength && <p className="ml-auto mt-1 text-xs text-faint">{len} / {maxLength}</p>}
      </div>
    </div>
  );
}

export function Select({
  label,
  error,
  className,
  name,
  defaultValue,
  options,
  hint,
}: {
  label: string;
  error?: string;
  className?: string;
  name: string;
  defaultValue?: string;
  hint?: string;
  options: { value: string; label: string }[];
}) {
  return (
    <div className={className}>
      <FieldLabel htmlFor={name} label={label} hint={hint} />
      <select id={name} name={name} defaultValue={defaultValue} className={cn(adminInput, error && "border-red-500/60")}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <FieldError error={error} />
    </div>
  );
}

export function Toggle({ name, label, description, defaultChecked }: { name: string; label: string; description?: string; defaultChecked?: boolean }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line/10 bg-canvas/40 p-3">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      <span className="relative mt-0.5 h-5 w-9 shrink-0 rounded-full bg-slate-400/40 transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-brand-600 peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500/40" />
      <span>
        <span className="block text-sm font-semibold text-ink">{label}</span>
        {description && <span className="block text-xs text-muted">{description}</span>}
      </span>
    </label>
  );
}

/**
 * Text input for a file path inside /public, with suggestions of existing
 * files and a live preview. (Files are added to /public manually — no uploads.)
 */
export function PathField({
  name,
  label,
  kind,
  defaultValue,
  error,
  suggestions,
  hint,
  required,
}: {
  name: string;
  label: string;
  kind: "image" | "pdf";
  defaultValue?: string | null;
  error?: string;
  suggestions: string[];
  hint?: string;
  required?: boolean;
}) {
  const [value, setValue] = useState(defaultValue ?? "");
  const listId = `${name}-files`;
  const looksValid = kind === "pdf" ? /^\/.+\.pdf$/i.test(value) : /^\/.+\.(jpe?g|png|webp|avif|gif|svg)$/i.test(value);
  const known = suggestions.includes(value);

  return (
    <div>
      <FieldLabel htmlFor={name} label={label} hint={hint} required={required} />
      <div className="flex gap-3">
        <div className="min-w-0 flex-1">
          <input
            id={name}
            name={name}
            value={value}
            onChange={(e) => setValue(e.target.value.trim())}
            list={listId}
            placeholder={kind === "pdf" ? "/documents/notices/file-name.pdf" : "/images/school/photo.jpg"}
            className={cn(adminInput, "font-mono text-xs", error && "border-red-500/60")}
            autoComplete="off"
            spellCheck={false}
          />
          <datalist id={listId}>
            {suggestions.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
          <FieldError error={error} />
          {value && looksValid && !known && (
            <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">
              This file was not found in /public yet — make sure you copy it there.
            </p>
          )}
          <p className="mt-1 text-xs text-faint">
            Put the file in the project’s <code className="font-mono">public</code> folder and enter its path. {suggestions.length} file(s) found.
          </p>
        </div>
        {kind === "image" ? (
          <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line/10 bg-canvas">
            {value && looksValid ? (
              // eslint-disable-next-line @next/next/no-img-element -- live preview of an arbitrary public path
              <img src={value} alt="Preview" className="h-full w-full object-cover" />
            ) : (
              <FaImage className="text-2xl text-faint" aria-hidden />
            )}
          </div>
        ) : (
          value &&
          looksValid && (
            <a
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 shrink-0 items-center gap-2 rounded-lg border border-line/15 px-3 text-xs font-semibold text-red-500 hover:border-red-500/50"
            >
              <FaFilePdf aria-hidden /> Open <FaExternalLinkAlt className="text-[10px]" aria-hidden />
            </a>
          )
        )}
      </div>
    </div>
  );
}
