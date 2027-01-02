import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatMoney } from "@/lib/format";
import { walletService } from "@/services/wallet.services";

/** Only for a customer we agreed on a monthly fee with: how much it is and when it is taken next. */
export async function MonthFeeNotice() {
  const { monthFee } = await walletService.get();
  if (!monthFee) return null;
  const { lang, t } = await getCopy(walletCopy);
  return (
    <section className="card">
      <h2 className="font-semibold">{t.monthFee.title.replace("{amount}", formatMoney(lang, monthFee.amount))}</h2>
      <p>{monthFee.taken ? t.monthFee.taken : t.monthFee.due}</p>
    </section>
  );
}
