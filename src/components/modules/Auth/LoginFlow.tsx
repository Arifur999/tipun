"use client";

import Link from "next/link";
import { useState } from "react";
import { loginAction } from "@/app/[lang]/(auth)/_action";
import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { localHref, type Lang } from "@/lib/i18n";
import { leaveTo } from "@/lib/leaveTo";
import type { LoginStep } from "@/types/auth.types";
import { AuthForm } from "./AuthForm";
import { GoogleButton } from "./GoogleButton";
import { SecondStep } from "./SecondStep";
import { Field } from "@/components/shared/Field";
import { PasswordField } from "@/components/shared/PasswordField";

interface LoginFlowProps {
  lang: Lang;
  t: AuthCopy;
  errors: ErrorsCopy;
  withGoogle: boolean;
}

export function LoginFlow({ lang, t: copy, errors, withGoogle }: LoginFlowProps) {
  const { login: t, wrong } = copy;
  /** There once the password was right */
  const [second, setSecond] = useState<LoginStep | null>(null);
  const { pending, failure, submit, isWrong } = useSubmit();

  const start = (form: FormData) =>
    submit(
      () => loginAction({ identifier: String(form.get("identifier")), password: String(form.get("password")) }),
      (step) => (step.step === "done" ? leaveTo(localHref(lang, "/dashboard")) : setSecond(step)),
    );

  return (
    <>
      <AuthForm
        lang={lang}
        errors={errors}
        failure={failure}
        pending={pending}
        submitLabel={t.submit}
        hidden={second !== null}
        onSubmit={start}
        footer={
          <p className="text-center">
            {t.noAccount}{" "}
            <Link href={localHref(lang, "/signup")} className="auth-link">
              {t.signup}
            </Link>
          </p>
        }
      >
        <h1 className="t1">{t.title}</h1>
        {withGoogle && <GoogleButton lang={lang} t={copy.google} errors={errors} />}
        <Field
          label={t.identifier}
          name="identifier"
          placeholder={copy.phonePlaceholder}
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          problem={isWrong("identifier") && wrong.identifier}
        />
        <PasswordField
          // Empty while the code is asked for, so nobody can go back and look at it
          key={second ? "closed" : "open"}
          label={t.password}
          name="password"
          placeholder={t.passwordPlaceholder}
          autoComplete="current-password"
          showLabel={copy.showPassword}
          problem={isWrong("password") && wrong.password}
        >
          <Link href={localHref(lang, "/forgot-password")} className="auth-link">
            {t.forgot}
          </Link>
        </PasswordField>
      </AuthForm>

      {second && <SecondStep lang={lang} t={copy} errors={errors} first={second} onBack={() => setSecond(null)} />}
    </>
  );
}
