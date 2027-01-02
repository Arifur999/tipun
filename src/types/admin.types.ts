import type { BusinessKind } from "./auth.types";
import type { AccountLevel, KycFileKind, KycStep } from "./kyc.types";
import type { Member } from "./team.types";
import type { PaymentMethod, Payout, Recharge, Service, WalletEntry } from "./wallet.types";

/** What a Super Admin sees. Amounts are text with both paisa digits, such as "222.00". */

export interface AdminDay {
  /** 2027-01-31 in Bangladesh */
  day: string;
  sms: number;
  /** Only the ones somebody answered */
  calls: number;
  sales: string;
  cost: string;
  profit: string;
}

export interface Today {
  /** Since when nobody's SMS go out. Null when everything runs. */
  stoppedAt: string | null;
  /** The last seven days, today last */
  days: AdminDay[];
  /** True until someone filled in what the supplier takes. Then "profit" is only the sales. */
  costUnknown: boolean;
  /** Who spent the most today */
  top: { id: string; name: string; kind: BusinessKind; spent: string }[];
  waiting: {
    kyc: number;
    oldestKyc: string | null;
    campaigns: number;
    voices: number;
    recharges: number;
    watched: number;
    areas: number;
    payouts: number;
    owed: number;
  };
  /** Too many codes were asked for, so nobody can open an account for a while */
  signupsFull: boolean;
}

/** The lists that need a decision and the ones that had it */
export const WORK_TABS = ["waiting", "done"] as const;
export type WorkTab = (typeof WORK_TABS)[number];
/** "all" also holds what a payment company decided */
export const RECHARGE_TABS = [...WORK_TABS, "all"] as const;
export type RechargeTab = (typeof RECHARGE_TABS)[number];

export interface Check {
  id: string;
  step: KycStep;
  status: "WAITING" | "APPROVED" | "SENT_BACK";
  submittedAt: string | null;
  decidedAt: string | null;
  business: { id: string; name: string; kind: BusinessKind };
}

export interface CheckDetail extends Omit<Check, "business"> {
  reason: string | null;
  decidedBy: string | null;
  files: { kind: KycFileKind; type: string }[];
  business: { id: string; name: string; kind: BusinessKind; level: AccountLevel; createdAt: string };
  person: { ownerName: string; nidEnding: string; nidLength: number } | null;
  /** Only for the step with the business papers */
  papers: { businessName: string; senderName: string | null } | null;
  /** Other customers with the same NID */
  sameNid: { id: string; name: string; suspendedAt: string | null }[];
}

export interface RechargeToCheck extends Recharge {
  business: { id: string; name: string };
  /** The payment company's or the bank's own number for it */
  supplierRef: string | null;
}

export interface PayoutToSend extends Payout {
  business: { id: string; name: string };
  phone: string;
  /** One of us wrote it down for the customer */
  askedByUs: boolean;
  /** The payments the money came in with, the newest first. It goes back the same way. Only while it waits. */
  cameIn: { code: string; method: PaymentMethod; amount: string; supplierRef: string | null; settledAt: string | null }[];
}

export const RULES = ["PRIZE", "SECRET", "LINK", "MANY"] as const;
/** What holds a campaign back until one of us has read it */
export type Rule = (typeof RULES)[number];

export interface CampaignToRead {
  id: string;
  business: { id: string; name: string; kind: BusinessKind; createdAt: string };
  text: string;
  /** The name it goes out under. Null means our usual number. */
  sender: string | null;
  /** The first few SMS exactly as people would get them */
  examples: string[];
  people: number;
  held: string;
  doubts: Rule[];
  /** The recording that people who do not answer hear in a call, or null when nobody is called */
  call: { name: string; after: number } | null;
  startAt: string | null;
  since: string;
}

export interface RuleSwitch {
  rule: Rule;
  on: boolean;
}

export const VOICE_TABS = ["waiting", "approved"] as const;
export type VoiceTab = (typeof VOICE_TABS)[number];

export const WATCH_TABS = ["open", "done"] as const;
export type WatchTab = (typeof WATCH_TABS)[number];

/** One thing a customer tried to send that is not allowed */
export interface Flag {
  id: string;
  kind: "CAMPAIGN" | "API" | "VOICE" | "AREA";
  /** MARKED means one of us said so */
  rule: "HARM" | "SCAM" | "MARKED" | "BULK";
  /** The text, or the name of a recording */
  text: string;
  times: number;
  /** The person who pressed the button, or the name of the key */
  who: string | null;
  firstAt: string;
  lastAt: string;
  ending: "FINE" | "WARNED" | "SUSPENDED" | null;
  reason: string | null;
}

/** One customer with what they tried */
export interface Watched {
  business: { id: string; name: string; kind: BusinessKind; createdAt: string };
  owner: { name: string; phone: string };
  /** Nothing of them goes out, because they tried too often */
  heldAt: string | null;
  suspendedAt: string | null;
  /** All tries together */
  times: number;
  /** How often we warned or suspended them before */
  before: number;
  /** When they last tried. A decision counts for everything up to then. */
  seenAt: string | null;
  /** Everything that waits for a decision, threats first. Of what is closed only the newest few. */
  flags: Flag[];
}

/** One text a customer sent, however many people got it */
export interface SentText {
  text: string;
  campaign: string | null;
  count: number;
  lastAt: string;
}

export const CUSTOMER_TABS = ["all", "shops", "companies", "ownprice", "suspended", "closed", "owed"] as const;
export type CustomerTab = (typeof CUSTOMER_TABS)[number];

export interface Customer {
  id: string;
  name: string;
  kind: BusinessKind;
  level: AccountLevel;
  balance: string;
  spentThisMonth: string;
  /** What one SMS costs them */
  smsPrice: string;
  suspendedAt: string | null;
  /** Since when the customer has left. Then `suspendedAt` is set as well. */
  closedAt: string | null;
}

export interface CustomerDetail extends Customer {
  createdAt: string;
  /** The usual price of each service, and the one we agreed on with them */
  prices: { service: Service; usual: string; own: string | null }[];
  /** For every month in which they send something */
  monthFee: string | null;
  /** The name their SMS may go out under, and the one they asked for with their papers */
  sender: { on: string | null; asked: string | null };
  /** Since when they stopped their own sending */
  stoppedAt: string | null;
  /** Since when nothing goes out, because they tried too often to send something that is not allowed */
  heldAt: string | null;
  liveKeys: number;
  /** How much of the balance can go back to them */
  refundable: string;
  /** Money that waits to be sent back */
  payout: Payout | null;
  /** Campaigns that are not over, with money set aside for them */
  openCampaigns: number;
  /** Links one of us has looked at. Campaigns with them go out without waiting. */
  knownLinks: string[];
  /** What the account held was deleted. Its lines about money and its log are left. */
  erasedAt: string | null;
  canReopen: boolean;
  /** Until when a closed account can be opened again. What it held is deleted after that. */
  reopenUntil: string | null;
  owner: { name: string; phone: string; email: string; emailVerified: boolean; appOn: boolean };
  /** Who else can log in to this account */
  team: Pick<Member, "name" | "phone" | "maySend" | "joinedAt">[];
  /** The last changes of the balance */
  entries: WalletEntry[];
}

export interface Rate {
  sell: string;
  buy: string;
}

export interface Price {
  service: Service;
  now: Rate;
  /** What starts later, usually at midnight */
  next: (Rate & { startsAt: string }) | null;
}

export const LOG_TABS = ["all", "team", "login", "kyc", "money", "sending"] as const;
export type LogTab = (typeof LOG_TABS)[number];

export interface LogEntry {
  id: string;
  action: string;
  note: string | null;
  who: { name: string; role: "CUSTOMER" | "SUPER_ADMIN" } | null;
  business: { id: string; name: string } | null;
  ip: string | null;
  at: string;
}
