/** REVIEW waits until one of us has read it. */
export type CampaignState = "DRAFT" | "REVIEW" | "NEXT" | "LIVE" | "PAUSED" | "FINISHED" | "CANCELLED";
export type SmsStatus = "QUEUED" | "SENDING" | "SENT" | "REFUSED" | "STOPPED" | "CANCELLED";
export type SmsReply = "CONFIRMED" | "CANCELLED";

export const CAMPAIGN_TABS = ["all", "live", "next", "done", "draft"] as const;
export type CampaignTab = (typeof CAMPAIGN_TABS)[number];
export const RESULT_TABS = ["all", "confirmed", "cancelled", "none", "unsent"] as const;
export type ResultTab = (typeof RESULT_TABS)[number];

/** What a draft costs if it starts now. Amounts are text with both paisa digits, such as "222.00". */
export interface CampaignPrice {
  id: string;
  /** Who gets it: everyone in the list except the ones who asked to stop */
  people: number;
  stopped: number;
  minParts: number;
  maxParts: number;
  total: string;
  balance: string;
}

export interface Campaign {
  id: string;
  name: string;
  state: CampaignState;
  startAt: string | null;
  people: number;
  /** The most it can cost, and what it really cost once it is over */
  held: string;
  spent: string | null;
  createdAt: string;
}

export interface CampaignDetail extends Campaign {
  listId: string | null;
  text: string;
  hasLink: boolean;
  /** Why we did not let it go out */
  refusedFor: string | null;
  settledAt: string | null;
  /** Why it does not move right now: it goes on at 9 AM, or tomorrow when today is full */
  waitsFor: "MORNING" | "TOMORROW" | null;
  spentSoFar: string;
  counts: Record<SmsStatus, number>;
  replies: Record<SmsReply, number>;
}

export interface CampaignSms {
  id: string;
  name: string | null;
  phone: string;
  status: SmsStatus;
  reply: SmsReply | null;
  sentAt: string | null;
  repliedAt: string | null;
}

/** What someone sees who opens the link in an SMS */
export interface ReplyPage {
  business: string;
  text: string;
  reply: SmsReply | null;
  stopped: boolean;
}
