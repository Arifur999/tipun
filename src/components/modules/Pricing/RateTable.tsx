import type { PricingCopy } from "@/copy/pricing";
import { RATES } from "@/data/rates";
import { formatRate, formatTaka } from "@/lib/format";
import type { Lang } from "@/lib/i18n";

export function RateTable({ lang, t }: { lang: Lang; t: PricingCopy["table"] }) {
  const rows = [
    { name: t.sms, everyone: formatRate(lang, RATES.sms.everyone), company: formatRate(lang, RATES.sms.company), volume: formatRate(lang, RATES.sms.volume) },
    { name: t.brandSms, everyone: formatRate(lang, RATES.brandSms.everyone), company: formatRate(lang, RATES.brandSms.company), volume: t.byAgreement },
    { name: t.callMinute, everyone: formatRate(lang, RATES.callMinute.everyone), company: formatRate(lang, RATES.callMinute.company), volume: t.byAgreement },
    { name: t.area, everyone: t.byOrder, company: t.byOrder, volume: t.byOrder },
    {
      name: t.monthly,
      everyone: formatTaka(lang, RATES.monthly.everyone),
      company: formatTaka(lang, RATES.monthly.company),
      volume: formatTaka(lang, RATES.monthly.volume),
    },
  ];
  return (
    <section className="card md:p-10">
      <h2 className="t2 mb-4 text-[26px]" id="rates">
        {t.title}
      </h2>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-labelledby="rates">
        <table className="tbl min-w-[470px] text-[15px] md:text-lg">
          <thead>
            <tr>
              <th scope="col" className="w-[34%]">
                {t.service}
              </th>
              <th scope="col" className="end">
                {t.everyone}
              </th>
              <th scope="col" className="end">
                {t.company}
              </th>
              <th scope="col" className="end">
                {t.volume}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td className="end">{row.everyone}</td>
                <td className="end">{row.company}</td>
                <td className="end">{row.volume}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-base text-muted">{t.note}</p>
    </section>
  );
}
