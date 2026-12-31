"use client";

import { setOwnPricesAction } from "@/app/[lang]/admin/customers/_action";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import { formatMoney } from "@/lib/format";
import type { CustomerDetail } from "@/types/admin.types";
import type { AdminWords } from "./adminWords";

/** The prices we agreed on with one customer. An empty box is the usual price. */
export function OwnPricesRow({ customer: { id, prices }, ...words }: AdminWords & { customer: CustomerDetail }) {
  const { lang, t } = words;
  const agreed = prices.flatMap(({ service, own }) => (own ? [`${t.prices.services[service]} ${formatMoney(lang, own)}`] : []));
  return (
    <SettingRow
      title={t.ownPrice.title}
      text={agreed.length > 0 ? t.ownPrice.own.replace("{prices}", agreed.join(", ")) : t.ownPrice.usual}
      change={t.change}
      close={t.close}
    >
      {(done) => (
        <PasswordForm
          {...words}
          submitLabel={t.ownPrice.save}
          before={(isWrong) => (
            <>
              {prices.map(({ service, usual, own }) => (
                <Field
                  key={service}
                  label={`${t.prices.services[service]} (${t.ownPrice.taka})`}
                  name={service}
                  inputMode="decimal"
                  autoComplete="off"
                  maxLength={12}
                  defaultValue={own ?? ""}
                  hint={t.ownPrice.usualIs.replace("{price}", formatMoney(lang, usual))}
                  problem={isWrong(service) && t.ownPrice.problem}
                />
              ))}
              <p className="text-muted">{t.ownPrice.hint}</p>
            </>
          )}
          action={(read) =>
            setOwnPricesAction({ id, SMS: read("SMS"), BRAND_SMS: read("BRAND_SMS"), CALL_MINUTE: read("CALL_MINUTE"), password: read("password") })
          }
          onDone={() => done(t.ownPrice.saved)}
        />
      )}
    </SettingRow>
  );
}
