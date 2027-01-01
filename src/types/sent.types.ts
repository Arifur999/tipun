import type { Message } from "./overview.types";

export const SENT_TABS = ["all", "sms", "codes", "calls", "unsent"] as const;
export type SentTab = (typeof SENT_TABS)[number];

/** One SMS or call that has left us, with what was in it and what it cost */
export type Sent = Message & {
  name: string | null;
  /** The text of an SMS, with dots in place of a code. For a call the name of the recording. */
  what: string | null;
  seconds: number | null;
  cost: string;
};

/** The same for a Super Admin, with the customer it came from */
export type Found = Sent & { business: { id: string; name: string } };
