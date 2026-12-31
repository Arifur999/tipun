import { DataTable } from "@/components/shared/DataTable";
import { Pager } from "@/components/shared/Pager";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatDateTime, formatMoney } from "@/lib/format";
import { walletService } from "@/services/wallet.services";

/** Every change of the balance, newest first. */
export async function EntryTable({ page }: { page: number }) {
  const { lang, t } = await getCopy(walletCopy);
  const entries = await walletService.entries(page);
  if (entries.items.length === 0) return <p className="card text-muted">{t.entries.none}</p>;
  return (
    <section className="card min-w-0">
      <DataTable
        label={t.entries.title}
        columns={[{ name: t.date }, { name: t.entries.what }, { name: t.amount, end: true }, { name: t.entries.after, end: true }]}
        rows={entries.items.map(({ id, createdAt, kind, amount, balanceAfter }) => ({
          id,
          cells: [
            formatDateTime(lang, createdAt),
            t.entries.kinds[kind],
            <strong key="amount">
              {Number(amount) > 0 && "+"}
              {formatMoney(lang, amount)}
            </strong>,
            formatMoney(lang, balanceAfter),
          ],
        }))}
      />
      <Pager path="/dashboard/balance" page={entries.page} totalPage={entries.totalPage} />
    </section>
  );
}
