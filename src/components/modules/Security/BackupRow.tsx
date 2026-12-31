"use client";

import { newBackupCodesAction } from "@/app/[lang]/dashboard/security/_action";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { formatNumber } from "@/lib/format";
import { BackupCodes } from "./BackupCodes";
import { CodeField } from "./CodeField";
import type { SecurityWords } from "./securityWords";

/** How many codes for a lost phone are left, and ten new ones. */
export function BackupRow({ left, ...words }: SecurityWords & { left: number }) {
  const { lang, t } = words;
  const [codes, setCodes] = useUntilLeave<string[] | null>(null);
  return (
    <SettingRow title={t.login.codes} text={t.login.codesLeft.replace("{left}", formatNumber(lang, left))} change={t.login.newCodes} close={t.close}>
      {(done) =>
        codes ? (
          <div className="stack gap-4">
            <BackupCodes t={t} codes={codes} />
            <button
              type="button"
              className="btn btn-black self-start"
              onClick={() => {
                setCodes(null);
                done(t.codes.saved);
              }}
            >
              {t.codes.done}
            </button>
          </div>
        ) : (
          <div className="stack gap-4">
            <p>{t.login.codesText}</p>
            <PasswordForm
              {...words}
              submitLabel={t.login.newCodes}
              after={(isWrong) => <CodeField t={t} isWrong={isWrong("code")} />}
              action={(read) => newBackupCodesAction({ password: read("password"), code: read("code") })}
              onDone={setCodes}
            />
          </div>
        )
      }
    </SettingRow>
  );
}
