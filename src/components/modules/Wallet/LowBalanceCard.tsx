"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { setLowBalanceAction } from "@/app/[lang]/dashboard/recharge/_action";
import { Field } from "@/components/shared/Field";
import type { ErrorsCopy } from "@/copy/errors";
import type { WalletCopy } from "@/copy/wallet";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { failureText } from "@/lib/failureText";
import { formatMoney, formatTaka } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { MAX_LOW_BALANCE, readAmount } from "@/zod/wallet.validation";

interface LowBalanceCardProps {
  lang: Lang;
  t: WalletCopy;
  errors: ErrorsCopy;
  balance: string;
  lowBalance: string | null;
}

/** Below which balance the owner wants an SMS. */
export function LowBalanceCard({ lang, t, errors, balance, lowBalance }: LowBalanceCardProps) {
  const router = useRouter();
  const [said, setSaid] = useUntilLeave("");
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const amount = String(new FormData(event.currentTarget).get("amount") ?? "");
    setSaid("");
    submit(
      () => setLowBalanceAction({ amount }),
      () => {
        const below = Number(readAmount(amount));
        const saved = Number(balance) < below ? t.low.savedBelow : t.low.saved;
        setSaid(amount.trim() ? saved.replace("{amount}", formatMoney(lang, String(below))) : t.low.off);
        router.refresh();
      },
    );
  };

  return (
    <section className="card stack gap-4 md:p-7">
      <div>
        <h2 className="t2">{t.low.title}</h2>
        <p className="max-w-[70ch] text-muted">{t.low.text}</p>
      </div>
      <form ref={form} method="post" onSubmit={save} noValidate className="row items-start gap-3">
        <div className="min-w-0 flex-[0_1_300px]">
          <Field
            label={t.low.label}
            name="amount"
            inputMode="numeric"
            autoComplete="off"
            maxLength={12}
            defaultValue={lowBalance ? String(Number(lowBalance)) : ""}
            hint={t.low.hint}
            problem={isWrong("amount") && t.low.problem.replace("{max}", formatTaka(lang, MAX_LOW_BALANCE))}
          />
        </div>
        <button type="submit" className="btn btn-white md:mt-8" aria-disabled={pending}>
          {t.low.save}
        </button>
      </form>
      {failure && !failure.fields?.length && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <p role="status" className="font-medium empty:sr-only">
        {said}
      </p>
    </section>
  );
}
