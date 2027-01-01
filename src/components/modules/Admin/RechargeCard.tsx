"use client";

import { useRouter } from "next/navigation";
import { acceptRechargeAction, closeRechargeAction } from "@/app/[lang]/admin/recharges/_action";
import { Facts } from "@/components/shared/Facts";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { walletCopy } from "@/copy/wallet";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { formatDateTime, formatMoney } from "@/lib/format";
import type { RechargeToCheck } from "@/types/admin.types";
import type { AdminWords } from "./adminWords";
import { CustomerLink } from "./CustomerLink";
import { ReasonForm } from "./ReasonForm";

/** One recharge that waits for us: compare it with the bank statement and add the money, or cancel it. A cancelled one can only still be added. */
export function RechargeCard({ recharge, ...words }: AdminWords & { recharge: RechargeToCheck }) {
  const router = useRouter();
  const [open, setOpen] = useUntilLeave<"accept" | "refuse" | null>(null);
  const { lang, t } = words;
  const { id, business, code, method, amount, paidAmount, supplierRef, createdAt, settledAt, status } = recharge;
  const isBank = method === "BANK";
  const wallet = walletCopy[lang];
  const done = () => router.refresh();
  const choices = [
    { form: "accept", label: t.recharges.accept, look: "btn-black" } as const,
    ...(status === "PENDING" ? [{ form: "refuse", label: t.recharges.refuse, look: "btn-white" } as const] : []),
  ];
  return (
    <section className="card stack gap-4 md:p-7" aria-label={`${business.name}, ${code}`}>
      <div className="row justify-between gap-x-6 gap-y-2">
        <h2 className="min-w-0 text-xl">
          <CustomerLink lang={lang} customer={business} />
        </h2>
        <strong className="num text-3xl">{formatMoney(lang, paidAmount ?? amount)}</strong>
      </div>
      <Facts
        rows={[
          ...(paidAmount
            ? [
                { name: t.recharges.asked, value: formatMoney(lang, amount) },
                { name: t.recharges.arrived, value: formatMoney(lang, paidAmount) },
              ]
            : []),
          { name: wallet.code, value: <span className="font-mono">{code}</span> },
          { name: wallet.paidBy, value: wallet.methods[method] },
          ...(supplierRef ? [{ name: t.recharges.reference, value: <span className="font-mono break-all">{supplierRef}</span> }] : []),
          { name: t.recharges.started, value: formatDateTime(lang, createdAt) },
        ]}
      />
      {settledAt && <p>{t.recharges.late.replace("{date}", formatDateTime(lang, settledAt))}</p>}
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
      {open === "accept" && (
        <div className="well md:p-5">
          <PasswordForm
            {...words}
            submitLabel={t.recharges.accept}
            before={(isWrong) =>
              isBank ? (
                <>
                  <Field
                    label={t.recharges.bankAmount}
                    name="amount"
                    inputMode="decimal"
                    autoComplete="off"
                    maxLength={12}
                    hint={t.recharges.bankAmountHint}
                    problem={isWrong("bank.amount") && t.amountProblem}
                  />
                  <Field
                    label={t.recharges.bankReference}
                    name="reference"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    maxLength={60}
                    hint={t.recharges.bankReferenceHint}
                    problem={isWrong("bank.reference") && t.recharges.bankReferenceProblem}
                  />
                </>
              ) : (
                <p>{t.recharges.acceptOther.replace("{amount}", formatMoney(lang, paidAmount ?? amount))}</p>
              )
            }
            action={(read) =>
              acceptRechargeAction({ id, bank: isBank ? { amount: read("amount"), reference: read("reference") } : null, password: read("password") })
            }
            onDone={done}
          />
        </div>
      )}
      {open === "refuse" && (
        <div className="well md:p-5">
          <ReasonForm
            {...words}
            label={t.recharges.reason}
            hint={t.recharges.reasonHint}
            submitLabel={t.recharges.refuse}
            action={(reason) => closeRechargeAction({ id, reason })}
            onDone={done}
          />
        </div>
      )}
    </section>
  );
}
