"use client";

import type { ReactNode } from "react";
import { PasswordField } from "@/components/shared/PasswordField";
import type { ErrorsCopy } from "@/copy/errors";
import type { SecurityCopy } from "@/copy/security";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import type { ActionResult } from "@/types/api.types";

export interface SecurityWords {
  lang: Lang;
  t: SecurityCopy;
  errors: ErrorsCopy;
}

type Fields = (isWrong: (field: string) => boolean) => ReactNode;

interface PasswordFormProps<T> extends SecurityWords {
  submitLabel: string;
  /** The other fields, above and below the password */
  before?: Fields;
  after?: Fields;
  action: (read: (field: string) => string) => Promise<ActionResult<T>>;
  onDone: (data: T) => void;
}

/** Asks for the password again before something important changes, so an open browser alone is not enough. */
export function PasswordForm<T>({ lang, t, errors, submitLabel, before, after, action, onDone }: PasswordFormProps<T>) {
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);
  const isPasswordWrong = failure?.code === "WRONG_PASSWORD";
  return (
    <form
      ref={form}
      // Without a script yet, a password must not end up in the address
      method="post"
      noValidate
      className="stack gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const typed = new FormData(event.currentTarget);
        submit(() => action((field) => String(typed.get(field) ?? "")), onDone);
      }}
    >
      {before?.(isWrong)}
      <PasswordField
        label={t.password}
        name="password"
        autoComplete="current-password"
        showLabel={t.showPassword}
        problem={isPasswordWrong ? t.passwordWrong : isWrong("password") && t.passwordProblem}
      />
      {after?.(isWrong)}
      {failure && !failure.fields?.length && !isPasswordWrong && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <button type="submit" className="btn btn-black self-start" disabled={pending}>
        {submitLabel}
      </button>
    </form>
  );
}
