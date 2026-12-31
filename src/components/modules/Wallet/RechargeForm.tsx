"use client";

import { useState, type FormEvent } from "react";
import { startRechargeAction } from "@/app/[lang]/dashboard/recharge/_action";
import { Field } from "@/components/shared/Field";
import type { ErrorsCopy } from "@/copy/errors";
import type { WalletCopy } from "@/copy/wallet";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import { formatMoney, formatNumber, formatTaka } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { PaymentMethod, Wallet } from "@/types/wallet.types";
import { readAmount } from "@/zod/wallet.validation";

const QUICK_AMOUNTS = [500, 1000, 2000, 5000];

/** Pick an amount and a way to pay, and see what it buys before paying. */
export function RechargeForm({ lang, t, errors, wallet }: { lang: Lang; t: WalletCopy; errors: ErrorsCopy; wallet: Wallet }) {
  const [typed, setTyped] = useState(() => formatNumber(lang, 1000));
  const [method, setMethod] = useState<PaymentMethod>("BKASH");
  const [checked, setChecked] = useState(false);
  const { pending, failure, submit } = useSubmit();

  const amount = readAmount(typed) ?? 0;
  const fits = amount >= wallet.minRecharge && amount <= wallet.maxRecharge;
  const limits = t.limits.replace("{min}", formatTaka(lang, wallet.minRecharge)).replace("{max}", formatTaka(lang, wallet.maxRecharge));
  const buys = [
    { name: t.onlySms, value: t.smsCount.replace("{count}", formatNumber(lang, Math.floor(amount / Number(wallet.prices.SMS.now)))) },
    { name: t.onlyCalls, value: t.minutes.replace("{count}", formatNumber(lang, Math.floor(amount / Number(wallet.prices.CALL_MINUTE.now)))) },
    { name: t.after, value: formatMoney(lang, (Number(wallet.balance) + amount).toFixed(2)) },
  ];

  const pay = (event: FormEvent) => {
    event.preventDefault();
    setChecked(true);
    if (!fits) return document.getElementsByName("amount")[0]?.focus();
    submit(
      () => startRechargeAction({ amount, method, language: lang }),
      // Never done: the button stays busy until the browser has left, so nobody starts two payments
      ({ payUrl }) => new Promise(() => window.location.assign(payUrl)),
    );
  };

  return (
    <form method="post" onSubmit={pay} noValidate className="row items-start gap-5">
      <section className="card stack min-w-0 flex-[7_1_420px] gap-[18px] md:p-7">
        <h2 className="t2">{t.howMuch}</h2>
        <div className="seg self-start" role="group" aria-label={t.amounts}>
          {QUICK_AMOUNTS.map((quick) => (
            <button key={quick} type="button" aria-pressed={amount === quick} onClick={() => setTyped(formatNumber(lang, quick))}>
              {formatTaka(lang, quick)}
            </button>
          ))}
        </div>
        <Field
          label={t.ownAmount}
          name="amount"
          inputMode="numeric"
          autoComplete="off"
          maxLength={12}
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          hint={limits}
          problem={checked && !fits && limits}
          style={{ minHeight: 60, fontSize: 26, fontWeight: 600 }}
        />
        <h2 className="t2" id="pay-by">
          {t.how}
        </h2>
        <div role="group" aria-labelledby="pay-by" className="grid grid-cols-[repeat(auto-fit,minmax(min(140px,100%),1fr))] gap-3">
          {wallet.methods.map((way) => (
            <button key={way} type="button" className="pick" aria-pressed={way === method} onClick={() => setMethod(way)}>
              <strong>{t.methods[way]}</strong>
              <span className="text-muted">{t.speed[way]}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="card ink on-dark stack min-w-0 flex-[4_1_300px] gap-3.5 md:p-7">
        <h2 className="t2">{t.buys}</h2>
        <strong className="num text-[50px] leading-[1.1] break-words" aria-live="polite">
          {formatTaka(lang, amount)}
        </strong>
        <dl>
          {buys.map((row) => (
            <div key={row.name} className="row justify-between gap-x-4 border-t border-line-ink py-3">
              <dt className="text-on-ink">{row.name}</dt>
              <dd className="num font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>
        {failure && (
          <p role="alert" className="font-medium">
            {failureText(lang, errors, failure)}
          </p>
        )}
        <button type="submit" className="btn btn-big btn-white" aria-disabled={pending}>
          {t.pay[method]}
        </button>
      </section>
    </form>
  );
}
