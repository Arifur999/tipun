import { DataTable } from "@/components/shared/DataTable";
import { DayBars } from "@/components/shared/DayBars";
import { overviewCopy } from "@/copy/overview";
import { getCopy } from "@/lib/copy";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";
import type { OverviewDay } from "@/types/overview.types";

/** What the last seven days cost, as bars and as numbers. Days without anything stay out of the numbers. */
export async function SpentWeek({ days }: { days: OverviewDay[] }) {
  const { lang, t } = await getCopy(overviewCopy);
  const busy = days.filter(({ sms, calls, spent }) => sms > 0 || calls > 0 || Number(spent) !== 0);
  return (
    <section className="card stack min-w-0 flex-[7_1_380px] gap-5 md:p-7">
      <h2 className="t2">{t.week.title}</h2>
      <DayBars lang={lang} bars={days.map(({ day, spent }) => ({ day, value: Number(spent) }))} />
      {busy.length === 0 && <p className="text-muted">{t.week.none}</p>}
      {busy.length > 0 && (
        <DataTable
          label={t.week.title}
          columns={[{ name: t.week.day }, { name: "SMS", end: true }, { name: t.week.calls, end: true }, { name: t.week.spent, end: true }]}
          rows={busy.toReversed().map(({ day, sms, calls, spent }) => ({
            id: day,
            cells: [formatDate(lang, day), formatNumber(lang, sms), formatNumber(lang, calls), formatMoney(lang, spent)],
          }))}
        />
      )}
    </section>
  );
}
