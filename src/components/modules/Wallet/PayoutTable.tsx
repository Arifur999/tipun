import { DataTable } from "@/components/shared/DataTable";
import { Pager } from "@/components/shared/Pager";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatDate, formatMoney } from "@/lib/format";
import { walletService } from "@/services/wallet.services";
import { PayoutChip } from "./PayoutChip";

/** What the customer asked back before. Nothing is shown to someone who never did. */
export async function PayoutTable({ page }: { page: number }) {
  const [{ lang, t }, payouts] = await Promise.all([getCopy(walletCopy), walletService.payouts(page)]);
  if (payouts.total === 0) return null;
  return (
    <section className="card min-w-0">
      <h2 className="t2 mb-2">{t.payouts.past}</h2>
      <DataTable
        label={t.payouts.past}
        columns={[{ name: t.date }, { name: t.amount, end: true }, { name: t.payouts.fee, end: true }, { name: t.statusTitle }, { name: t.payouts.note }]}
        rows={payouts.items.map(({ id, createdAt, amount, fee, status, reference, reason }) => ({
          id,
          cells: [
            formatDate(lang, createdAt),
            formatMoney(lang, amount),
            fee ? formatMoney(lang, fee) : "-",
            <PayoutChip key="status" t={t} status={status} />,
            <span key="note" className="break-words">
              {reason ?? reference ?? "-"}
            </span>,
          ],
        }))}
      />
      <Pager path="/dashboard/balance/payouts" page={payouts.page} totalPage={payouts.totalPage} />
    </section>
  );
}
