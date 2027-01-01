import { changeEmailAction, changeNameAction, changePhoneAction } from "@/app/[lang]/admin/customers/_action";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import type { CustomerDetail } from "@/types/admin.types";
import { MAX_REASON } from "@/zod/admin.validation";
import type { AdminWords } from "./adminWords";

type RowProps = AdminWords & { customer: CustomerDetail };

/** People who got an SMS see this name on the page behind its link, and codes by SMS carry it. */
export function NameRow({ customer: { id, name }, ...words }: RowProps) {
  const { t } = words;
  return (
    <SettingRow title={t.identity.name} text={t.identity.nameText.replace("{name}", () => name)} change={t.change} close={t.close}>
      {(done) => (
        <PasswordForm
          {...words}
          submitLabel={t.identity.nameSave}
          before={(isWrong) => (
            <Field
              label={t.identity.nameLabel}
              name="name"
              autoComplete="off"
              maxLength={80}
              defaultValue={name}
              problem={isWrong("name") && t.identity.nameProblem}
            />
          )}
          action={(read) => changeNameAction({ id, name: read("name"), password: read("password") })}
          onDone={() => done(t.identity.nameSaved)}
        />
      )}
    </SettingRow>
  );
}

/** For a wrong address at sign up. Without a confirmed email nobody gets a link for a new password. */
export function EmailRow({ customer: { id, owner }, ...words }: RowProps) {
  const { t } = words;
  const now = owner.emailVerified ? t.identity.emailText : t.identity.emailOpenText;
  return (
    <SettingRow title={t.identity.email} text={now.replace("{email}", () => owner.email || "-")} change={t.change} close={t.close}>
      {(done) => (
        <PasswordForm
          {...words}
          submitLabel={t.identity.emailSave}
          before={(isWrong) => (
            <>
              <Field
                label={t.identity.emailLabel}
                name="email"
                type="email"
                autoComplete="off"
                maxLength={254}
                problem={isWrong("email") && t.identity.emailProblem}
              />
              <Field
                label={t.identity.proof}
                name="reason"
                autoComplete="off"
                maxLength={MAX_REASON}
                hint={t.identity.proofHint}
                problem={isWrong("reason") && t.reasonProblem}
              />
            </>
          )}
          action={(read) => changeEmailAction({ id, email: read("email"), reason: read("reason"), password: read("password") })}
          onDone={() => done(t.identity.emailSaved)}
        />
      )}
    </SettingRow>
  );
}

/** For someone who lost their SIM card. Whoever gets the new number gets the login codes, so it asks how we made sure who it is. */
export function PhoneRow({ customer: { id }, ...words }: RowProps) {
  const { t } = words;
  return (
    <SettingRow title={t.identity.phone} text={t.identity.phoneText} change={t.identity.phoneOpen} close={t.close}>
      {(done) => (
        <PasswordForm
          {...words}
          submitLabel={t.identity.phoneSave}
          before={(isWrong) => (
            <>
              <Field
                label={t.identity.phoneLabel}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="off"
                maxLength={20}
                problem={isWrong("phone") && t.identity.phoneProblem}
              />
              <Field
                label={t.identity.proof}
                name="reason"
                autoComplete="off"
                maxLength={MAX_REASON}
                hint={t.identity.proofHint}
                problem={isWrong("reason") && t.reasonProblem}
              />
            </>
          )}
          action={(read) => changePhoneAction({ id, phone: read("phone"), reason: read("reason"), password: read("password") })}
          onDone={() => done(t.identity.phoneSaved)}
        />
      )}
    </SettingRow>
  );
}
