import type { CallStatus, SmsReply, SmsStatus } from "./campaign.types";

/** One day of a customer. SMS are counted in parts, the way they are charged. */
export interface OverviewDay {
  day: string;
  sms: number;
  /** Calls somebody picked up */
  calls: number;
  spent: string;
}

interface Left {
  id: string;
  phone: string;
  at: string;
  /** The campaign or the API key it belongs to */
  from: string | null;
}

/** An SMS, one with a code, or a call that has left us */
export type Message = Left &
  ({ kind: "SMS" | "CODE"; status: SmsStatus; reply: SmsReply | null } | { kind: "CALL"; status: CallStatus; pressed: string | null });

export interface Overview {
  /** The last seven, today at the end */
  days: OverviewDay[];
  today: { unsent: number; missed: number; confirmed: number; cancelled: number; callMe: number };
  /** Campaigns where people said no or want a call, since yesterday */
  answers: { campaignId: string; name: string; cancelled: number; callMe: number }[];
  latest: Message[];
}
