"use client";

import { savePricesAction } from "@/app/[lang]/admin/prices/_action";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import type { Rate } from "@/types/admin.types";
import type { Service } from "@/types/wallet.types";
import type { AdminWords } from "./adminWords";

/** Starts from the prices that count last, so changing one leaves the other as it is. */
export function NewPrices({ rates, ...words }: AdminWords & { rates: (Rate & { service: Service })[] }) {
  const { t: copy } = words;
  const t = copy.prices;
  return (
    <section className="card md:p-7">
      <ul>
        <SettingRow title={t.form} text={t.note} change={copy.change} close={copy.close}>
          {(done) => (
            <PasswordForm
              {...words}
              submitLabel={t.save}
              before={(isWrong) =>
                rates.map(({ service, buy, sell }) => (
                  <fieldset key={service}>
                    <legend className="mb-2 font-semibold">{t.services[service]}</legend>
                    <div className="grid gap-4 md:grid-cols-2">
                      <Field
                        label={t.buy}
                        name={`${service}.buy`}
                        inputMode="decimal"
                        autoComplete="off"
                        maxLength={12}
                        defaultValue={Number(buy) ? buy : ""}
                        problem={isWrong(`${service}.buy`) && t.buyProblem}
                      />
                      <Field
                        label={t.sell}
                        name={`${service}.sell`}
                        inputMode="decimal"
                        autoComplete="off"
                        maxLength={12}
                        defaultValue={sell}
                        problem={isWrong(`${service}.sell`) && t.sellProblem}
                      />
                    </div>
                  </fieldset>
                ))
              }
              action={(read) => {
                const rateOf = (service: Service) => ({ buy: read(`${service}.buy`), sell: read(`${service}.sell`) });
                return savePricesAction({ SMS: rateOf("SMS"), BRAND_SMS: rateOf("BRAND_SMS"), CALL_MINUTE: rateOf("CALL_MINUTE"), password: read("password") });
              }}
              onDone={() => done(t.saved)}
            />
          )}
        </SettingRow>
      </ul>
    </section>
  );
}
