import type { Metadata } from "next";
import { getAdminWords } from "@/components/modules/Admin/adminWords";
import { NewPrices } from "@/components/modules/Admin/NewPrices";
import { PriceTable } from "@/components/modules/Admin/PriceTable";
import { PublicPrice } from "@/components/modules/Admin/PublicPrice";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { formatDate } from "@/lib/format";
import { requireAdmin } from "@/lib/session";
import { adminService } from "@/services/admin.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.prices };
}

/** What we buy at and sell at: now, from midnight on, and the form for new prices. */
export default async function PricesPage() {
  await requireAdmin();
  const [words, prices] = await Promise.all([getAdminWords(), adminService.prices()]);
  const { lang, t } = words;
  const now = prices.map(({ service, now: rate }) => ({ service, ...rate }));
  const next = prices.flatMap(({ service, next: rate }) => (rate ? [{ service, ...rate }] : []));
  const [first] = next;
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.menu.prices}</h1>
        <p className="text-muted">{t.prices.text}</p>
      </div>
      <PublicPrice prices={prices} />
      <PriceTable title={t.prices.now} rates={now} />
      {first && <PriceTable title={t.prices.next.replace("{date}", formatDate(lang, first.startsAt))} rates={next} />}
      <NewPrices {...words} rates={next.length === now.length ? next : now} />
    </div>
  );
}
