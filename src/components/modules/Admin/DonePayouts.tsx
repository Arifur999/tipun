import { PayoutChip } from "@/components/modules/Wallet/PayoutChip";
import { DataTable } from "@/components/shared/DataTable";
import { adminCopy } from "@/copy/admin";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatDateTime, formatMoney } from "@/lib/format";
import type { PayoutToSend } from "@/types/admin.types";
import { CustomerLink } from "./CustomerLink";

export async function DonePayouts({ payouts }: { payouts: PayoutToSend[] }) {
  const { lang, t } = await getCopy(adminCopy);
  const wallet = walletCopy[lang];
  return (
    <section className="card min-w-0">
      <DataTable
        label={t.payouts.tabs.done}
        columns={[
          { name: t.customer },
          { name: wallet.date },
          { name: wallet.amount, end: true },
          { name: wallet.payouts.fee, end: true },
          { name: wallet.payouts.note },
          { name: wallet.statusTitle },
        ]}
        rows={payouts.map(({ id, business, settledAt, createdAt, amount, fee, reference, reason, status }) => ({
          id,
          cells: [
            <CustomerLink key="name" lang={lang} customer={business} />,
            formatDateTime(lang, settledAt ?? createdAt),
            formatMoney(lang, amount),
            fee ? formatMoney(lang, fee) : "-",
            <span key="note" className="break-words">
              {reason ?? reference ?? "-"}
            </span>,
            <PayoutChip key="status" t={wallet} status={status} />,
          ],
        }))}
      />
    </section>
  );
}
