import type { Metadata } from "next";
import { EntryTable } from "@/components/modules/Wallet/EntryTable";
import { readPage } from "@/components/shared/Pager";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { requireMe } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(walletCopy);
  return { title: t.entries.title };
}

export default async function BalancePage({ searchParams }: PageProps<"/[lang]/dashboard/balance">) {
  await requireMe();
  const { t } = await getCopy(walletCopy);
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.entries.title}</h1>
        <p className="text-muted">{t.entries.text}</p>
      </div>
      <EntryTable page={readPage((await searchParams).page)} />
    </div>
  );
}
