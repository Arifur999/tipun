"use client";

import { useState } from "react";
import { changeBalanceAction } from "@/app/[lang]/admin/customers/_action";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import { formatMoney } from "@/lib/format";
import type { CustomerDetail } from "@/types/admin.types";
import { MAX_REASON } from "@/zod/admin.validation";
import type { AdminWords } from "./adminWords";

const WAYS = ["ADD", "TAKE"] as const;

export function BalanceRow({ customer, ...words }: AdminWords & { customer: CustomerDetail }) {
  const { lang, t } = words;
  const text = t.balance.text.replace("{amount}", formatMoney(lang, customer.balance));
  return (
    <SettingRow title={t.balance.title} text={text} change={t.change} close={t.close}>
      {(done) => <BalanceForm {...words} id={customer.id} onDone={() => done(t.balance.saved)} />}
    </SettingRow>
  );
}

function BalanceForm({ id, onDone, ...words }: AdminWords & { id: string; onDone: () => void }) {
  const { t } = words;
  // One number for this form, so sending it twice moves the money once
  const [form] = useState(() => crypto.randomUUID());
  const [way, setWay] = useState<(typeof WAYS)[number]>("ADD");
  return (
    <PasswordForm
      {...words}
      submitLabel={t.balance.save}
      before={(isWrong) => (
        <>
          <div className="seg self-start bg-paper" role="group" aria-label={t.balance.way}>
            {WAYS.map((one) => (
              <button key={one} type="button" aria-pressed={one === way} onClick={() => setWay(one)}>
                {t.balance.ways[one]}
              </button>
            ))}
          </div>
          <Field
            label={t.balance.amount}
            name="amount"
            inputMode="decimal"
            autoComplete="off"
            maxLength={12}
            hint={t.balance.amountHint}
            problem={isWrong("amount") && t.balance.amountProblem}
          />
          <Field
            label={t.balance.reason}
            name="reason"
            autoComplete="off"
            maxLength={MAX_REASON}
            hint={t.balance.reasonHint}
            problem={isWrong("reason") && t.reasonProblem}
          />
        </>
      )}
      action={(read) => changeBalanceAction({ id, form, way, amount: read("amount"), reason: read("reason"), password: read("password") })}
      onDone={onDone}
    />
  );
}
