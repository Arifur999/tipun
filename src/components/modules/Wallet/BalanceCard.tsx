import Link from "next/link";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatMoney } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { walletService } from "@/services/wallet.services";

export async function BalanceCard() {
  const { lang, t } = await getCopy(walletCopy);
  const { balance } = await walletService.get();
  return (
    <section className="card ink on-dark stack min-w-0 flex-[5_1_300px] gap-2.5 md:p-7">
      <h2 className="font-sans text-[17px] font-medium">{t.balance}</h2>
      <strong className="num text-[clamp(2.6rem,2rem+2.4vw,3.75rem)] leading-[1.1] break-words">{formatMoney(lang, balance)}</strong>
      <div className="row mt-auto gap-2.5 pt-4">
        <Link href={localHref(lang, "/dashboard/recharge")} className="btn btn-white">
          {t.recharge}
        </Link>
        <Link href={localHref(lang, "/dashboard/balance")} className="btn btn-line">
          {t.seeAll}
        </Link>
      </div>
    </section>
  );
}
