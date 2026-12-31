import type { WalletCopy } from "@/copy/wallet";
import { formatDateTime, formatMoney } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { RechargeDetail } from "@/types/wallet.types";
import { StatusChip } from "./StatusChip";

export function Receipt({ lang, t, recharge, customer }: { lang: Lang; t: WalletCopy; recharge: RechargeDetail; customer: string }) {
  const added = recharge.status === "PAID" && recharge.paidAmount;
  const rows = [
    ...(added ? [{ name: t.asked, value: formatMoney(lang, recharge.amount) }] : []),
    { name: t.code, value: <span className="font-mono">{recharge.code}</span> },
    { name: t.customer, value: customer },
    { name: t.date, value: formatDateTime(lang, recharge.settledAt ?? recharge.createdAt) },
    { name: t.paidBy, value: t.methods[recharge.method] },
    { name: t.statusTitle, value: <StatusChip t={t} status={recharge.status} /> },
  ];
  return (
    <section className="card md:p-7" aria-label={t.details}>
      <p className="text-muted">{t.amount}</p>
      <strong className="num text-[44px] leading-tight">{formatMoney(lang, added || recharge.amount)}</strong>
      <dl className="mt-3">
        {rows.map((row) => (
          <div key={row.name} className="row justify-between gap-x-6 border-t border-line py-3">
            <dt className="text-muted">{row.name}</dt>
            <dd className="min-w-0 font-medium break-words">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
