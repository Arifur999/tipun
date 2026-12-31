"use client";

import Link from "next/link";
import { useState } from "react";
import type { PricingCopy } from "@/copy/pricing";
import { estimateMonth } from "@/lib/estimate";
import { formatNumber, formatTaka } from "@/lib/format";
import { localHref, type Lang } from "@/lib/i18n";

/** Two sliders and the monthly cost they add up to. */
export function Calculator({ lang, t }: { lang: Lang; t: PricingCopy["calculator"] }) {
  const [sms, setSms] = useState(10_000);
  const [calls, setCalls] = useState(2_000);
  const month = estimateMonth(sms, calls);
  const smsText = formatNumber(lang, sms) + t.unit;
  const callText = formatNumber(lang, calls) + t.unit;

  return (
    <section className="row items-stretch gap-6">
      <div className="card stack min-w-0 flex-[7_1_460px] gap-5 md:p-10">
        <h2 className="t2 text-[26px]">{t.title}</h2>
        <label className="field text-[17px]">
          <span>
            {t.sms}: <span className="num">{smsText}</span>
          </span>
          <input
            type="range"
            min="0"
            max="100000"
            step="1000"
            value={sms}
            aria-label={t.sms}
            aria-valuetext={smsText}
            onChange={(e) => setSms(e.target.valueAsNumber)}
          />
        </label>
        <label className="field text-[17px]">
          <span>
            {t.calls}: <span className="num">{callText}</span>
          </span>
          <input
            type="range"
            min="0"
            max="20000"
            step="500"
            value={calls}
            aria-label={t.calls}
            aria-valuetext={callText}
            onChange={(e) => setCalls(e.target.valueAsNumber)}
          />
        </label>
        <p className="text-base text-muted">{t.note}</p>
      </div>
      <div className="ink on-dark stack flex-[5_1_320px] justify-center gap-3.5 rounded-card px-5 py-8 md:p-10">
        <div className="stack gap-3.5" role="status">
          <span className="text-[19px]">{t.total}</span>
          <strong className="num font-head text-[clamp(2.6rem,2rem+2.4vw,4rem)] leading-[1.1] font-bold">{formatTaka(lang, month.total)}</strong>
          <span>
            {t.smsPart} {formatTaka(lang, month.sms)} + {t.callPart} {formatTaka(lang, month.calls)}
          </span>
        </div>
        <Link className="btn btn-big btn-white mt-2.5 self-start" href={localHref(lang, "/signup")}>
          {t.button}
        </Link>
      </div>
    </section>
  );
}
