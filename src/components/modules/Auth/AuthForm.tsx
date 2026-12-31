"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { ErrorsCopy } from "@/copy/errors";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import type { Failure } from "@/types/api.types";

interface AuthFormProps {
  lang: Lang;
  errors: ErrorsCopy;
  failure: Failure | null;
  hidden?: boolean;
  pending: boolean;
  submitLabel: string;
  onSubmit: (form: FormData) => void;
  children: ReactNode;
  /** What comes after the submit button */
  footer?: ReactNode;
}

/** A form that says what went wrong right above its button and puts the cursor in the first one that needs another look. */
export function AuthForm({ lang, errors, failure, hidden, pending, submitLabel, onSubmit, children, footer }: AuthFormProps) {
  const form = useFocusProblem(failure);
  const wasHidden = useRef(false);
  // Back from the next step, whose button is gone: the cursor goes to the first box
  useEffect(() => {
    if (wasHidden.current && !hidden) form.current?.querySelector("input")?.focus();
    wasHidden.current = hidden === true;
  }, [hidden, form]);
  return (
    // method="post" matters when someone submits before the script is ready: a password must not end up in the address
    <form
      ref={form}
      method="post"
      noValidate
      hidden={hidden}
      className="auth-form"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(new FormData(event.currentTarget));
      }}
    >
      {children}
      {failure && (
        <p role="alert" className="auth-problem">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <button type="submit" className="btn btn-big btn-black" aria-disabled={pending}>
        {submitLabel}
      </button>
      {footer}
    </form>
  );
}
