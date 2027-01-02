import type { Metadata } from "next";
import { MonthFeeNotice } from "@/components/modules/Wallet/MonthFeeNotice";
import { OwnPrices } from "@/components/modules/Wallet/OwnPrices";
import { PriceNotice } from "@/components/modules/Wallet/PriceNotice";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { requireMe } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(walletCopy);
  return { title: t.ownPrices.title };
}

/** What this customer pays. The public price list shows what everyone pays, and some have agreed on something else with us. */
export default async function PanelPricingPage() {
  const me = await requireMe();
  const { t } = await getCopy(walletCopy);
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.ownPrices.title}</h1>
        <p className="text-muted">{t.ownPrices.text}</p>
      </div>
      <PriceNotice senderName={me.business?.senderName ?? null} />
      <MonthFeeNotice />
      <OwnPrices />
    </div>
  );
}
