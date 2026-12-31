"use client";

import { suspendAction, turnOffCustomerAppAction } from "@/app/[lang]/admin/customers/_action";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { SettingRow } from "@/components/shared/SettingRow";
import type { CustomerDetail } from "@/types/admin.types";
import type { AdminWords } from "./adminWords";
import { BalanceRow } from "./BalanceRow";
import { OwnPricesRow } from "./OwnPricesRow";
import { ReasonForm } from "./ReasonForm";
import { SenderRow } from "./SenderRow";

/** What a Super Admin can change for one customer. */
export function CustomerChanges({ customer, ...words }: AdminWords & { customer: CustomerDetail }) {
  const { t } = words;
  const { id, owner, level, sender, suspendedAt } = customer;
  return (
    <section className="card stack min-w-0 flex-[6_1_380px] gap-4 md:p-7">
      <h2 className="t2">{t.customers.changes}</h2>
      <ul>
        <BalanceRow {...words} customer={customer} />
        <OwnPricesRow {...words} customer={customer} />
        {(level === "FULL" || sender.on) && <SenderRow {...words} customer={customer} />}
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
        {!suspendedAt && (
          <SettingRow title={t.suspend.title} text={t.suspend.text} change={t.suspend.open} close={t.close}>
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
    </section>
  );
}
