import Link from "next/link";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { formatMoney, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import type { AdminDay } from "@/types/admin.types";

/** What is left of today's sales. Until the buying price is filled in, only the sales are known. */
export async function MoneyToday({ today, costUnknown }: { today: AdminDay; costUnknown: boolean }) {
  const { lang, t } = await getCopy(adminCopy);
  const sales = Number(today.sales);
  const percent = sales > 0 ? formatNumber(lang, (Number(today.profit) / sales) * 100) : null;
  return (
    <section className="card ink on-dark stack min-w-0 flex-[5_1_300px] gap-2.5 md:p-7">
      <h2 className="font-sans text-[17px] font-medium">{costUnknown ? t.today.salesToday : t.today.profit}</h2>
      <strong className="num text-[clamp(2.6rem,2rem+2.4vw,3.75rem)] leading-[1.1] break-words">
        {formatMoney(lang, costUnknown ? today.sales : today.profit)}
      </strong>
      {costUnknown ? (
        <div className="stack mt-auto items-start gap-4 pt-2">
          <p className="text-on-ink">{t.today.costUnknown}</p>
          <Link href={localHref(lang, "/admin/prices")} className="btn btn-white">
            {t.today.setCost}
          </Link>
        </div>
      ) : (
        <>
          {percent && <p className="text-on-ink">{t.today.share.replace("{percent}", percent)}</p>}
          <dl className="row mt-auto gap-x-10 gap-y-3 pt-4">
            {[
              { name: t.today.sales, value: today.sales },
              { name: t.today.cost, value: today.cost },
            ].map((fact) => (
              <div key={fact.name}>
                <dt className="text-on-ink">{fact.name}</dt>
                <dd className="num text-2xl">{formatMoney(lang, fact.value)}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </section>
  );
}
