import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { cn } from "@/lib/utils";

export const inputClass =
  "w-full rounded-lg border border-line/20 bg-surface px-3 py-2 text-sm text-ink placeholder-faint focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-500/20";

const errorInput = "border-red-400 focus:border-red-500 focus:ring-red-100";

function Label({ id, label, required }: { id: string; label: string; required?: boolean }) {
  return (
    <label htmlFor={id} className="mb-1 block text-sm font-medium text-body">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
      {error}
    </p>
  );
}

type Common = { label: string; error?: string; className?: string };

export function TextField({ label, error, className, id, name, required, ...rest }: Common & InputHTMLAttributes<HTMLInputElement>) {
  const fid = id ?? name!;
  return (
    <div className={className}>
      <Label id={fid} label={label} required={required} />
      <input
        id={fid}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fid}-error` : undefined}
        className={cn(inputClass, error && errorInput)}
        {...rest}
      />
      <ErrorText id={fid} error={error} />
    </div>
  );
}

export function SelectField({
  label,
  error,
  className,
  id,
  name,
  required,
  children,
  ...rest
}: Common & SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  const fid = id ?? name!;
  return (
    <div className={className}>
      <Label id={fid} label={label} required={required} />
      <select
        id={fid}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fid}-error` : undefined}
        className={cn(inputClass, error && errorInput)}
        {...rest}
      >
        {children}
      </select>
      <ErrorText id={fid} error={error} />
    </div>
  );
}

export function TextAreaField({
  label,
  error,
  className,
  id,
  name,
  required,
  ...rest
}: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const fid = id ?? name!;
  return (
    <div className={className}>
      <Label id={fid} label={label} required={required} />
      <textarea
        id={fid}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fid}-error` : undefined}
        className={cn(inputClass, error && errorInput)}
        {...rest}
      />
      <ErrorText id={fid} error={error} />
    </div>
  );
}

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
      <label htmlFor="website">Website</label>
      <input id="website" type="text" tabIndex={-1} autoComplete="off" name="website" defaultValue="" />
    </div>
  );
}

export function FormAlert({ status, message }: { status: "success" | "error"; message: string }) {
  const ok = status === "success";
  return (
    <div
      role={ok ? "status" : "alert"}
      className={cn(
        "flex items-start gap-3 rounded-xl border px-4 py-3 text-sm",
        ok ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-red-200 bg-red-50 text-red-700",
      )}
    >
      {ok ? <FaCheckCircle className="mt-0.5 shrink-0" aria-hidden /> : <FaExclamationCircle className="mt-0.5 shrink-0" aria-hidden />}
      <span>{message}</span>
    </div>
  );
}

export const submitButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 bg-gradient-to-r from-navy-900 to-brand-600 text-white shadow-lg shadow-brand-600/20 hover:opacity-90 px-6 py-3 text-base w-full sm:ml-auto sm:w-auto";
