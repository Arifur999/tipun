"use client";

import { useRouter } from "next/navigation";
import { askPayoutAction } from "@/app/[lang]/dashboard/balance/payouts/_action";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import type { ErrorsCopy } from "@/copy/errors";
import type { PasswordWords } from "@/copy/password";
import type { WalletCopy } from "@/copy/wallet";
import type { Lang } from "@/lib/i18n";

interface PayoutFormProps {
  lang: Lang;
  t: WalletCopy["payouts"];
  password: PasswordWords;
  errors: ErrorsCopy;
}

export function PayoutForm({ lang, t, password, errors }: PayoutFormProps) {
  const router = useRouter();
  return (
    <PasswordForm
      {...{ lang, errors }}
      t={password}
      submitLabel={t.ask}
      before={(isWrong) => (
        <Field
          label={t.amount}
          name="amount"
          inputMode="decimal"
          autoComplete="off"
          maxLength={12}
          hint={t.amountHint}
          problem={isWrong("amount") && t.amountProblem}
        />
      )}
      action={(read) => askPayoutAction({ amount: read("amount"), password: read("password") })}
      onDone={() => router.refresh()}
    />
  );
}
