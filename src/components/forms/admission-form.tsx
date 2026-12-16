"use client";

import { FaPaperPlane, FaSpinner } from "react-icons/fa";
import { submitAdmission } from "@/app/actions/public";
import { useFormAction } from "@/lib/use-form-action";
import { FormAlert, Honeypot, SelectField, submitButtonClass, TextField } from "./fields";

export function AdmissionForm({ classes }: { classes: string[] }) {
  const { state, formAction, pending, formKey } = useFormAction(submitAdmission);
  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state.status !== "idle" && state.message && <FormAlert status={state.status} message={state.message} />}
      <div className="grid gap-4 sm:grid-cols-2" key={formKey}>
        <TextField
          className="sm:col-span-2"
          label="Student full name"
          name="studentName"
          id="studentName"
          required
          placeholder="Student’s full name"
          autoComplete="off"
          maxLength={120}
          defaultValue={v.studentName}
          error={e.studentName}
        />
        <SelectField label="Class" name="className" id="className" required defaultValue={v.className ?? ""} error={e.className}>
          <option value="">Choose a class</option>
          {classes.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </SelectField>
        <TextField
          label="Mobile number"
          name="mobile"
          id="mobile"
          type="tel"
          required
          placeholder="01XXXXXXXXX"
          autoComplete="tel"
          inputMode="tel"
          maxLength={20}
          defaultValue={v.mobile}
          error={e.mobile}
        />
        <TextField
          label="Father’s name"
          name="fatherName"
          id="fatherName"
          required
          placeholder="Father’s full name"
          maxLength={120}
          defaultValue={v.fatherName}
          error={e.fatherName}
        />
        <TextField
          label="Mother’s name"
          name="motherName"
          id="motherName"
          required
          placeholder="Mother’s full name"
          maxLength={120}
          defaultValue={v.motherName}
          error={e.motherName}
        />
      </div>
      <Honeypot />
      <div className="flex flex-col gap-3 border-t border-line/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-subtle">The school office will call the mobile number above to complete the admission.</p>
        <button type="submit" className={submitButtonClass} disabled={pending}>
          {pending ? <FaSpinner className="animate-spin" aria-hidden /> : <FaPaperPlane aria-hidden />}
          {pending ? "Submitting…" : "Submit application"}
        </button>
      </div>
    </form>
  );
}
