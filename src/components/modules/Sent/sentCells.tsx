import { resultOf } from "@/components/modules/Overview/messageText";
import { campaignsCopy } from "@/copy/campaigns";
import { overviewCopy } from "@/copy/overview";
import { sentCopy } from "@/copy/sent";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { Sent } from "@/types/sent.types";

/** What was in an SMS or a call, when it went, what became of it and what it cost: the cells two tables share. */
export function sentCells(lang: Lang, message: Sent) {
  const t = sentCopy[lang];
  const { latest } = overviewCopy[lang];
  const { what, seconds, at, cost, kind } = message;
  return {
    what: (
      <span key="what" className="block max-w-[46ch] font-normal">
        <span className="text-muted">
          {[latest.kinds[kind], seconds !== null && t.seconds.replace("{count}", formatNumber(lang, seconds))].filter(Boolean).join(", ")}
        </span>
        {what && <span className="block break-words whitespace-pre-wrap">{what}</span>}
      </span>
    ),
    when: formatDateTime(lang, at),
    result: (
      <span key="result" className="chip">
        {resultOf(lang, latest, campaignsCopy[lang].replies, message)}
      </span>
    ),
    cost: formatMoney(lang, cost),
  };
}
