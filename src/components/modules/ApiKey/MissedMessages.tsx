import { bringAgainAction } from "@/app/[lang]/dashboard/api-keys/_action";
import { ActionButton } from "@/components/shared/ActionButton";
import { DataTable } from "@/components/shared/DataTable";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { Pager } from "@/components/shared/Pager";
import { apiKeysCopy } from "@/copy/apiKeys";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { formatDateTime } from "@/lib/format";
import { webhookService } from "@/services/webhook.services";

/** Webhook messages that did not arrive, with a button to send each of them again and one for all. */
export async function MissedMessages({ page }: { page: number }) {
  const [{ lang, t: copy }, missed] = await Promise.all([getCopy(apiKeysCopy), webhookService.missed(page)]);
  const t = copy.missed;
  const words = { lang, errors: { ...errorsCopy[lang], ALREADY_DONE: t.soon } };
  return (
    <FocusOnChange value={missed.total}>
      <section className="card stack min-w-0 gap-4">
        <div className="row justify-between gap-4">
          <h2 className="t2 outline-none" data-focus tabIndex={-1}>
            {missed.total > 0 ? t.list : t.none}
          </h2>
          {missed.total > 1 && <ActionButton {...words} label={t.all} action={bringAgainAction.bind(null, { id: null })} />}
        </div>
        {missed.items.length > 0 && (
          <DataTable
            label={t.list}
            columns={[{ name: t.event }, { name: t.about }, { name: t.at }, { name: t.answer }, { name: t.next }, { name: copy.action }]}
            rows={missed.items.map(({ id, event, to, createdAt, lastStatus, nextAt }) => ({
              id,
              cells: [
                <code key="event">{event}</code>,
                to ?? "-",
                formatDateTime(lang, createdAt),
                lastStatus ?? t.silent,
                nextAt ? formatDateTime(lang, nextAt) : t.over,
                <ActionButton key="again" {...words} label={t.again} about={`${event}, ${to ?? ""}`} action={bringAgainAction.bind(null, { id })} />,
              ],
            }))}
          />
        )}
        <Pager path="/dashboard/api-keys/missed" page={missed.page} totalPage={missed.totalPage} />
      </section>
    </FocusOnChange>
  );
}
