"use client";

import { inviteAction } from "@/app/[lang]/dashboard/team/_action";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import type { ErrorsCopy } from "@/copy/errors";
import type { TeamCopy } from "@/copy/team";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { MAX_MEMBER_NAME } from "@/zod/team.validation";

interface InviteCardProps {
  lang: Lang;
  t: TeamCopy;
  errors: ErrorsCopy;
  /** How many fit in, once nobody else does */
  max: number | null;
}

/** Sends someone a link to make a login of their own. */
export function InviteCard({ max, ...words }: InviteCardProps) {
  const t = words.t.invite;
  if (max !== null) return <p className="card">{t.full.replace("{max}", formatNumber(words.lang, max))}</p>;
  return (
    <section className="card md:p-7">
      <ul>
        <SettingRow title={t.title} heading="h2" text={t.text} change={t.open} close={words.t.close}>
          {(done) => (
            <PasswordForm
              {...words}
              errors={{ ...words.errors, ALREADY_EXISTS: t.alreadyIn }}
              submitLabel={t.send}
              before={(isWrong) => (
                <>
                  <Field label={t.name} name="name" autoComplete="off" maxLength={MAX_MEMBER_NAME} problem={isWrong("name") && t.nameProblem} />
                  <Field label={t.phone} name="phone" type="tel" autoComplete="off" hint={t.phoneHint} problem={isWrong("phone") && t.phoneProblem} />
                  <label className="check">
                    <input type="checkbox" name="maySend" />
                    <span>
                      {t.maySend}
                      <span className="hint block">{t.maySendHint}</span>
                    </span>
                  </label>
                </>
              )}
              action={(read) => inviteAction({ name: read("name"), phone: read("phone"), maySend: read("maySend") !== "", password: read("password") })}
              onDone={() => done(t.sent)}
            />
          )}
        </SettingRow>
      </ul>
    </section>
  );
}
