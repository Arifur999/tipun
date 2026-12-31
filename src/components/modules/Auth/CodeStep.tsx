"use client";

import { useState, type ReactNode } from "react";
import { Field } from "@/components/shared/Field";
import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { toEnglishDigits } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { ActionResult } from "@/types/api.types";
import { AuthForm } from "./AuthForm";

interface CodeStepProps {
  lang: Lang;
  t: AuthCopy["code"];
  problem: string;
  errors: ErrorsCopy;
  title: string;
  /** Where the code is */
  help: string;
  /** A backup code has letters too */
  isBackup?: boolean;
  submitLabel: string;
  backLabel: string;
  onBack: () => void;
  verify: (code: string, form: FormData) => Promise<ActionResult<unknown>>;
  /** Sends a new code. Only a code by SMS can be sent again. */
  resend?: () => Promise<ActionResult<unknown>>;
  /** Another way to get in */
  other?: { label: string; onPress: () => void };
  onDone: () => Promise<void>;
  children?: ReactNode;
}

const sixDigits = (text: string) => toEnglishDigits(text).replace(/\D/g, "").slice(0, 6);

/** The second step of login and sign up: a code only this person has. */
export function CodeStep({
  lang,
  t,
  problem,
  errors,
  title,
  help,
  isBackup,
  submitLabel,
  backLabel,
  onBack,
  verify,
  resend,
  other,
  onDone,
  children,
}: CodeStepProps) {
  const [code, setCode] = useState("");
  const [note, setNote] = useState(help);
  const { pending, failure, submit, isWrong } = useSubmit();

  const sendAgain = (again: () => Promise<ActionResult<unknown>>) =>
    submit(again, () => {
      setCode("");
      setNote(t.resent);
    });

  return (
    <AuthForm
      lang={lang}
      errors={errors}
      failure={failure}
      pending={pending}
      submitLabel={submitLabel}
      onSubmit={(form) => submit(() => verify(code, form), onDone)}
      footer={
        <div className="row justify-between gap-2">
          <button type="button" className="btn btn-white" onClick={() => !pending && onBack()} aria-disabled={pending}>
            {backLabel}
          </button>
          {resend && (
            <button type="button" className="btn btn-white" onClick={() => sendAgain(resend)} aria-disabled={pending}>
              {t.resend}
            </button>
          )}
          {other && (
            <button type="button" className="btn btn-white" onClick={() => !pending && other.onPress()} aria-disabled={pending}>
              {other.label}
            </button>
          )}
        </div>
      }
    >
      <p className="text-muted">{t.step}</p>
      <h1 className="t1">{title}</h1>
      <Field
        label={t.label}
        name="code"
        value={code}
        onChange={(event) => setCode(isBackup ? event.target.value : sixDigits(event.target.value))}
        problem={isWrong("code") && problem}
        aria-invalid={isWrong("code") || failure?.code === "WRONG_CODE" ? true : undefined}
        className={`input auth-code ${isBackup ? "auth-backup" : ""}`.trim()}
        inputMode={isBackup ? "text" : "numeric"}
        autoComplete={isBackup ? "off" : "one-time-code"}
        autoCapitalize="none"
        spellCheck={false}
        maxLength={isBackup ? 20 : undefined}
        autoFocus
      />
      <p role="status" className="text-muted">
        {note}
      </p>
      {children}
    </AuthForm>
  );
}
