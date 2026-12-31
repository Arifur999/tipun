import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatDate, formatMoney } from "@/lib/format";
import { walletService } from "@/services/wallet.services";

/** Says so before the price of an SMS changes. */
export async function PriceNotice() {
  const { prices, nextPrice } = await walletService.get();
  if (!nextPrice || nextPrice.sms === prices.sms) return null;
  const { lang, t } = await getCopy(walletCopy);
  return (
    <p className="card">
      {t.nextPrice
        .replace("{date}", formatDate(lang, nextPrice.from))
        .replace("{price}", formatMoney(lang, nextPrice.sms))
        .replace("{now}", formatMoney(lang, prices.sms))}
    </p>
  );
}
