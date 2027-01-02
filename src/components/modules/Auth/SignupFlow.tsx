"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { finishSignupAction, resendSignupCodeAction, startSignupAction } from "@/app/[lang]/(auth)/_action";
import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { localHref, type Lang } from "@/lib/i18n";
import { leaveTo } from "@/lib/leaveTo";
import { takeCursor } from "@/lib/takeCursor";
import type { BusinessKind } from "@/types/auth.types";
import { AgreeText } from "./AgreeText";
import { AuthForm } from "./AuthForm";
import { CodeStep } from "./CodeStep";
import { GoogleButton } from "./GoogleButton";
import { Field } from "@/components/shared/Field";
import { PasswordField } from "@/components/shared/PasswordField";

interface SignupFlowProps {
  lang: Lang;
  t: AuthCopy;
  errors: ErrorsCopy;
  withGoogle?: boolean;
  /** They came through Google, and this is the email it gave us. The API has it too, so the form does not send it. */
  googleEmail?: string;
}

export function SignupFlow({ lang, t: copy, errors, withGoogle, googleEmail }: SignupFlowProps) {
  const { signup: t, wrong } = copy;
  const [kind, setKind] = useState<BusinessKind>("OWN_BUSINESS");
  const [signupId, setSignupId] = useState<string | null>(null);
  const { pending, failure, submit, isWrong } = useSubmit();
  const kindLabel = useId();
  const own = kind === "OWN_BUSINESS";

  const start = (form: FormData) =>
    submit(
      () => startSignupAction({ ...Object.fromEntries(form), acceptedTerms: form.has("acceptedTerms"), kind, language: lang }),
      (data) => setSignupId(data.signupId),
    );

  return (
    <>
      {/* The form stays in the page during step two, so "change number" finds everything as it was typed */}
      <AuthForm
        lang={lang}
        errors={errors}
        failure={failure}
        pending={pending}
        submitLabel={t.submit}
        hidden={signupId !== null}
        onSubmit={start}
        footer={
          <p className="text-center">
            {t.haveAccount}{" "}
            <Link href={localHref(lang, "/login")} className="auth-link">
              {t.login}
            </Link>
            {googleEmail && <span className="block text-sm text-muted">{copy.google.haveText}</span>}
          </p>
        }
      >
        <h1 className="t1 outline-none" {...(googleEmail && { tabIndex: -1, ref: takeCursor })}>
          {googleEmail ? copy.google.newTitle : t.title}
        </h1>
        {withGoogle && <GoogleButton lang={lang} t={copy.google} errors={errors} />}
        {googleEmail && (
          <div className="well">
            <p className="font-semibold break-words">{googleEmail}</p>
            <p className="text-muted">{copy.google.newText}</p>
          </div>
        )}
        <div className="stack items-start gap-2">
          <span id={kindLabel} className="text-[15px] font-medium">
            {t.kind}
          </span>
          <div className="seg" role="group" aria-labelledby={kindLabel}>
            <button type="button" aria-pressed={own} onClick={() => setKind("OWN_BUSINESS")}>
              {t.own}
            </button>
            <button type="button" aria-pressed={!own} onClick={() => setKind("SOFTWARE_COMPANY")}>
              {t.company}
            </button>
          </div>
        </div>
        <Field
          label={own ? t.ownName : t.companyName}
          name="businessName"
          placeholder={own ? t.ownNameExample : t.companyNameExample}
          autoComplete="organization"
          problem={isWrong("businessName") && wrong.businessName}
        />
        <Field
          label={t.phone}
          name="phone"
          type="tel"
          placeholder={copy.phonePlaceholder}
          autoComplete="tel"
          hint={t.phoneHint}
          problem={isWrong("phone") && wrong.phone}
        />
        {!googleEmail && (
          <Field label={t.email} name="email" type="email" placeholder={copy.emailPlaceholder} autoComplete="email" problem={isWrong("email") && wrong.email} />
        )}
        <PasswordField
          label={t.password}
          name="password"
          placeholder={t.passwordPlaceholder}
          autoComplete="new-password"
          showLabel={copy.showPassword}
          hint={googleEmail && copy.google.passwordHint}
          problem={isWrong("password") && wrong.newPassword}
        />
        <div>
          <label className="check">
            <input type="checkbox" name="acceptedTerms" aria-invalid={isWrong("acceptedTerms") || undefined} aria-describedby={`${kindLabel}-terms`} />
            <AgreeText lang={lang} t={t} />
          </label>
          <p id={`${kindLabel}-terms`} className="text-sm font-semibold">
            {isWrong("acceptedTerms") && wrong.acceptedTerms}
          </p>
        </div>
      </AuthForm>

      {signupId && (
        <CodeStep
          lang={lang}
          t={copy.code}
          problem={wrong.code}
          errors={errors}
          title={t.codeTitle}
          help={copy.code.help}
          submitLabel={t.codeSubmit}
          backLabel={t.codeBack}
          onBack={() => setSignupId(null)}
          verify={(code) => finishSignupAction({ signupId, code })}
          resend={() => resendSignupCodeAction(signupId)}
          onDone={() => leaveTo(localHref(lang, "/dashboard"))}
        />
      )}
    </>
  );
}
