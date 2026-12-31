"use client";

import { turnOffAppAction } from "@/app/[lang]/dashboard/security/_action";
import { AppSetup } from "./AppSetup";
import { CodeField } from "./CodeField";
import { PasswordForm, type SecurityWords } from "./PasswordForm";
import { SettingRow } from "./SettingRow";

/** The second step of login: by SMS or with an authenticator app. */
export function AppRow({ isOn, phone, ...words }: SecurityWords & { isOn: boolean; phone: string }) {
  const { t } = words;
  return (
    <SettingRow
      title={t.login.app}
      text={isOn ? t.login.appOn : t.login.appOff.replace("{phone}", phone)}
      change={isOn ? t.login.stopApp : t.login.useApp}
      close={t.close}
    >
      {(done) =>
        isOn ? (
          <PasswordForm
            {...words}
            submitLabel={t.login.stopApp}
            after={(isWrong) => <CodeField t={t} isWrong={isWrong("code")} />}
            action={(read) => turnOffAppAction({ password: read("password"), code: read("code") })}
            onDone={() => done(t.login.appIsOff)}
          />
        ) : (
          <AppSetup {...words} onDone={() => done(t.login.appIsOn)} />
        )
      }
    </SettingRow>
  );
}
