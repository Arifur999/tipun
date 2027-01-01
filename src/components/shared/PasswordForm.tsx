"use client";

import type { ReactNode } from "react";
import type { ErrorsCopy } from "@/copy/errors";
import type { PasswordWords } from "@/copy/password";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import type { ActionResult } from "@/types/api.types";
import { AskPassword } from "./AskPassword";

type Fields = (isWrong: (field: string) => boolean) => ReactNode;

interface PasswordFormProps<T> {
  lang: Lang;
  t: PasswordWords;
  errors: ErrorsCopy;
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
  const ours = new Set<string>();
  /** Keeps which fields this form can mark. */
  const isMarked = (field: string) => {
    ours.add(field);
    return isWrong(field);
  };
  const top = before?.(isMarked);
  const bottom = after?.(isMarked);
  const isShown = failure?.code === "WRONG_PASSWORD" || failure?.fields?.some((field) => field === "password" || ours.has(field));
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
      {top}
      <AskPassword t={t} failure={failure} />
      {bottom}
      {failure && !isShown && (
        <p role="alert" className="font-medium">
          {/* Nothing is marked, so "check the marked fields" would not help */}
          {failureText(lang, errors, failure.code === "VALIDATION_FAILED" ? { ...failure, code: "BAD_REQUEST" } : failure)}
        </p>
      )}
      <button type="submit" className="btn btn-black self-start" aria-disabled={pending}>
        {submitLabel}
      </button>
    </form>
  );
}
