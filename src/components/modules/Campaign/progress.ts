import type { CampaignDetail } from "@/types/campaign.types";

/** True once every SMS is out and only calls are left. */
export const isOnlyCalling = ({ state, call, counts }: Pick<CampaignDetail, "state" | "call" | "counts">) =>
  state === "LIVE" && call !== null && counts.QUEUED + counts.SENDING === 0;

/** How often to look for new numbers. Until the first call is due, only an answer through a link can change something. */
export function secondsUntilNews(campaign: CampaignDetail, now = Date.now()) {
  const isWaiting = isOnlyCalling(campaign) && campaign.nextCallAt !== null && new Date(campaign.nextCallAt).getTime() > now;
  return isWaiting ? 60 : 5;
}
