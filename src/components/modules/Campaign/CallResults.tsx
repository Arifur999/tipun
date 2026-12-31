import { Facts } from "@/components/shared/Facts";
import type { CampaignsCopy } from "@/copy/campaigns";
import { formatDateTime, formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { CampaignDetail } from "@/types/campaign.types";

interface CallResultsProps {
  lang: Lang;
  t: CampaignsCopy["calls"];
  call: NonNullable<CampaignDetail["call"]>;
  calls: CampaignDetail["calls"];
  nextCallAt: string | null;
}

/** The calls to people who did not answer the SMS: which recording, and how many picked up. */
export function CallResults({ lang, t, call, calls, nextCallAt }: CallResultsProps) {
  const count = (value: number) => formatNumber(lang, value);
  return (
    <section className="card stack min-w-0 gap-3 md:p-7">
      <div>
        <h2 className="t2">{t.title}</h2>
        <p className="text-muted">{t.text.replace("{hours}", count(call.after))}</p>
      </div>
      <Facts
        rows={[
          { name: t.voice, value: call.name ?? t.gone },
          ...(nextCallAt ? [{ name: t.next, value: formatDateTime(lang, nextCallAt) }] : []),
          { name: t.answered, value: count(calls.ANSWERED) },
          { name: t.missed, value: count(calls.MISSED) },
          { name: t.waiting, value: count(calls.QUEUED + calls.CALLING) },
          { name: t.notNeeded, value: count(calls.NOT_NEEDED) },
          { name: t.failed, value: count(calls.REFUSED + calls.STOPPED + calls.CANCELLED) },
        ]}
      />
    </section>
  );
}
