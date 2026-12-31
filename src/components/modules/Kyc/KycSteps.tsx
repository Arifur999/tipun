import type { KycCopy } from "@/copy/kyc";
import type { Kyc, KycStep } from "@/types/kyc.types";

type State = keyof KycCopy["states"];

const LOOK: Record<State, string> = { now: "", later: "", WAITING: "chip-line", APPROVED: "chip-ink", SENT_BACK: "chip-line" };
/** The ones with something to do for the customer stand out */
const isCurrent = (state: State) => state === "now" || state === "SENT_BACK";

/** Where each step is. A step can start as soon as the one before it is handed in. */
function statesOf(kyc: Kyc, emailVerified: boolean): Record<"CONTACT" | KycStep, State> {
  const stateOf = (step: KycStep, mayStart: boolean): State => (kyc[step].status !== "OPEN" ? kyc[step].status : mayStart ? "now" : "later");
  const identity = stateOf("IDENTITY", emailVerified);
  return {
    CONTACT: emailVerified ? "APPROVED" : "now",
    IDENTITY: identity,
    PAPERS: stateOf("PAPERS", identity === "WAITING" || identity === "APPROVED"),
  };
}

export function KycSteps({ t, kyc, emailVerified }: { t: KycCopy; kyc: Kyc; emailVerified: boolean }) {
  const states = statesOf(kyc, emailVerified);
  return (
    <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
      {(["CONTACT", "IDENTITY", "PAPERS"] as const).map((step) => (
        <li key={step} className={`card stack items-start gap-2 ${isCurrent(states[step]) ? "ink" : ""}`.trim()}>
          <span className={`chip ${LOOK[states[step]]}`.trim()}>{t.states[states[step]]}</span>
          <strong className="text-lg">{t.steps[step].name}</strong>
          <span className={isCurrent(states[step]) ? "text-on-ink" : "text-muted"}>{t.steps[step].opens}</span>
        </li>
      ))}
    </ol>
  );
}
