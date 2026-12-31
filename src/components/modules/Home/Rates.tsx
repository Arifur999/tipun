import Link from "next/link";
import { homeCopy } from "@/copy/home";
import { RATES } from "@/data/rates";
import { getCopy } from "@/lib/copy";
import { formatRate } from "@/lib/format";
import { localHref } from "@/lib/i18n";

/** Three prices printed on postage stamps. */
export async function Rates() {
  const { lang, t: copy } = await getCopy(homeCopy);
  const t = copy.rates;
  const stamps = [
    { ...t.sms, price: RATES.sms.everyone, color: "bg-text text-paper" },
    { ...t.call, price: RATES.callMinute.everyone, color: "bg-[#5a5a5a] text-paper" },
    { ...t.brand, price: RATES.brandSms.everyone, color: "bg-[#e9e9e9] text-text" },
  ];
  return (
    <section className="section on-dark bg-text text-paper">
      <div className="wrap stack gap-10">
        <div className="row items-end justify-between gap-x-12 gap-y-4">
          <h2 className="d2 flex-[1_1_420px]">{t.title}</h2>
          <Link className="btn btn-big btn-white" href={localHref(lang, "/pricing")}>
            {t.button}
          </Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-7">
          {stamps.map((stamp) => (
            <div key={stamp.name} className="stamp">
              <div className={stamp.color}>
                <h3 className="font-sans text-xl font-semibold">{stamp.name}</h3>
                <b className="stamp-price">{formatRate(lang, stamp.price)}</b>
                <span>{stamp.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
