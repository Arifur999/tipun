/** STARTER: nothing checked yet. VERIFIED: NID checked. FULL: business papers checked too. */
export type AccountLevel = "STARTER" | "VERIFIED" | "FULL";

export const KYC_STEPS = ["IDENTITY", "PAPERS"] as const;
export type KycStep = (typeof KYC_STEPS)[number];

export const KYC_FILES = ["NID_FRONT", "NID_BACK", "SELFIE", "TRADE_LICENSE", "TIN", "LETTER", "OWNER_NID"] as const;
export type KycFileKind = (typeof KYC_FILES)[number];

export interface KycState<T> {
  status: "OPEN" | "WAITING" | "APPROVED" | "SENT_BACK";
  /** Which files the API has. It never gives one back. */
  files: KycFileKind[];
  /** Why it came back */
  reason: string | null;
  submittedAt: string | null;
  /** What was typed the last time. Null before that. */
  details: T | null;
}

export interface Kyc {
  IDENTITY: KycState<{ ownerName: string; nidEnding: string }>;
  PAPERS: KycState<{ businessName: string; senderName: string | null }>;
}
