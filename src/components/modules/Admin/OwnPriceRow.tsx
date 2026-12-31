"use client";

import { setPriceAction } from "@/app/[lang]/admin/customers/_action";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import { formatMoney } from "@/lib/format";
import type { CustomerDetail } from "@/types/admin.types";
import type { AdminWords } from "./adminWords";

export function OwnPriceRow({ customer, ...words }: AdminWords & { customer: CustomerDetail }) {
  const { lang, t } = words;
  const { id, hasOwnPrice, smsPrice } = customer;
  const text = (hasOwnPrice ? t.ownPrice.own : t.ownPrice.usual).replace("{price}", formatMoney(lang, smsPrice));
  return (
    <SettingRow title={t.ownPrice.title} text={text} change={t.change} close={t.close}>
      {(done) => (
        <PasswordForm
          {...words}
          submitLabel={t.ownPrice.save}
          before={(isWrong) => (
            <Field
              label={t.ownPrice.label}
              name="smsPrice"
              inputMode="decimal"
              autoComplete="off"
              maxLength={12}
              defaultValue={hasOwnPrice ? smsPrice : ""}
              hint={t.ownPrice.hint}
              problem={isWrong("smsPrice") && t.ownPrice.problem}
            />
          )}
          action={(read) => setPriceAction({ id, smsPrice: read("smsPrice"), password: read("password") })}
          onDone={() => done(t.ownPrice.saved)}
        />
      )}
    </SettingRow>
  );
}
