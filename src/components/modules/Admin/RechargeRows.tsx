import { StatusChip } from "@/components/modules/Wallet/StatusChip";
import { DataTable } from "@/components/shared/DataTable";
import { adminCopy } from "@/copy/admin";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatDateTime, formatMoney } from "@/lib/format";
import type { RechargeToCheck } from "@/types/admin.types";
import { CustomerLink } from "./CustomerLink";

/** Recharges one below the other, without anything to decide. */
export async function RechargeRows({ label, recharges }: { label: string; recharges: RechargeToCheck[] }) {
  const { lang, t } = await getCopy(adminCopy);
  const wallet = walletCopy[lang];
  return (
    <section className="card min-w-0">
      <DataTable
        label={label}
        columns={[
          { name: t.customer },
          { name: wallet.code },
          { name: wallet.date },
          { name: wallet.paidBy },
          { name: wallet.amount, end: true },
          { name: t.recharges.reference },
          { name: wallet.statusTitle },
        ]}
        rows={recharges.map(({ id, code, business, settledAt, createdAt, method, amount, paidAmount, supplierRef, status }) => ({
          id,
          cells: [
            <CustomerLink key="name" lang={lang} customer={business} />,
            <span key="code" className="font-mono text-sm">
              {code}
            </span>,
            formatDateTime(lang, settledAt ?? createdAt),
            wallet.methods[method],
            formatMoney(lang, paidAmount ?? amount),
            <span key="reference" className="font-mono text-sm break-all">
              {supplierRef ?? "-"}
            </span>,
            <StatusChip key="status" t={wallet} status={status} />,
          ],
        }))}
      />
    </section>
  );
}
