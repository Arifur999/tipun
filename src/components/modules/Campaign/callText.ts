import type { CampaignsCopy } from "@/copy/campaigns";
import type { CampaignSms } from "@/types/campaign.types";

/** What became of the call to one person: "Answered, pressed 1". */
export function callText(t: CampaignsCopy, call: CampaignSms["call"]) {
  if (!call) return t.replies.dash;
  const state = t.callState[call.status];
  return call.pressed ? `${state}, ${t.pressed.replace("{key}", call.pressed)}` : state;
}
