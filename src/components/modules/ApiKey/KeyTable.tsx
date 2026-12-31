import Link from "next/link";
import { DataTable } from "@/components/shared/DataTable";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { apiKeysCopy } from "@/copy/apiKeys";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { apiKeyService } from "@/services/apikey.services";
import { KeySwitch } from "./KeySwitch";
import { shortKey, spentText } from "./keyText";

export async function KeyTable() {
  const { lang, t } = await getCopy(apiKeysCopy);
  const keys = await apiKeyService.all();
  return (
    <section className="card min-w-0">
      <h2 className="t2 mb-2">{t.yours}</h2>
      {keys.length === 0 ? (
        <p className="text-muted">{t.none}</p>
      ) : (
        <DataTable
          label={t.yours}
          columns={[{ name: t.name }, { name: t.key }, { name: t.ips }, { name: t.spent, end: true }, { name: t.state }, { name: t.action }]}
          rows={keys.map((apiKey) => ({
            id: apiKey.id,
            cells: [
              <span key="name" className="break-words">
                {apiKey.name}
              </span>,
              <code key="key">{shortKey(apiKey)}</code>,
              apiKey.kind === "TEST" ? (
                t.anyIp
              ) : (
                <code key="ips" className="break-all">
                  {apiKey.allowedIps.join(", ")}
                </code>
              ),
              spentText(lang, t, apiKey),
              <span key="state" className={`chip ${apiKey.enabled ? "chip-ink" : ""}`.trim()}>
                {apiKey.enabled ? t.states.on : t.states.off}
              </span>,
              <span key="action" className="row justify-end gap-2 md:justify-start">
                <FocusOnChange value={apiKey.enabled}>
                  <Link
                    data-focus
                    href={localHref(lang, `/dashboard/api-keys/${apiKey.id}`)}
                    className="btn btn-white"
                    prefetch={false}
                    aria-label={`${t.change}: ${apiKey.name}`}
                  >
                    {t.change}
                  </Link>
                  <KeySwitch apiKey={apiKey} />
                </FocusOnChange>
              </span>,
            ],
          }))}
        />
      )}
    </section>
  );
}
