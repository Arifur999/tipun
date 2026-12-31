"use client";

import { useState, type ReactNode } from "react";
import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { toEnglishDigits } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { ActionResult } from "@/types/api.types";
import { AuthForm } from "./AuthForm";
import { Field } from "@/components/shared/Field";

interface CodeStepProps {
  lang: Lang;
  t: AuthCopy["code"];
  problem: string;
  errors: ErrorsCopy;
  title: string;
  submitLabel: string;
  backLabel: string;
  onBack: () => void;
  verify: (code: string, form: FormData) => Promise<ActionResult<unknown>>;
  resend: () => Promise<ActionResult<unknown>>;
  onDone: () => Promise<void>;
  children?: ReactNode;
}

/** The second step of login and sign up: six digits from the phone. */
export function CodeStep({ lang, t, problem, errors, title, submitLabel, backLabel, onBack, verify, resend, onDone, children }: CodeStepProps) {
  const [code, setCode] = useState("");
  const [note, setNote] = useState(t.help);
  const { pending, failure, submit, isWrong } = useSubmit();

  const sendAgain = () =>
    submit(resend, () => {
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
          <button type="button" className="btn btn-white" onClick={onBack} disabled={pending}>
            {backLabel}
          </button>
          <button type="button" className="btn btn-white" onClick={sendAgain} disabled={pending}>
            {t.resend}
          </button>
        </div>
      }
    >
      <p className="text-muted">{t.step}</p>
      <h1 className="t1">{title}</h1>
      <Field
        label={t.label}
        name="code"
        value={code}
        onChange={(event) => setCode(toEnglishDigits(event.target.value).replace(/\D/g, "").slice(0, 6))}
        problem={isWrong("code") && problem}
        aria-invalid={isWrong("code") || failure?.code === "WRONG_CODE" ? true : undefined}
        className="input auth-code"
        inputMode="numeric"
        autoComplete="one-time-code"
        autoFocus
      />
      <p role="status" className="text-muted">
        {note}
      </p>
      {children}
    </AuthForm>
  );
}
