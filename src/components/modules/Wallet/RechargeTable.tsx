import Link from "next/link";
import { DataTable } from "@/components/shared/DataTable";
import { Pager } from "@/components/shared/Pager";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatDate, formatMoney } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { walletService } from "@/services/wallet.services";
import { StatusChip } from "./StatusChip";

export async function RechargeTable({ page }: { page: number }) {
  const { lang, t } = await getCopy(walletCopy);
  const recharges = await walletService.recharges(page);
  const rows = recharges.items.map(({ id, createdAt, method, amount, paidAmount, status }) => {
    const date = formatDate(lang, createdAt);
    const money = formatMoney(lang, status === "PAID" && paidAmount ? paidAmount : amount);
    return {
      id,
      cells: [
        date,
        t.methods[method],
        money,
        <StatusChip key="status" t={t} status={status} />,
        <Link
          key="open"
          href={localHref(lang, `/dashboard/recharge/${id}`)}
          className="btn btn-white"
          prefetch={false}
          aria-label={`${t.open[status]}, ${date}, ${money}`}
        >
          {t.open[status]}
        </Link>,
      ],
    };
  });
  return (
    <section className="card min-w-0">
      <h2 className="t2 mb-2">{t.past}</h2>
      {recharges.total === 0 ? (
        <p className="text-muted">{t.noPast}</p>
      ) : (
        <DataTable
          label={t.past}
          columns={[{ name: t.date }, { name: t.paidBy }, { name: t.amount, end: true }, { name: t.statusTitle }, { name: t.details }]}
          rows={rows}
        />
      )}
      <Pager path="/dashboard/recharge" page={recharges.page} totalPage={recharges.totalPage} />
    </section>
  );
}
