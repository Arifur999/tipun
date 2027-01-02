import type { Metadata } from "next";
import Link from "next/link";
import { KeyTable } from "@/components/modules/ApiKey/KeyTable";
import { NewKeyCard } from "@/components/modules/ApiKey/NewKeyCard";
import { WebhookCard } from "@/components/modules/ApiKey/WebhookCard";
import { KycNotice } from "@/components/modules/Kyc/KycNotice";
import { StoppedNotice } from "@/components/modules/Security/StoppedNotice";
import { WarningNotice } from "@/components/modules/Security/WarningNotice";
import { apiKeysCopy } from "@/copy/apiKeys";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { requireOwner } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(apiKeysCopy);
  return { title: t.title };
}

export default async function ApiKeysPage() {
  const me = await requireOwner();
  const { lang, t } = await getCopy(apiKeysCopy);
  return (
    <div className="stack gap-5">
      <div className="row justify-between gap-4">
        <div className="min-w-0">
          <h1 className="t1">{t.title}</h1>
          <p className="text-muted">{t.text}</p>
        </div>
        <Link href={localHref(lang, "/dashboard/docs")} className="btn btn-white">
          {t.docs}
        </Link>
      </div>
      <KycNotice me={me} />
      <WarningNotice me={me} />
      <StoppedNotice me={me} />
      <KeyTable />
      <div className="row items-start gap-5">
        <NewKeyCard lang={lang} t={t} errors={errorsCopy[lang]} />
        <WebhookCard />
      </div>
    </div>
  );
}
