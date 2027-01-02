import { Facts } from "@/components/shared/Facts";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatMoney } from "@/lib/format";
import { walletService } from "@/services/wallet.services";
import { SERVICES } from "@/types/wallet.types";

/** What each thing costs this customer today. */
export async function OwnPrices() {
  const { prices } = await walletService.get();
  const { lang, t } = await getCopy(walletCopy);
  return (
    <section className="card md:p-7">
      <Facts
        rows={[
          ...SERVICES.map((service) => ({ name: t.services[service], value: formatMoney(lang, prices[service].now) })),
          { name: t.ownPrices.area, value: t.ownPrices.byOrder },
        ]}
      />
      <p className="mt-3 text-muted">{t.ownPrices.note}</p>
    </section>
  );
}
