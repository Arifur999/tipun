import type { Message } from "./overview.types";

/** A live key sends and costs money. A test key does neither. */
export type KeyKind = "LIVE" | "TEST";

export interface ApiKey {
  id: string;
  name: string;
  kind: KeyKind;
  /** The last four letters */
  ending: string;
  allowedIps: string[];
  dailyLimit: string | null;
  spentToday: string;
  enabled: boolean;
  lastUsedAt: string | null;
  createdAt: string;
}

/** What one key did: the last six months, the newest first, and its latest SMS and calls */
export interface KeyReport {
  months: { month: string; sms: number; calls: number; spent: string }[];
  latest: Message[];
}

/** The whole key. The API says it once and then keeps only a hash. */
export interface NewKey {
  id: string;
  key: string;
}

/** Where we tell a customer's own server what happened */
export interface Webhook {
  url: string;
  /** The last four letters of the secret */
  ending: string;
  /** Until when the secret before this one works too */
  oldSecretUntil: string | null;
  /** How their server answered last. Null together with a `lastAt` means not at all. */
  lastStatus: number | null;
  lastAt: string | null;
  /** How many messages of the last 30 days did not arrive */
  missed: number;
}

/** A message the customer's server did not take */
export interface MissedMessage {
  id: string;
  /** Such as "sms.sent" */
  event: string;
  /** The number it is about */
  to?: string;
  /** Null when there was no answer */
  lastStatus: number | null;
  /** When we try again by ourselves. Null when we have stopped. */
  nextAt: string | null;
  createdAt: string;
}

export interface NewSecret {
  /** Null when only the address changed */
  secret: string | null;
}
