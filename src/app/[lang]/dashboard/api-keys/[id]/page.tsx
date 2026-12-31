import type { Metadata } from "next";
import Link from "next/link";
import { EditKeyForm } from "@/components/modules/ApiKey/EditKeyForm";
import { KeyReport } from "@/components/modules/ApiKey/KeyReport";
import { KeySwitch } from "@/components/modules/ApiKey/KeySwitch";
import { shortKey, spentText } from "@/components/modules/ApiKey/keyText";
import { apiKeysCopy } from "@/copy/apiKeys";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { formatDate, formatDateTime } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { orNotFound } from "@/lib/orNotFound";
import { requireMe } from "@/lib/session";
import { apiKeyService } from "@/services/apikey.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(apiKeysCopy);
  return { title: t.title };
}

/** One key: whether it is on, what it did and what it is allowed to do. */
export default async function ApiKeyPage({ params }: PageProps<"/[lang]/dashboard/api-keys/[id]">) {
  await requireMe();
  const [{ lang, t }, { id }] = await Promise.all([getCopy(apiKeysCopy), params]);
  const [apiKey, report] = await orNotFound(Promise.all([apiKeyService.one(id), apiKeyService.report(id)]));
  const facts = [
    t.one.made.replace("{date}", formatDate(lang, apiKey.createdAt)),
    apiKey.lastUsedAt ? t.one.lastUsed.replace("{date}", formatDateTime(lang, apiKey.lastUsedAt)) : t.one.never,
  ];
  return (
    <div className="stack gap-5">
      <div className="row justify-between gap-4">
        <div className="min-w-0">
          <h1 className="t1 break-words">{apiKey.name}</h1>
          <p className="text-muted">
            <code>{shortKey(apiKey)}</code>, {facts.join(", ")}
          </p>
        </div>
        <div className="row gap-2.5">
          <Link href={localHref(lang, "/dashboard/api-keys")} className="btn btn-white">
            {t.one.all}
          </Link>
          <KeySwitch apiKey={apiKey} />
        </div>
      </div>
      <p className="row gap-3">
        <span className={`chip ${apiKey.enabled ? "chip-ink" : ""}`.trim()}>{apiKey.enabled ? t.states.on : t.states.off}</span>
        <span>
          {t.spent}: {spentText(lang, t, apiKey)}
        </span>
      </p>
      <KeyReport kind={apiKey.kind} report={report} />
      <EditKeyForm lang={lang} t={t} errors={errorsCopy[lang]} apiKey={apiKey} />
    </div>
  );
}
