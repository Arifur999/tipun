"use client";

import { setSenderAction } from "@/app/[lang]/admin/customers/_action";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import type { CustomerDetail } from "@/types/admin.types";
import type { AdminWords } from "./adminWords";

/** The name phones show in place of a number. We turn it on once the supplier has registered it. */
export function SenderRow({ customer, ...words }: AdminWords & { customer: CustomerDetail }) {
  const { t } = words;
  const { on, asked } = customer.sender;
  const text = on ? t.sender.on.replace("{name}", on) : asked ? t.sender.asked.replace("{name}", asked) : t.sender.none;
  return (
    <SettingRow title={t.sender.title} text={text} change={on ? t.change : t.sender.open} close={t.close}>
      {(done) => (
        <PasswordForm
          {...words}
          submitLabel={t.sender.save}
          before={(isWrong) => (
            <Field
              label={t.sender.label}
              name="senderName"
              autoComplete="off"
              autoCapitalize="characters"
              maxLength={11}
              defaultValue={on ?? asked ?? ""}
              hint={t.sender.hint}
              problem={isWrong("senderName") && t.sender.problem}
            />
          )}
          action={(read) => setSenderAction({ id: customer.id, senderName: read("senderName"), password: read("password") })}
          onDone={() => done(t.sender.saved)}
        />
      )}
    </SettingRow>
  );
}
