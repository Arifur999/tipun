"use client";

import { Field } from "@/components/shared/Field";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import type { ActionResult } from "@/types/api.types";
import { MAX_REASON } from "@/zod/admin.validation";
import type { AdminWords } from "./adminWords";

interface ReasonFormProps extends AdminWords {
  label: string;
  /** Who gets to read it */
  hint: string;
  submitLabel: string;
  action: (reason: string) => Promise<ActionResult<unknown>>;
  onDone: () => void;
}

/** Saying no always needs a reason in words. */
export function ReasonForm({ lang, t, errors, label, hint, submitLabel, action, onDone }: ReasonFormProps) {
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);
  return (
    <form
      ref={form}
      method="post"
      noValidate
      className="stack gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const reason = String(new FormData(event.currentTarget).get("reason") ?? "");
        submit(() => action(reason), onDone);
      }}
    >
      <Field label={label} name="reason" autoComplete="off" maxLength={MAX_REASON} hint={hint} problem={isWrong("reason") && t.reasonProblem} />
      {failure && !isWrong("reason") && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <button type="submit" className="btn btn-white self-start" disabled={pending}>
        {submitLabel}
      </button>
    </form>
  );
}
