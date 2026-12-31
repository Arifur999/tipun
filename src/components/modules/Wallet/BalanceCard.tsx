import Link from "next/link";
import { securityCopy } from "@/copy/security";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatMoney } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import type { Safety } from "@/types/security.types";

/** What is left, and how much of the daily limit is used up. */
export async function BalanceCard({ balance, safety: { dailyLimit, spentToday } }: { balance: string; safety: Safety }) {
  const [{ lang, t }, security] = await Promise.all([getCopy(walletCopy), getCopy(securityCopy)]);
  const spent = formatMoney(lang, spentToday);
  const { limit } = security.t;
  return (
    <section className="card ink on-dark stack min-w-0 flex-[5_1_300px] gap-2.5 md:p-7">
      <h2 className="font-sans text-[17px] font-medium">{t.balance}</h2>
      <strong className="num text-[clamp(2.6rem,2rem+2.4vw,3.75rem)] leading-[1.1] break-words">{formatMoney(lang, balance)}</strong>
      <p>{dailyLimit ? limit.of.replace("{spent}", spent).replace("{limit}", formatMoney(lang, dailyLimit)) : limit.spent.replace("{spent}", spent)}</p>
      {dailyLimit && (
        <div aria-hidden="true" className="h-2.5 overflow-hidden rounded-full bg-ink-2">
          <div className="h-full bg-paper" style={{ width: `${Math.min(100, (Number(spentToday) / Number(dailyLimit)) * 100)}%` }} />
        </div>
      )}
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
