import type { WalletCopy } from "@/copy/wallet";
import type { PayoutStatus } from "@/types/wallet.types";

const LOOK: Record<PayoutStatus, string> = { SENT: "chip", WAITING: "chip chip-line", REFUSED: "chip chip-ink" };

export const PayoutChip = ({ t, status }: { t: WalletCopy; status: PayoutStatus }) => <span className={LOOK[status]}>{t.payouts.status[status]}</span>;
