"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { ErrorsCopy } from "@/copy/errors";
import { formatNumber } from "@/lib/format";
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
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (failure) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [failure]);

  const minutes = Math.max(1, Math.ceil((failure?.retryAfter ?? 0) / 60));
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
          {errors[failure.code].replace("{minutes}", formatNumber(lang, minutes))}
        </p>
      )}
      <button type="submit" className="btn btn-big btn-black" disabled={pending}>
        {submitLabel}
      </button>
      {footer}
    </form>
  );
}
