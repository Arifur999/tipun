import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatDate, formatMoney } from "@/lib/format";
import { walletService } from "@/services/wallet.services";
import { SERVICES } from "@/types/wallet.types";

/** Says so before a price changes. `senderName` tells whether SMS under their own name concern this customer. */
export async function PriceNotice({ senderName }: { senderName: string | null }) {
  const { prices } = await walletService.get();
  const changes = SERVICES.filter((service) => service !== "BRAND_SMS" || senderName).flatMap((service) => {
    const { now, next } = prices[service];
    return next ? [{ service, now, ...next }] : [];
  });
  const [first] = changes;
  if (!first) return null;
  const { lang, t } = await getCopy(walletCopy);
  return (
    <section className="card">
      <h2 className="font-semibold">{t.nextPrices.title.replace("{date}", formatDate(lang, first.from))}</h2>
      <ul>
        {changes.map(({ service, now, price }) => (
          <li key={service}>
            {t.nextPrices.line.replace("{service}", t.services[service]).replace("{price}", formatMoney(lang, price)).replace("{now}", formatMoney(lang, now))}
          </li>
        ))}
      </ul>
    </section>
  );
}
