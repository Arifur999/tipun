import type { Metadata } from "next";
import Link from "next/link";
import { MissedMessages } from "@/components/modules/ApiKey/MissedMessages";
import { readPage } from "@/components/shared/Pager";
import { apiKeysCopy } from "@/copy/apiKeys";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { requireOwner } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(apiKeysCopy);
  return { title: t.missed.title };
}

/** What the customer's server did not take, for the time after it was repaired. */
export default async function MissedPage({ searchParams }: PageProps<"/[lang]/dashboard/api-keys/missed">) {
  await requireOwner();
  const [{ lang, t }, { page }] = await Promise.all([getCopy(apiKeysCopy), searchParams]);
  return (
    <div className="stack gap-5">
      <div className="row justify-between gap-4">
        <div className="min-w-0 flex-[1_1_300px]">
          <h1 className="t1">{t.missed.title}</h1>
          <p className="text-muted">{t.missed.text}</p>
        </div>
        <Link href={localHref(lang, "/dashboard/api-keys")} className="btn btn-white">
          {t.missed.back}
        </Link>
      </div>
      <MissedMessages page={readPage(page)} />
    </div>
  );
}
