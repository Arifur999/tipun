import type { Metadata } from "next";
import Link from "next/link";
import { BankDetails } from "@/components/modules/Wallet/BankDetails";
import { Receipt } from "@/components/modules/Wallet/Receipt";
import { RechargeNext } from "@/components/modules/Wallet/RechargeNext";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { errorsCopy } from "@/copy/errors";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatDate, formatMoney } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { orNotFound } from "@/lib/orNotFound";
import { requireMe } from "@/lib/session";
import { walletService } from "@/services/wallet.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(walletCopy);
  return { title: t.details };
}

/** Where a customer comes back to after paying, and later the receipt. */
export default async function RechargeDetailPage({ params }: PageProps<"/[lang]/dashboard/recharge/[id]">) {
  const [{ id }, me] = await Promise.all([params, requireMe()]);
  const { lang, t } = await getCopy(walletCopy);
  const recharge = await orNotFound(walletService.recharge(id));
  const words =
    recharge.status === "PENDING" && recharge.paidAmount
      ? { title: t.differs.title, text: t.differs.text.replace("{amount}", formatMoney(lang, recharge.paidAmount)) }
      : t.detail[recharge.status];
  return (
    <div className="stack max-w-[720px] gap-5">
      <FocusOnChange value={recharge.status} onlyWhenLost>
        <div role="status">
          <h1 className="t1" data-focus tabIndex={-1}>
            {recharge.bankAccount ? t.bankTitle : words.title}
          </h1>
          <p className="text-muted">{recharge.bankAccount ? t.bankText.replace("{code}", recharge.code) : words.text}</p>
          {recharge.waitsUntil && <p className="text-muted">{t.bankUntil.replace("{date}", formatDate(lang, recharge.waitsUntil))}</p>}
        </div>
      </FocusOnChange>
      {recharge.bankAccount && <BankDetails account={recharge.bankAccount} label={t.code} code={recharge.code} />}
      <Receipt lang={lang} t={t} recharge={recharge} customer={me.business?.name ?? me.name} />
      <div className="row gap-3 print:hidden">
        <RechargeNext lang={lang} t={t} errors={errorsCopy[lang]} recharge={recharge} />
        <Link href={localHref(lang, "/dashboard/recharge")} className="btn btn-white">
          {recharge.status === "FAILED" || recharge.status === "CANCELLED" ? t.tryAgain : t.back}
        </Link>
      </div>
    </div>
  );
}
