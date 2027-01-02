/** REVIEW waits until one of us has read it. */
export type CampaignState = "DRAFT" | "REVIEW" | "NEXT" | "LIVE" | "PAUSED" | "FINISHED" | "CANCELLED";
export type SmsStatus = "QUEUED" | "SENDING" | "SENT" | "REFUSED" | "STOPPED" | "CANCELLED";
/** CALL_ME is someone who pressed 3 in a call. */
export type SmsReply = "CONFIRMED" | "CANCELLED" | "CALL_ME";
/** NOT_NEEDED had answered the SMS before it was their turn. */
export type CallStatus = "QUEUED" | "CALLING" | "ANSWERED" | "MISSED" | "REFUSED" | "NOT_NEEDED" | "STOPPED" | "CANCELLED";

/** After how many hours without an answer we call */
export const CALL_AFTER = [1, 2, 4] as const;
export type CallAfter = (typeof CALL_AFTER)[number];

export const CAMPAIGN_TABS = ["all", "live", "next", "done", "draft"] as const;
export type CampaignTab = (typeof CAMPAIGN_TABS)[number];
export const RESULT_TABS = ["all", "confirmed", "cancelled", "callme", "none", "unsent"] as const;
export type ResultTab = (typeof RESULT_TABS)[number];

/** What a draft costs if it starts now. Amounts are text with both paisa digits, such as "222.00". */
export interface CampaignPrice {
  /** When it was saved like this. Starting sends it back, so nothing starts that someone else wrote since. */
  savedAt: string;
  id: string;
  /** Null is as soon as someone presses start */
  startAt: string | null;
  /** Who gets it: everyone in the list except the ones who asked to stop */
  people: number;
  stopped: number;
  minParts: number;
  maxParts: number;
  /** The SMS and the calls together, and only the calls if everyone has to be called */
  total: string;
  callTotal: string;
  /** The monthly fee, if this is the first thing they send in a month. Mostly "0.00". */
  fee: string;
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
  /** The name it goes out under. Null means our usual number. */
  sender: string | null;
  hasLink: boolean;
  /** Whether you may delete it while it is a draft */
  mayDelete: boolean;
  /** Who does not answer the SMS gets a call. The name is gone when the recording was deleted. */
  call: { voiceId: string | null; name: string | null; after: CallAfter } | null;
  /** When the next person gets a call, if they have not answered by then */
  nextCallAt: string | null;
  /** Why we did not let it go out */
  refusedFor: string | null;
  settledAt: string | null;
  /** Why it does not move right now: it goes on at 9 AM, or tomorrow when today is full */
  waitsFor: "MORNING" | "TOMORROW" | null;
  spentSoFar: string;
  counts: Record<SmsStatus, number>;
  calls: Record<CallStatus, number>;
  replies: Record<SmsReply, number>;
  noReply: number;
  unsent: number;
}

export interface CampaignSms {
  id: string;
  name: string | null;
  phone: string;
  status: SmsStatus;
  reply: SmsReply | null;
  sentAt: string | null;
  repliedAt: string | null;
  call: { status: CallStatus; pressed: string | null } | null;
}

/** What someone sees who opens the link in an SMS */
export interface ReplyPage {
  business: string;
  text: string;
  reply: SmsReply | null;
  stopped: boolean;
}
