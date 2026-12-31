import type { CampaignsCopy } from "@/copy/campaigns";
import type { CampaignState } from "@/types/campaign.types";

const LOOK: Partial<Record<CampaignState, string>> = { LIVE: "chip-ink", REVIEW: "chip-line", NEXT: "chip-line", PAUSED: "chip-line" };

export const StateChip = ({ t, state }: { t: CampaignsCopy; state: CampaignState }) => (
  <span className={`chip ${LOOK[state] ?? ""}`.trim()}>{t.states[state]}</span>
);
