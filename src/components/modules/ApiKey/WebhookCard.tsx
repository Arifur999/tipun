import Link from "next/link";
import { apiKeysCopy } from "@/copy/apiKeys";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { formatDateTime, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { webhookService } from "@/services/webhook.services";
import { WebhookForm } from "./WebhookForm";

export async function WebhookCard() {
  const { lang, t } = await getCopy(apiKeysCopy);
  const webhook = await webhookService.mine();
  return (
    <section className="card stack min-w-0 flex-[5_1_340px] gap-4 md:p-7">
      <h2 className="t2">{t.webhook.title}</h2>
      <p className="text-muted">{t.webhook.text}</p>
      <WebhookForm lang={lang} t={t} errors={errorsCopy[lang]} webhook={webhook} />
      {webhook?.oldSecretUntil && <p>{t.webhook.oldUntil.replace("{date}", formatDateTime(lang, webhook.oldSecretUntil))}</p>}
      {webhook?.lastAt && (
        <p className="text-muted">
          {t.webhook.last
            .replace("{date}", formatDateTime(lang, webhook.lastAt))
            .replace("{answer}", webhook.lastStatus ? t.webhook.lastAnswers.some.replace("{status}", String(webhook.lastStatus)) : t.webhook.lastAnswers.none)}
        </p>
      )}
      {webhook && webhook.missed > 0 && (
        <div className="well row justify-between gap-3">
          <p>{t.missed.count.replace("{count}", formatNumber(lang, webhook.missed))}</p>
          <Link href={localHref(lang, "/dashboard/api-keys/missed")} className="btn btn-white">
            {t.missed.look}
          </Link>
        </div>
      )}
    </section>
  );
}
