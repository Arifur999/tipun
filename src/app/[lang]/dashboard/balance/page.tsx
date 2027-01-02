import type { Metadata } from "next";
import Link from "next/link";
import { EntryTable } from "@/components/modules/Wallet/EntryTable";
import { MonthFeeNotice } from "@/components/modules/Wallet/MonthFeeNotice";
import { readPage } from "@/components/shared/Pager";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { isOwner, requireMe } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(walletCopy);
  return { title: t.entries.title };
}

export default async function BalancePage({ searchParams }: PageProps<"/[lang]/dashboard/balance">) {
  const me = await requireMe();
  const { lang, t } = await getCopy(walletCopy);
  return (
    <div className="stack gap-5">
      <div className="row justify-between gap-4">
        <div className="min-w-0">
          <h1 className="t1">{t.entries.title}</h1>
          <p className="text-muted">{t.entries.text}</p>
        </div>
        {isOwner(me) && (
          <Link href={localHref(lang, "/dashboard/balance/payouts")} className="btn btn-white">
            {t.payouts.open}
          </Link>
        )}
      </div>
      <MonthFeeNotice />
      <EntryTable page={readPage((await searchParams).page)} />
    </div>
  );
}
