"use client";

import { useState } from "react";
import { resendConfirmMailAction } from "@/app/[lang]/dashboard/_action";
import { changeEmailAction } from "@/app/[lang]/dashboard/security/_action";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import type { Me } from "@/types/auth.types";
import type { SecurityWords } from "./securityWords";

/** The email that works, and the one that waits for its link to be opened. */
export function EmailRow({ me, ...words }: SecurityWords & { me: Pick<Me, "email" | "emailVerified" | "newEmail"> }) {
  const { t } = words;
  const waiting = me.newEmail ?? (me.emailVerified ? null : me.email);
  return (
    <SettingRow
      title={t.login.email}
      text={
        <>
          <span className="row gap-x-3 gap-y-1">
            <span className="min-w-0">{me.email}</span>
            <span className={`chip ${me.emailVerified ? "chip-ink" : "chip-line"}`}>{me.emailVerified ? t.login.confirmed : t.login.notConfirmed}</span>
          </span>
          {waiting && <WaitingEmail key={waiting} {...words} email={waiting} />}
        </>
      }
      change={t.change}
      close={t.close}
    >
      {(done) => (
        <PasswordForm
          {...words}
          submitLabel={t.login.saveEmail}
          before={(isWrong) => (
            <Field
              label={t.login.newEmail}
              name="email"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              problem={isWrong("email") && t.login.emailProblem}
            />
          )}
          action={(read) => changeEmailAction({ email: read("email"), password: read("password") })}
          onDone={({ sent }) => done(sent ? t.login.emailSaved : t.login.emailSame)}
        />
      )}
    </SettingRow>
  );
}

function WaitingEmail({ lang, t, errors, email }: SecurityWords & { email: string }) {
  const [sent, setSent] = useState(false);
  const { pending, failure, submit } = useSubmit();
  return (
    <div className="stack mt-2 items-start gap-2">
      <p>{t.login.emailWaiting.replace("{email}", () => email)}</p>
      <button type="button" className="btn btn-white" aria-disabled={pending} onClick={() => submit(resendConfirmMailAction, () => setSent(true))}>
        {t.login.resend}
      </button>
      <p role="status" className="font-medium text-text empty:sr-only">
        {failure ? failureText(lang, errors, failure) : sent && t.login.resent}
      </p>
    </div>
  );
}
