import { DataTable } from "@/components/shared/DataTable";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { formatDate, formatMoney, formatNumber, formatShortTaka, formatWeekday } from "@/lib/format";
import type { AdminDay } from "@/types/admin.types";

/** The last seven days as bars, today in black, and the same numbers in a table. */
export async function WeekCard({ days, costUnknown }: { days: AdminDay[]; costUnknown: boolean }) {
  const { lang, t } = await getCopy(adminCopy);
  const bars = days.map(({ day, sales, profit }) => ({ day, value: Number(costUnknown ? sales : profit) }));
  const highest = Math.max(...bars.map(({ value }) => value), 1);
  const title = costUnknown ? t.today.weekSales : t.today.weekProfit;
  return (
    <section className="card stack min-w-0 flex-[7_1_380px] gap-5 md:p-7">
      <h2 className="t2">{title}</h2>
      <div aria-hidden="true" className="flex h-[190px] items-end gap-1.5 md:gap-3">
        {bars.map(({ day, value }, index) => (
          <div key={day} className="stack h-full min-w-0 flex-1 items-center justify-end gap-1 text-[13px]">
            <span className="num whitespace-nowrap">{formatShortTaka(lang, value)}</span>
            <span
              className={`w-full max-w-[52px] rounded-t-[6px] ${index === bars.length - 1 ? "bg-ink" : "bg-line-2"}`}
              style={{ height: `${(Math.max(value, 0) / highest) * 72}%`, minHeight: 3 }}
            />
            <span className="text-muted">{formatWeekday(lang, day)}</span>
          </div>
        ))}
      </div>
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
