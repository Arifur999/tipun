"use client";

import { suspendAction, turnOffCustomerAppAction } from "@/app/[lang]/admin/customers/_action";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import type { CustomerDetail } from "@/types/admin.types";
import type { AdminWords } from "./adminWords";
import { BalanceRow } from "./BalanceRow";
import { EmailRow, NameRow, PhoneRow } from "./IdentityRows";
import { CampaignsRow, CloseRow, PayoutRow } from "./LeavingRows";
import { LinksRow } from "./LinksRow";
import { OwnPricesRow } from "./OwnPricesRow";
import { ReasonForm } from "./ReasonForm";
import { SenderRow } from "./SenderRow";

/** What a Super Admin can change for one customer. */
export function CustomerChanges({ customer, ...words }: AdminWords & { customer: CustomerDetail }) {
  const { t } = words;
  const { id, owner, level, sender, suspendedAt, closedAt, erasedAt, refundable, payout, openCampaigns, knownLinks } = customer;
  const hasMoneyBack = payout !== null || Number(refundable) > 0;
  // A late payment is the only thing that can still be settled for someone whose data is gone
  if (erasedAt && !hasMoneyBack) return null;
  return (
    <section className="card stack min-w-0 flex-[6_1_380px] gap-4 md:p-7">
      {/* A row is gone once its work is done, and the button in it with it */}
      <FocusOnChange value={`${openCampaigns} ${payout !== null} ${owner.appOn} ${knownLinks.length}`} onlyWhenLost>
        <h2 className="t2" data-focus tabIndex={-1}>
          {t.customers.changes}
        </h2>
        <ul>
          {!erasedAt && <BalanceRow {...words} customer={customer} />}
          {!erasedAt && <OwnPricesRow {...words} customer={customer} />}
          {(level === "FULL" || sender.on) && <SenderRow {...words} customer={customer} />}
          {openCampaigns > 0 && <CampaignsRow {...words} customer={customer} />}
          {knownLinks.length > 0 && <LinksRow {...words} id={id} links={knownLinks} />}
          {hasMoneyBack && <PayoutRow {...words} customer={customer} />}
          {!suspendedAt && <NameRow {...words} customer={customer} />}
          {!suspendedAt && <EmailRow {...words} customer={customer} />}
          {!suspendedAt && <PhoneRow {...words} customer={customer} />}
          {owner.appOn && (
            <SettingRow title={t.appOff.title} text={t.appOff.text} change={t.appOff.open} close={t.close}>
              {(done) => (
                <PasswordForm
                  {...words}
                  submitLabel={t.appOff.submit}
                  action={(read) => turnOffCustomerAppAction({ id, password: read("password") })}
                  onDone={() => done(t.appOff.done)}
                />
              )}
            </SettingRow>
          )}
          {!suspendedAt && <CloseRow {...words} customer={customer} />}
          {(!suspendedAt || (closedAt && !erasedAt)) && (
            <SettingRow
              title={closedAt ? t.suspend.leftTitle : t.suspend.title}
              text={closedAt ? t.suspend.leftText : t.suspend.text}
              change={t.suspend.open}
              close={t.close}
            >
              {(done) => (
                <ReasonForm
                  {...words}
                  label={t.suspend.reason}
                  hint={t.suspend.reasonHint}
                  submitLabel={t.suspend.submit}
                  action={(reason) => suspendAction({ id, reason })}
                  onDone={() => done(t.suspend.isTitle)}
                />
              )}
            </SettingRow>
          )}
        </ul>
      </FocusOnChange>
    </section>
  );
}
