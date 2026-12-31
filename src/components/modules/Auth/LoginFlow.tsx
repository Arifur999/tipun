"use client";

import Link from "next/link";
import { useState } from "react";
import { finishLoginAction, loginAction, resendLoginCodeAction } from "@/app/[lang]/(auth)/_action";
import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { localHref, type Lang } from "@/lib/i18n";
import { leaveTo } from "@/lib/leaveTo";
import { AuthForm } from "./AuthForm";
import { CodeStep } from "./CodeStep";
import { Field } from "@/components/shared/Field";
import { PasswordField } from "./PasswordField";

export function LoginFlow({ lang, t: copy, errors }: { lang: Lang; t: AuthCopy; errors: ErrorsCopy }) {
  const { login: t, wrong } = copy;
  /** Where the code went, once the password was right */
  const [phone, setPhone] = useState<string | null>(null);
  const { pending, failure, submit, isWrong } = useSubmit();
  const openPanel = () => leaveTo(localHref(lang, "/dashboard"));

  const start = (form: FormData) =>
    submit(
      () => loginAction({ identifier: String(form.get("identifier")), password: String(form.get("password")) }),
      (data) => (data.step === "done" ? openPanel() : setPhone(data.phone ?? "")),
    );

  return (
    <>
      <AuthForm
        lang={lang}
        errors={errors}
        failure={failure}
        pending={pending}
        submitLabel={t.submit}
        hidden={phone !== null}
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

      {phone !== null && (
        <CodeStep
          lang={lang}
          t={copy.code}
          problem={wrong.code}
          errors={errors}
          title={t.codeTitle.replace("{phone}", phone)}
          submitLabel={t.codeSubmit}
          backLabel={t.codeBack}
          onBack={() => setPhone(null)}
          verify={(code, form) => finishLoginAction({ code, rememberDevice: form.has("rememberDevice") })}
          resend={resendLoginCodeAction}
          onDone={openPanel}
        >
          <label className="auth-check">
            <input type="checkbox" name="rememberDevice" />
            {t.remember}
          </label>
          <p className="hint">{t.lockNote}</p>
        </CodeStep>
      )}
    </>
  );
}
