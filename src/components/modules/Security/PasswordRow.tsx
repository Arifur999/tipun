"use client";

import { changePasswordAction } from "@/app/[lang]/dashboard/security/_action";
import { PasswordField } from "@/components/shared/PasswordField";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import { formatDate } from "@/lib/format";
import type { SecurityWords } from "./securityWords";

export function PasswordRow({ changedAt, phone, ...words }: SecurityWords & { changedAt: string; phone: string }) {
  const { lang, t } = words;
  return (
    <SettingRow title={t.login.passwordTitle} text={t.login.passwordAge.replace("{date}", formatDate(lang, changedAt))} change={t.change} close={t.close}>
      {(done) => (
        <PasswordForm
          {...words}
          submitLabel={t.login.savePassword}
          // Tells a password manager which login this is
          before={() => <input type="text" name="username" autoComplete="username" value={phone} readOnly hidden />}
          after={(isWrong) => (
            <PasswordField
              label={t.login.newPassword}
              name="newPassword"
              autoComplete="new-password"
              showLabel={t.showPassword}
              hint={t.login.newPasswordHint}
              problem={isWrong("newPassword") && t.login.newPasswordProblem}
            />
          )}
          action={(read) => changePasswordAction({ password: read("password"), newPassword: read("newPassword") })}
          onDone={() => done(t.login.passwordSaved)}
        />
      )}
    </SettingRow>
  );
}
