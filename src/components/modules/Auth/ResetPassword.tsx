"use client";

import Link from "next/link";
import { useState } from "react";
import { resetPasswordAction } from "@/app/[lang]/(auth)/_action";
import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { localHref, type Lang } from "@/lib/i18n";
import { AuthForm } from "./AuthForm";
import { PasswordField } from "./PasswordField";

/** The page behind the link in the mail. The token is read when the form is sent, so the page itself is the same for everyone. */
export function ResetPassword({ lang, t: copy, errors }: { lang: Lang; t: AuthCopy; errors: ErrorsCopy }) {
  const t = copy.reset;
  const [done, setDone] = useState(false);
  const { pending, failure, submit, isWrong } = useSubmit();

  if (done)
    return (
      <div className="auth-form" role="status">
        <h1 className="t1">{t.doneTitle}</h1>
        <p className="text-muted">{t.doneText}</p>
        <Link href={localHref(lang, "/login")} className="btn btn-big btn-black self-start">
          {t.login}
        </Link>
      </div>
    );

  const change = (form: FormData) =>
    submit(
      () => resetPasswordAction({ token: new URLSearchParams(window.location.search).get("token") ?? "", password: String(form.get("password")) }),
      () => setDone(true),
    );

  return (
    <AuthForm
      lang={lang}
      errors={errors}
      failure={failure}
      pending={pending}
      submitLabel={t.submit}
      onSubmit={change}
      footer={
        failure?.code === "LINK_EXPIRED" && (
          <Link href={localHref(lang, "/forgot-password")} className="btn btn-white self-start">
            {t.newLink}
          </Link>
        )
      }
    >
      <h1 className="t1">{t.title}</h1>
      <p className="text-muted">{t.text}</p>
      <PasswordField
        label={t.password}
        name="password"
        placeholder={t.passwordPlaceholder}
        autoComplete="new-password"
        showLabel={copy.showPassword}
        problem={isWrong("password") && copy.wrong.newPassword}
      />
    </AuthForm>
  );
}
