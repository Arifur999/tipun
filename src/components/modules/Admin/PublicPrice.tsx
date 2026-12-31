import { adminCopy } from "@/copy/admin";
import { RATES } from "@/data/rates";
import { getCopy } from "@/lib/copy";
import { formatRate } from "@/lib/format";
import type { Price } from "@/types/admin.types";

/** The public pages are built with the prices in a file of the website. Warns when customers would read another price there than they pay. */
export async function PublicPrice({ prices }: { prices: Price[] }) {
  const sms = prices.find(({ service }) => service === "SMS");
  const shown = RATES.sms.everyone;
  const price = Number(sms?.next?.sell ?? sms?.now.sell);
  if (!sms || price === shown) return null;
  const { lang, t } = await getCopy(adminCopy);
  return (
    <section className="card stack gap-1 border-2 border-ink">
      <h2 className="font-semibold">{t.prices.publicTitle}</h2>
      <p className="break-words">{t.prices.publicText.replace("{shown}", formatRate(lang, shown)).replace("{price}", formatRate(lang, price))}</p>
    </section>
  );
}
