"use client";

import Link from "next/link";
import { askPayoutForAction, cancelCampaignsAction, closeCustomerAction } from "@/app/[lang]/admin/customers/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import { POLICY } from "@/data/policy";
import { formatMoney, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import type { CustomerDetail } from "@/types/admin.types";
import { MAX_REASON } from "@/zod/admin.validation";
import type { AdminWords } from "./adminWords";

type RowProps = AdminWords & { customer: CustomerDetail };

/** Money in campaigns that were paused or stopped half way. Someone who cannot log in cannot get it out. */
export function CampaignsRow({ customer: { id, openCampaigns }, lang, t, errors }: RowProps) {
  return (
    <li className="row justify-between gap-x-6 gap-y-3 border-t border-line py-4 first:border-0 first:pt-0 last:pb-0">
      <div className="min-w-0 flex-[1_1_240px]">
        <h3 className="font-semibold">{t.leaving.campaigns.replace("{count}", formatNumber(lang, openCampaigns))}</h3>
        <p className="text-muted">{t.leaving.campaignsText}</p>
      </div>
      <ConfirmButton
        {...{ lang, errors }}
        label={t.leaving.cancel}
        sure={t.leaving.cancelSure}
        no={t.no}
        about={t.leaving.campaigns.replace("{count}", formatNumber(lang, openCampaigns))}
        action={cancelCampaignsAction.bind(null, { id })}
      />
    </li>
  );
}

/** Writes down that the customer wants money back, or shows the way to it once that is done. */
export function PayoutRow({ customer: { id, refundable, payout }, ...words }: RowProps) {
  const { lang, t } = words;
  if (payout)
    return (
      <li className="row justify-between gap-x-6 gap-y-3 border-t border-line py-4 first:border-0 first:pt-0 last:pb-0">
        <div className="min-w-0 flex-[1_1_240px]">
          <h3 className="font-semibold">{t.leaving.payout}</h3>
          <p className="text-muted">{t.leaving.payoutWaits.replace("{amount}", formatMoney(lang, payout.amount))}</p>
        </div>
        <Link href={localHref(lang, "/admin/payouts")} className="btn btn-black">
          {t.leaving.payoutSend}
        </Link>
      </li>
    );
  return (
    <SettingRow
      title={t.leaving.payout}
      text={t.leaving.payoutText.replace("{amount}", formatMoney(lang, refundable))}
      change={t.leaving.payoutOpen}
      close={t.close}
    >
      {(done) => (
        <PasswordForm
          {...words}
          submitLabel={t.leaving.payoutSave}
          before={(isWrong) => (
            <Field
              label={t.leaving.payoutAmount}
              name="amount"
              inputMode="decimal"
              autoComplete="off"
              maxLength={12}
              hint={t.leaving.payoutHint}
              problem={isWrong("amount") && t.amountProblem}
            />
          )}
          action={(read) => askPayoutForAction({ id, amount: read("amount"), password: read("password") })}
          onDone={() => done(t.leaving.payoutSaved)}
        />
      )}
    </SettingRow>
  );
}

/** For a customer who wrote that they want to leave */
export function CloseRow({ customer: { id }, ...words }: RowProps) {
  const { lang, t } = words;
  return (
    <SettingRow
      title={t.leaving.close}
      text={t.leaving.closeText.replace("{days}", formatNumber(lang, POLICY.reopenDays))}
      change={t.leaving.closeOpen}
      close={t.close}
    >
      {(done) => (
        <PasswordForm
          {...words}
          submitLabel={t.leaving.closeSubmit}
          before={(isWrong) => (
            <Field
              label={t.leaving.closeReason}
              name="reason"
              autoComplete="off"
              maxLength={MAX_REASON}
              hint={t.leaving.closeReasonHint}
              problem={isWrong("reason") && t.reasonProblem}
            />
          )}
          action={(read) => closeCustomerAction({ id, reason: read("reason"), password: read("password") })}
          onDone={() => done(t.leaving.closed)}
        />
      )}
    </SettingRow>
  );
}
