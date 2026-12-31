import type { CampaignsCopy } from "@/copy/campaigns";
import type { OverviewCopy } from "@/copy/overview";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { Message } from "@/types/overview.types";

/** What became of an SMS or a call, in a word or two. */
export function resultOf(lang: Lang, t: OverviewCopy["latest"], replies: CampaignsCopy["replies"], message: Message) {
  if (message.kind !== "CALL") {
    if (message.reply) return replies[message.reply];
    if (message.status === "SENT") return t.sent;
    return message.status === "QUEUED" || message.status === "SENDING" ? t.going : t.unsent;
  }
  if (message.pressed) return t.pressed.replace("{key}", formatNumber(lang, Number(message.pressed)));
  if (message.status === "ANSWERED") return t.answered;
  if (message.status === "MISSED") return t.missed;
  return message.status === "QUEUED" || message.status === "CALLING" ? t.going : t.unsent;
}
