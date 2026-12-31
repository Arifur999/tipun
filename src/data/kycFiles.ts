import type { KycFileKind, KycStep } from "@/types/kyc.types";

interface StepFiles {
  needed: KycFileKind[];
  extra: KycFileKind[];
}

/** The papers of each step, in the order people see them. The API has the same list. */
export const STEP_FILES: Record<KycStep, StepFiles> = {
  IDENTITY: { needed: ["NID_FRONT", "NID_BACK", "SELFIE"], extra: [] },
  PAPERS: { needed: ["TRADE_LICENSE", "TIN", "LETTER"], extra: ["OWNER_NID"] },
};
