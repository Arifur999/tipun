import { DataTable } from "@/components/shared/DataTable";
import { DayBars } from "@/components/shared/DayBars";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";
import type { AdminDay } from "@/types/admin.types";

/** The last seven days as bars, today in black, and the same numbers in a table. */
export async function WeekCard({ days, costUnknown }: { days: AdminDay[]; costUnknown: boolean }) {
  const { lang, t } = await getCopy(adminCopy);
  const title = costUnknown ? t.today.weekSales : t.today.weekProfit;
  return (
    <section className="card stack min-w-0 flex-[7_1_380px] gap-5 md:p-7">
      <h2 className="t2">{title}</h2>
      <DayBars lang={lang} bars={days.map(({ day, sales, profit }) => ({ day, value: Number(costUnknown ? sales : profit) }))} />
      <DataTable
        label={title}
        columns={[
          { name: t.today.day },
          { name: "SMS", end: true },
          { name: t.today.calls, end: true },
          { name: t.today.sales, end: true },
          ...(costUnknown
            ? []
            : [
                { name: t.today.cost, end: true },
                { name: t.today.dayProfit, end: true },
              ]),
        ]}
        rows={days.toReversed().map(({ day, sms, calls, sales, cost, profit }) => ({
          id: day,
          cells: [
            formatDate(lang, day),
            formatNumber(lang, sms),
            formatNumber(lang, calls),
            formatMoney(lang, sales),
            ...(costUnknown ? [] : [formatMoney(lang, cost), <strong key="profit">{formatMoney(lang, profit)}</strong>]),
          ],
        }))}
      />
    </section>
  );
}
