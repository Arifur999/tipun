"use client";

import { useRouter } from "next/navigation";
import { refusePayoutAction, sendPayoutAction } from "@/app/[lang]/admin/payouts/_action";
import { Facts } from "@/components/shared/Facts";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { walletCopy } from "@/copy/wallet";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { formatDate, formatDateTime, formatMoney } from "@/lib/format";
import type { PayoutToSend } from "@/types/admin.types";
import type { AdminWords } from "./adminWords";
import { CustomerLink } from "./CustomerLink";
import { ReasonForm } from "./ReasonForm";

/** Money one customer wants back: send it the way it came in and write that down, or put it back on the balance. */
export function PayoutToSendCard({ payout, ...words }: AdminWords & { payout: PayoutToSend }) {
  const router = useRouter();
  const [open, setOpen] = useUntilLeave<"send" | "refuse" | null>(null);
  const { lang, t } = words;
  const { id, business, code, amount, phone, askedByUs, createdAt, cameIn } = payout;
  const wallet = walletCopy[lang];
  const done = () => router.refresh();
  const choices = [
    { form: "send", label: t.payouts.send, look: "btn-black" },
    { form: "refuse", label: t.payouts.refuse, look: "btn-white" },
  ] as const;
  return (
    <section className="card stack gap-4 md:p-7" aria-label={`${business.name}, ${code}`}>
      <div className="row justify-between gap-x-6 gap-y-2">
        <h2 className="min-w-0 text-xl">
          <CustomerLink lang={lang} customer={business} />
        </h2>
        <strong className="num text-3xl">{formatMoney(lang, amount)}</strong>
      </div>
      <div className="row items-start gap-x-10 gap-y-4">
        <div className="min-w-0 flex-[1_1_280px]">
          <Facts
            rows={[
              { name: t.payouts.code, value: <span className="font-mono">{code}</span> },
              { name: t.customers.phone, value: phone },
              { name: t.payouts.askedAt, value: formatDateTime(lang, createdAt) },
              { name: t.payouts.askedBy, value: askedByUs ? t.payouts.us : t.payouts.them },
            ]}
          />
        </div>
        <div className="stack min-w-0 flex-[1_1_320px] gap-2">
          <h3 className="font-semibold">{t.payouts.cameIn}</h3>
          <p className="text-muted">{t.payouts.cameInText}</p>
          <ul>
            {cameIn.map((payment) => (
              <li key={payment.code} className="row justify-between gap-x-6 gap-y-1 border-t border-line py-3">
                <span className="min-w-0">
                  {wallet.methods[payment.method]}
                  {payment.settledAt && `, ${formatDate(lang, payment.settledAt)}`}
                  <span className="block font-mono text-sm break-all text-muted">{payment.supplierRef ?? payment.code}</span>
                </span>
                <strong>{formatMoney(lang, payment.amount)}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="row gap-2.5">
        {choices.map(({ form, label, look }) => (
          <button
            key={form}
            type="button"
            className={`btn ${look}`}
            aria-expanded={open === form}
            aria-label={`${label}: ${business.name}, ${code}`}
            onClick={() => setOpen(open === form ? null : form)}
          >
            {label}
          </button>
        ))}
      </div>
      {open === "send" && (
        <div className="well md:p-5">
          <PasswordForm
            {...words}
            submitLabel={t.payouts.sent}
            before={(isWrong) => (
              <>
                <p>{t.payouts.sendText}</p>
                <Field
                  label={t.payouts.fee}
                  name="fee"
                  inputMode="decimal"
                  autoComplete="off"
                  maxLength={12}
                  hint={t.payouts.feeHint}
                  problem={isWrong("fee") && t.amountProblem}
                />
                <Field
                  label={t.payouts.reference}
                  name="reference"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  maxLength={60}
                  hint={t.payouts.referenceHint}
                  problem={isWrong("reference") && t.payouts.referenceProblem}
                />
              </>
            )}
            action={(read) => sendPayoutAction({ id, fee: read("fee"), reference: read("reference"), password: read("password") })}
            onDone={done}
          />
        </div>
      )}
      {open === "refuse" && (
        <div className="well md:p-5">
          <ReasonForm
            {...words}
            label={t.payouts.reason}
            hint={t.payouts.reasonHint}
            submitLabel={t.payouts.refuse}
            action={(reason) => refusePayoutAction({ id, reason })}
            onDone={done}
          />
        </div>
      )}
    </section>
  );
}
