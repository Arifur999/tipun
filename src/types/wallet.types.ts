export const METHODS = ["BKASH", "NAGAD", "CARD", "BANK"] as const;
export type PaymentMethod = (typeof METHODS)[number];
export type RechargeStatus = "PENDING" | "PAID" | "FAILED" | "CANCELLED";
type WalletEntryKind = "RECHARGE" | "SMS" | "CALL" | "AREA" | "REFUND" | "PAYOUT" | "ADJUSTMENT" | "FEE";

/** What has a price of its own. BRAND_SMS is an SMS that shows the name of the business in place of a number. */
export const SERVICES = ["SMS", "BRAND_SMS", "CALL_MINUTE"] as const;
export type Service = (typeof SERVICES)[number];

/** Amounts arrive as text with both paisa digits, such as "1000.00". */
export interface Wallet {
  balance: string;
  /** Below this the owner gets an SMS. Null is never. */
  lowBalance: string | null;
  /** How much of it can go back to the customer: what they paid in and did not spend */
  refundable: string;
  /** What they asked back already and did not get yet */
  onTheWayBack: string | null;
  /** What one SMS and one minute of calling cost, and a price that starts later */
  prices: Record<Service, { now: string; next: { price: string; from: string } | null }>;
  /** What we agreed on for every month in which they send something. `taken` is for this month. */
  monthFee: { amount: string; taken: boolean } | null;
  minRecharge: number;
  maxRecharge: number;
  methods: PaymentMethod[];
}

export interface Recharge {
  id: string;
  /** Short code for the receipt and the bank slip */
  code: string;
  amount: string;
  method: PaymentMethod;
  status: RechargeStatus;
  /** What really arrived, when that is not `amount`. While it is unpaid we still have to look at it, once it is paid this is what was added. */
  paidAmount: string | null;
  createdAt: string;
  settledAt: string | null;
}

export interface RechargeDetail extends Recharge {
  bankAccount: string | null;
  /** When a bank transfer that did not arrive is cancelled by itself */
  waitsUntil: string | null;
  /** True while no payment company is connected: our own page then has the buttons to pay or cancel */
  testPayment: boolean;
}

export type PayoutStatus = "WAITING" | "SENT" | "REFUSED";

/** Money a customer wants back */
export interface Payout {
  id: string;
  code: string;
  amount: string;
  status: PayoutStatus;
  /** What the payment company took for it. Null until it is sent. */
  fee: string | null;
  /** The number of our payment to the customer */
  reference: string | null;
  /** Why it could not be sent */
  reason: string | null;
  createdAt: string;
  settledAt: string | null;
}

export interface WalletEntry {
  id: string;
  kind: WalletEntryKind;
  amount: string;
  balanceAfter: string;
  createdAt: string;
}
