"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useCallback, useEffect, useState, useTransition } from "react";
import { FaExclamationCircle, FaSpinner, FaSyncAlt } from "react-icons/fa";
import { login, newCaptcha } from "@/app/actions/auth";
import { initialFormState } from "@/lib/form-state";

const field =
  "h-11 w-full rounded-lg border border-line/10 bg-canvas/60 px-3 text-sm text-ink outline-none transition-colors placeholder:text-faint hover:border-brand-500/50 focus:border-brand-500";

export function LoginForm() {
  const params = useSearchParams();
  const next = params.get("next") ?? "";
  const [state, action, pending] = useActionState(login, initialFormState);
  const [captcha, setCaptcha] = useState<{ question: string; label: string; token: string } | null>(null);
  const [loadingCaptcha, startCaptcha] = useTransition();

  const refreshCaptcha = useCallback(() => {
    startCaptcha(async () => setCaptcha(await newCaptcha()));
  }, []);

  // New question on mount and after every failed attempt.
  useEffect(() => {
    refreshCaptcha();
  }, [refreshCaptcha, state]);

  const e = state.errors ?? {};

  return (
    <form action={action} className="space-y-4">
      {state.status === "error" && state.message && (
        <p role="alert" className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-600 dark:text-red-400">
          <FaExclamationCircle className="mt-0.5 shrink-0" aria-hidden /> {state.message}
        </p>
      )}
      <input type="hidden" name="next" value={next} />
      <label htmlFor="email" className="block">
        <span className="mb-1.5 block text-sm font-medium text-body">Email</span>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.values?.email}
          className={field}
        />
        {e.email && <span className="mt-1 block text-xs text-red-500">{e.email}</span>}
      </label>
      <label htmlFor="password" className="block">
        <span className="mb-1.5 block text-sm font-medium text-body">Password</span>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={field} />
        {e.password && <span className="mt-1 block text-xs text-red-500">{e.password}</span>}
      </label>
      <div>
        <span className="mb-1.5 block text-sm font-medium text-body">Security check</span>
        <div className="flex items-center gap-2">
          <span
            aria-live="polite"
            className="flex h-11 min-w-[7.5rem] select-none items-center justify-center rounded-lg border border-brand-500/30 bg-brand-500/10 px-3 font-mono text-base font-bold tracking-wider text-brand-700 dark:text-brand-300"
          >
            {captcha?.question ?? "…"}
          </span>
          <button
            type="button"
            onClick={refreshCaptcha}
            aria-label="New question"
            title="New question"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line/10 text-muted transition-colors hover:border-brand-500/50 hover:text-brand-600 dark:hover:text-brand-400"
          >
            <FaSyncAlt className={loadingCaptcha ? "animate-spin" : undefined} aria-hidden />
          </button>
          <input
            id="captcha"
            name="captcha"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="off"
            aria-label={captcha?.label ?? "Security answer"}
            placeholder="Answer"
            required
            key={captcha?.token}
            className={`${field} min-w-0`}
          />
        </div>
        <input type="hidden" name="captchaToken" value={captcha?.token ?? ""} />
        {e.captcha && <span className="mt-1 block text-xs text-red-500">{e.captcha}</span>}
      </div>
      <button
        type="submit"
        disabled={pending || !captcha}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-navy-900 to-brand-600 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending && <FaSpinner className="animate-spin" aria-hidden />}
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
