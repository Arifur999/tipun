import type { Metadata } from "next";
import Link from "next/link";
import { PayoutCard } from "@/components/modules/Wallet/PayoutCard";
import { PayoutTable } from "@/components/modules/Wallet/PayoutTable";
import { readPage } from "@/components/shared/Pager";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { requireOwner } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(walletCopy);
  return { title: t.payouts.title };
}

export default async function PayoutsPage({ searchParams }: PageProps<"/[lang]/dashboard/balance/payouts">) {
  await requireOwner();
  const [{ lang, t }, { page }] = await Promise.all([getCopy(walletCopy), searchParams]);
  return (
    <div className="stack gap-5">
      <div className="row justify-between gap-4">
        <div className="min-w-0">
          <h1 className="t1">{t.payouts.title}</h1>
          <p className="text-muted">{t.payouts.text}</p>
        </div>
        <Link href={localHref(lang, "/dashboard/balance")} className="btn btn-white">
          {t.seeAll}
        </Link>
      </div>
      <PayoutCard />
      <PayoutTable page={readPage(page)} />
    </div>
  );
}
