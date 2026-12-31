import { adminCopy } from "@/copy/admin";
import { RATES } from "@/data/rates";
import { getCopy } from "@/lib/copy";
import { formatRate } from "@/lib/format";
import type { Price } from "@/types/admin.types";

/** What the public pages say */
const SHOWN = { SMS: RATES.sms.everyone, BRAND_SMS: RATES.brandSms.everyone, CALL_MINUTE: RATES.callMinute.everyone };

/** The public pages are built with the prices in a file of the website. Warns when customers would read another price there than they pay. */
export async function PublicPrice({ prices }: { prices: Price[] }) {
  const wrong = prices
    .map(({ service, now, next }) => ({ service, shown: SHOWN[service], price: Number((next ?? now).sell) }))
    .filter(({ shown, price }) => shown !== price);
  if (wrong.length === 0) return null;
  const { lang, t } = await getCopy(adminCopy);
  return (
    <section className="card stack gap-1 border-2 border-ink">
      <h2 className="font-semibold">{t.prices.publicTitle}</h2>
      <ul>
        {wrong.map(({ service, shown, price }) => (
          <li key={service}>
            {t.prices.publicPrice
              .replace("{service}", t.prices.services[service])
              .replace("{shown}", formatRate(lang, shown))
              .replace("{price}", formatRate(lang, price))}
          </li>
        ))}
      </ul>
      <p className="break-words">{t.prices.publicText}</p>
    </section>
  );
}
