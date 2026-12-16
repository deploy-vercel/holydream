"use client";

import { useActionState } from "react";
import { initialFormState, type FormState } from "./form-state";

/**
 * useActionState + a `formKey` that changes after every submission.
 *
 * React resets uncontrolled fields after a form action, which loses <select>
 * values on validation errors. Using `key={formKey}` on the fields remounts
 * them with the values returned by the server action instead.
 */
export function useFormAction(
  action: (prev: FormState, formData: FormData) => Promise<FormState>,
  onSuccess?: (state: FormState) => void,
) {
  const [state, formAction, pending] = useActionState(
    async (prev: FormState & { key?: number }, formData: FormData) => {
      const result = await action(prev, formData);
      if (result.status === "success") onSuccess?.(result);
      return { ...result, key: (prev.key ?? 0) + 1 };
    },
    { ...initialFormState, key: 0 },
  );
  return { state, formAction, pending, formKey: state.key ?? 0 };
}
