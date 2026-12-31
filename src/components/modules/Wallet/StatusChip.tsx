import type { WalletCopy } from "@/copy/wallet";
import type { RechargeStatus } from "@/types/wallet.types";

const LOOK: Record<RechargeStatus, string> = { PAID: "", PENDING: "chip-line", FAILED: "chip-ink", CANCELLED: "chip-ink" };

export const StatusChip = ({ t, status }: { t: WalletCopy; status: RechargeStatus }) => (
  <span className={`chip ${LOOK[status]}`.trim()}>{t.status[status]}</span>
);
