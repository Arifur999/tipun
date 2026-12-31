import { MessageList } from "@/components/modules/Overview/MessageList";
import { DataTable } from "@/components/shared/DataTable";
import { apiKeysCopy } from "@/copy/apiKeys";
import { getCopy } from "@/lib/copy";
import { formatMoney, formatMonth, formatNumber } from "@/lib/format";
import type { ApiKey, KeyReport as Report } from "@/types/apikey.types";

/** What one key did, so a software company can send its client a bill. A test key costs nothing, so it has no months. */
export async function KeyReport({ kind, report: { months, latest } }: { kind: ApiKey["kind"]; report: Report }) {
  const { lang, t } = await getCopy(apiKeysCopy);
  return (
    <div className="row items-start gap-5">
      {kind === "LIVE" && (
        <section className="card stack min-w-0 flex-[7_1_380px] gap-4 md:p-7">
          <div>
            <h2 className="t2">{t.report.months}</h2>
            <p className="text-muted">{t.report.monthsText}</p>
          </div>
          <DataTable
            label={t.report.months}
            columns={[{ name: t.report.month }, { name: "SMS", end: true }, { name: t.report.calls, end: true }, { name: t.report.spent, end: true }]}
            rows={months.map(({ month, sms, calls, spent }) => ({
              id: month,
              cells: [formatMonth(lang, month), formatNumber(lang, sms), formatNumber(lang, calls), formatMoney(lang, spent)],
            }))}
          />
        </section>
      )}
      <section className="card min-w-0 flex-[5_1_340px] md:p-7">
        <h2 className="t2 mb-3">{t.report.latest}</h2>
        {latest.length > 0 ? <MessageList messages={latest} /> : <p className="text-muted">{t.report.none}</p>}
      </section>
    </div>
  );
}
