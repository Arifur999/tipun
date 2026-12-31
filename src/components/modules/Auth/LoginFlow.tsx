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
import { PasswordField } from "@/components/shared/PasswordField";

export function LoginFlow({ lang, t: copy, errors }: { lang: Lang; t: AuthCopy; errors: ErrorsCopy }) {
  const { login: t, wrong } = copy;
  /** Where the code is, once the password was right */
  const [second, setSecond] = useState<"sms" | "app" | "backup" | null>(null);
  const [phone, setPhone] = useState("");
  const [mayRemember, setMayRemember] = useState(true);
  const { pending, failure, submit, isWrong } = useSubmit();
  const openPanel = () => leaveTo(localHref(lang, "/dashboard"));

  const start = (form: FormData) =>
    submit(
      () => loginAction({ identifier: String(form.get("identifier")), password: String(form.get("password")) }),
      (data) => {
        if (data.step === "done") return openPanel();
        setPhone(data.phone ?? "");
        setMayRemember(!data.everyTime);
        setSecond(data.step === "app" ? "app" : "sms");
      },
    );

  const ways = {
    sms: { title: t.codeTitle.replace("{phone}", phone), help: copy.code.help, problem: wrong.code, resend: resendLoginCodeAction },
    app: { title: t.appTitle, help: t.appHelp, problem: wrong.code, other: { label: t.useBackup, onPress: () => setSecond("backup") } },
    backup: {
      title: t.backupTitle,
      help: t.backupHelp,
      problem: wrong.backupCode,
      isBackup: true,
      other: { label: t.useApp, onPress: () => setSecond("app") },
    },
  };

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

      {second && (
        <CodeStep
          // Another way in starts with an empty box
          key={second}
          lang={lang}
          t={copy.code}
          {...ways[second]}
          errors={errors}
          submitLabel={t.codeSubmit}
          backLabel={t.codeBack}
          onBack={() => setSecond(null)}
          verify={(code, form) => finishLoginAction({ code, rememberDevice: form.has("rememberDevice") })}
          onDone={openPanel}
        >
          {mayRemember && (
            <label className="check">
              <input type="checkbox" name="rememberDevice" />
              {t.remember}
            </label>
          )}
          <p className="hint">{t.lockNote}</p>
        </CodeStep>
      )}
    </>
  );
}
