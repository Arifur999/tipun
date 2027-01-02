import type { Metadata } from "next";
import Link from "next/link";
import { KycNotice } from "@/components/modules/Kyc/KycNotice";
import { LowBalanceCard } from "@/components/modules/Wallet/LowBalanceCard";
import { MonthFeeNotice } from "@/components/modules/Wallet/MonthFeeNotice";
import { PriceNotice } from "@/components/modules/Wallet/PriceNotice";
import { RechargeForm } from "@/components/modules/Wallet/RechargeForm";
import { RechargeTable } from "@/components/modules/Wallet/RechargeTable";
import { readPage } from "@/components/shared/Pager";
import { errorsCopy } from "@/copy/errors";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatMoney } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { isOwner, requireMe } from "@/lib/session";
import { walletService } from "@/services/wallet.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(walletCopy);
  return { title: t.title };
}

export default async function RechargePage({ searchParams }: PageProps<"/[lang]/dashboard/recharge">) {
  const me = await requireMe();
  const { lang, t } = await getCopy(walletCopy);
  const [wallet, { page }] = await Promise.all([walletService.get(), searchParams]);
  return (
    <div className="stack gap-5">
      <div className="row justify-between gap-4">
        <div>
          <h1 className="t1">{t.title}</h1>
          <p className="text-muted">{t.balanceNow.replace("{amount}", formatMoney(lang, wallet.balance))}</p>
        </div>
        <Link href={localHref(lang, "/dashboard/balance")} className="btn btn-white">
          {t.seeAll}
        </Link>
      </div>
      <KycNotice me={me} />
      <MonthFeeNotice />
      <PriceNotice senderName={me.business?.senderName ?? null} />
      {me.business?.level !== "STARTER" && <RechargeForm lang={lang} t={t} errors={errorsCopy[lang]} wallet={wallet} />}
      {isOwner(me) && <LowBalanceCard lang={lang} t={t} errors={errorsCopy[lang]} balance={wallet.balance} lowBalance={wallet.lowBalance} />}
      <RechargeTable page={readPage(page)} />
    </div>
  );
}
