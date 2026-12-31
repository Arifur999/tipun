import { DataTable } from "@/components/shared/DataTable";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { formatFineRate } from "@/lib/format";
import type { Rate } from "@/types/admin.types";
import type { Service } from "@/types/wallet.types";

export async function PriceTable({ title, rates }: { title: string; rates: (Rate & { service: Service })[] }) {
  const { lang, t: copy } = await getCopy(adminCopy);
  const t = copy.prices;
  return (
    <section className="card stack min-w-0 gap-3">
      <h2 className="t2">{title}</h2>
      <DataTable
        label={title}
        columns={[{ name: t.service }, { name: t.buy, end: true }, { name: t.sell, end: true }, { name: t.profit, end: true }]}
        rows={rates.map(({ service, buy, sell }) => ({
          id: service,
          cells: [
            t.services[service],
            Number(buy) ? formatFineRate(lang, Number(buy)) : t.unknown,
            formatFineRate(lang, Number(sell)),
            <strong key="profit">{Number(buy) ? formatFineRate(lang, Number(sell) - Number(buy)) : "-"}</strong>,
          ],
        }))}
      />
    </section>
  );
}
