"use client";

import { connectGoogleAction, disconnectGoogleAction } from "@/app/[lang]/dashboard/security/_action";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import { visit } from "@/lib/leaveTo";
import type { SecurityWords } from "./securityWords";

/** The Google account that opens this one in place of the password. Connecting asks for the password, taking it away does not. */
export function GoogleRow({ email, ...words }: SecurityWords & { email: string | null }) {
  const { lang, t } = words;
  const { google } = t.login;
  return (
    <SettingRow
      title="Google"
      text={email ? google.on.replace("{email}", () => email) : google.off}
      change={email ? google.remove : google.add}
      close={email ? google.keep : t.close}
    >
      {(done) =>
        email ? (
          <RemoveGoogle {...words} onDone={() => done(google.removed)} />
        ) : (
          <div className="stack gap-4">
            <p>{google.addText}</p>
            <PasswordForm
              {...words}
              submitLabel={google.go}
              action={(read) => connectGoogleAction({ password: read("password"), language: lang })}
              onDone={({ url }) => visit(url)}
            />
          </div>
        )
      }
    </SettingRow>
  );
}

function RemoveGoogle({ lang, t, errors, onDone }: SecurityWords & { onDone: () => void }) {
  const { pending, failure, submit } = useSubmit();
  return (
    <div className="stack gap-4">
      <p>{t.login.google.removeText}</p>
      {failure && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <button type="button" className="btn btn-black self-start" aria-disabled={pending} onClick={() => submit(disconnectGoogleAction, onDone)}>
        {t.login.google.remove}
      </button>
    </div>
  );
}
