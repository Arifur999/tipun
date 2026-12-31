import { adminCopy } from "@/copy/admin";
import { kycCopy } from "@/copy/kyc";
import type { Lang } from "@/lib/i18n";
import type { KycFileKind } from "@/types/kyc.types";

/** The names a customer sees next to each paper, except that the selfie is not ours. */
export function paperNames(lang: Lang): Record<KycFileKind, string> {
  const { files } = kycCopy[lang];
  const nameOf = (kind: KycFileKind) => files[kind].name;
  return {
    NID_FRONT: nameOf("NID_FRONT"),
    NID_BACK: nameOf("NID_BACK"),
    SELFIE: adminCopy[lang].kyc.selfie,
    TRADE_LICENSE: nameOf("TRADE_LICENSE"),
    TIN: nameOf("TIN"),
    LETTER: nameOf("LETTER"),
    OWNER_NID: nameOf("OWNER_NID"),
  };
}
