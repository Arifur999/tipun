import type { AreaState } from "@/types/area.types";

const LOOK: Partial<Record<AreaState, string>> = { PRICED: "chip-ink", ACCEPTED: "chip-ink", ASKED: "chip-line" };

export const AreaChip = ({ names, state }: { names: Record<AreaState, string>; state: AreaState }) => (
  <span className={`chip ${LOOK[state] ?? ""}`.trim()}>{names[state]}</span>
);
