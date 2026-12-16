"use client";

import { useActionState, useEffect, useRef } from "react";
import { FaKey, FaSave, FaSpinner } from "react-icons/fa";
import { changePassword, updateProfile } from "@/app/actions/auth";
import { FormAlert } from "@/components/forms/fields";
import { initialFormState } from "@/lib/form-state";
import { Input } from "./form-fields";
import { adminBtn, card } from "./ui";

export function ProfileForm({ name, email }: { name: string; email: string }) {
  const [state, action, pending] = useActionState(updateProfile, initialFormState);
  return (
    <form action={action} className={`${card} space-y-5 p-5 sm:p-6`}>
      <h2 className="font-bold text-ink">Profile</h2>
      {state.status !== "idle" && state.message && <FormAlert status={state.status} message={state.message} />}
      <Input name="name" label="Name" required maxLength={120} defaultValue={name} error={state.errors?.name} />
      <Input name="email" label="Email" defaultValue={email} disabled hint="used to sign in" />
      <button type="submit" className={adminBtn.primary} disabled={pending}>
        {pending ? <FaSpinner className="animate-spin" aria-hidden /> : <FaSave aria-hidden />} Save profile
      </button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initialFormState);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.status === "success") ref.current?.reset();
  }, [state]);
  const e = state.errors ?? {};
  return (
    <form ref={ref} action={action} className={`${card} space-y-5 p-5 sm:p-6`}>
      <h2 className="font-bold text-ink">Change password</h2>
      {state.status !== "idle" && state.message && <FormAlert status={state.status} message={state.message} />}
      <Input name="current" label="Current password" type="password" autoComplete="current-password" required error={e.current} />
      <Input name="next" label="New password" type="password" autoComplete="new-password" required minLength={10} error={e.next} hint="at least 10 characters" />
      <Input name="confirm" label="Confirm new password" type="password" autoComplete="new-password" required error={e.confirm} />
      <button type="submit" className={adminBtn.primary} disabled={pending}>
        {pending ? <FaSpinner className="animate-spin" aria-hidden /> : <FaKey aria-hidden />} Update password
      </button>
    </form>
  );
}
