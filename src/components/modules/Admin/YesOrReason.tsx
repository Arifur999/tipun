"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import type { ActionResult } from "@/types/api.types";
import type { AdminWords } from "./adminWords";
import { ReasonForm } from "./ReasonForm";

interface YesOrReasonProps extends AdminWords {
  /** Whose it is, for people who do not see the card */
  about: string;
  /** What the buttons and the box for the reason say */
  words: { yes: string; yesSure: string; no: string; reason: string; reasonHint: string };
  onYes: () => Promise<ActionResult<unknown>>;
  onNo: (reason: string) => Promise<ActionResult<unknown>>;
  /** Good to know before saying yes */
  children?: ReactNode;
}

/** The two answers to something a customer handed in: yes, or no with a reason they get to read. */
export function YesOrReason({ lang, t, errors, about, words, onYes, onNo, children }: YesOrReasonProps) {
  const router = useRouter();
  const [isRefusing, setRefusing] = useUntilLeave(false);
  return (
    <>
      <div className="row gap-2.5">
        <ConfirmButton lang={lang} errors={errors} label={words.yes} sure={words.yesSure} no={t.no} about={about} action={onYes} />
        <button
          type="button"
          className="btn btn-white"
          aria-expanded={isRefusing}
          aria-label={`${words.no}: ${about}`}
          onClick={() => setRefusing(!isRefusing)}
        >
          {words.no}
        </button>
      </div>
      {isRefusing ? (
        <div className="well md:p-5">
          <ReasonForm
            {...{ lang, t, errors }}
            label={words.reason}
            hint={words.reasonHint}
            submitLabel={words.no}
            action={onNo}
            onDone={() => router.refresh()}
          />
        </div>
      ) : (
        children
      )}
    </>
  );
}
