"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { cancelRechargeAction, pressTestButtonAction } from "@/app/[lang]/dashboard/recharge/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import type { ErrorsCopy } from "@/copy/errors";
import type { WalletCopy } from "@/copy/wallet";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import type { RechargeDetail } from "@/types/wallet.types";

/** The button that fits the recharge: print the receipt, look again or cancel it, or the two test buttons. */
export function RechargeNext({ lang, t, errors, recharge }: { lang: Lang; t: WalletCopy; errors: ErrorsCopy; recharge: RechargeDetail }) {
  const router = useRouter();
  const [looking, startLooking] = useTransition();
  const { pending, failure, submit } = useSubmit();
  const press = (state: "PAID" | "CANCELLED") =>
    submit(
      () => pressTestButtonAction({ id: recharge.id, state }),
      () => router.refresh(),
    );

  if (recharge.testPayment)
    return (
      <section className="card stack w-full gap-3 md:p-7">
        <h2 className="t2">{t.test.title}</h2>
        <p className="text-muted">{t.test.text}</p>
        {failure && (
          <p role="alert" className="font-medium">
            {failureText(lang, errors, failure)}
          </p>
        )}
        <div className="row gap-3">
          <button type="button" className="btn btn-black" aria-disabled={pending} onClick={() => press("PAID")}>
            {t.test.pay}
          </button>
          <button type="button" className="btn btn-white" aria-disabled={pending} onClick={() => press("CANCELLED")}>
            {t.test.cancel}
          </button>
        </div>
      </section>
    );

  if (recharge.status === "PAID")
    return (
      <button type="button" className="btn btn-black" onClick={() => window.print()}>
        {t.print}
      </button>
    );

  if (recharge.status === "PENDING")
    return (
      <>
        <button type="button" className="btn btn-black" aria-disabled={looking} onClick={() => !looking && startLooking(() => router.refresh())}>
          {t.checkAgain}
        </button>
        {!recharge.paidAmount && (
          <ConfirmButton {...{ lang, errors }} label={t.cancel} sure={t.cancelSure} no={t.no} action={cancelRechargeAction.bind(null, { id: recharge.id })} />
        )}
      </>
    );

  return null;
}
