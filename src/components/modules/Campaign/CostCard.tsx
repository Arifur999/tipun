import Link from "next/link";
import type { ReactNode } from "react";
import type { CampaignsCopy } from "@/copy/campaigns";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import { localHref, type Lang } from "@/lib/i18n";
import type { CampaignPrice } from "@/types/campaign.types";

interface CostCardProps {
  lang: Lang;
  t: CampaignsCopy["form"];
  /** The exact cost from the API. Without it the card shows our own estimate. */
  price: CampaignPrice | null;
  estimate: { people: number; parts: number; total: string; callTotal: string };
  balance: string;
  children: ReactNode;
}

export function CostCard({ lang, t, price, estimate, balance, children }: CostCardProps) {
  const count = (value: number) => formatNumber(lang, value);
  const { total, callTotal } = price ?? estimate;
  const hasCalls = Number(callTotal) > 0;
  const fee = Number(price?.fee ?? 0);
  const from = price?.minParts ?? estimate.parts;
  const to = price?.maxParts ?? estimate.parts;
  const missing = price ? Number(total) - Number(balance) : 0;
  const people = count(price?.people ?? estimate.people);
  const rows = [
    { name: t.smsFor.replace("{people}", people), value: formatMoney(lang, (Number(total) - Number(callTotal) - fee).toFixed(2)) },
    { name: t.each, value: from === to ? t.parts.replace("{count}", count(to)) : t.partsFromTo.replace("{from}", count(from)).replace("{to}", count(to)) },
    ...(hasCalls ? [{ name: t.callsFor.replace("{people}", people), value: formatMoney(lang, callTotal) }] : []),
    ...(fee > 0 ? [{ name: t.monthFee, value: formatMoney(lang, fee.toFixed(2)) }] : []),
    ...(price ? [{ name: t.startsAt, value: price.startAt ? formatDateTime(lang, price.startAt) : t.times.now }] : []),
    { name: t.balance, value: formatMoney(lang, balance) },
  ];
  return (
    <section className="card ink on-dark stack min-w-0 flex-[4_1_300px] gap-4 md:p-7">
      <h2 className="t2">{price ? t.most : t.about}</h2>
      <strong className="num text-[50px] leading-[1.1] break-words" aria-live="polite">
        {formatMoney(lang, total)}
      </strong>
      <dl>
        {rows.map((row) => (
          <div key={row.name} className="row justify-between gap-x-4 border-t border-line-ink py-3">
            <dt className="text-on-ink">{row.name}</dt>
            <dd className="num font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p>{price ? t.never : t.exactLater}</p>
      {price && hasCalls && <p>{t.neverCalled}</p>}
      {from !== to && <p className="text-on-ink">{t.whyMore}</p>}
      {price && price.stopped > 0 && <p className="text-on-ink">{t.stopped.replace("{count}", count(price.stopped))}</p>}
      {missing > 0 && (
        <div role="alert" className="on-light stack gap-3 rounded-well bg-mist p-4 text-text">
          <p>{t.missing.replace("{amount}", formatMoney(lang, missing.toFixed(2)))}</p>
          <Link href={localHref(lang, "/dashboard/recharge")} className="btn btn-black">
            {t.recharge}
          </Link>
        </div>
      )}
      {children}
    </section>
  );
}
