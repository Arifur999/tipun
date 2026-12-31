import type { CampaignsCopy } from "@/copy/campaigns";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { CampaignSms } from "@/types/campaign.types";

/** What became of the call to one person: "Answered, pressed 1". */
export function callText(lang: Lang, t: CampaignsCopy, call: CampaignSms["call"]) {
  if (!call) return t.replies.dash;
  const state = t.callState[call.status];
  return call.pressed ? `${state}, ${t.pressed.replace("{key}", formatNumber(lang, Number(call.pressed)))}` : state;
}
