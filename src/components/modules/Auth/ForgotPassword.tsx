"use client";

import Link from "next/link";
import { useState } from "react";
import { forgotPasswordAction } from "@/app/[lang]/(auth)/_action";
import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { localHref, type Lang } from "@/lib/i18n";
import { AuthForm } from "./AuthForm";
import { Field } from "@/components/shared/Field";

export function ForgotPassword({ lang, t: copy, errors }: { lang: Lang; t: AuthCopy; errors: ErrorsCopy }) {
  const t = copy.forgot;
  const [sent, setSent] = useState(false);
  const { pending, failure, submit, isWrong } = useSubmit();
  const back = (
    <Link href={localHref(lang, "/login")} className="btn btn-white self-start">
      {t.back}
    </Link>
  );

  if (sent)
    return (
      <div className="auth-form" role="status">
        <h1 className="t1">{t.sentTitle}</h1>
        <p className="text-muted">{t.sentText}</p>
        {back}
      </div>
    );

  return (
    <AuthForm
      lang={lang}
      errors={errors}
      failure={failure}
      pending={pending}
      submitLabel={t.submit}
      footer={back}
      onSubmit={(form) =>
        submit(
          () => forgotPasswordAction(String(form.get("email"))),
          () => setSent(true),
        )
      }
    >
      <h1 className="t1">{t.title}</h1>
      <p className="text-muted">{t.text}</p>
      <Field
        label={t.email}
        name="email"
        type="email"
        placeholder={copy.emailPlaceholder}
        autoComplete="email"
        problem={isWrong("email") && copy.wrong.email}
      />
    </AuthForm>
  );
}
