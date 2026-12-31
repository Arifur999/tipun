import type { AdminCopy } from "@/copy/admin";
import type { Check } from "@/types/admin.types";

const LOOK: Record<Check["status"], string> = { WAITING: "chip-line", APPROVED: "", SENT_BACK: "chip-ink" };

export const CheckChip = ({ t, status }: { t: AdminCopy; status: Check["status"] }) => (
  <span className={`chip ${LOOK[status]}`.trim()}>{t.kyc.states[status]}</span>
);
