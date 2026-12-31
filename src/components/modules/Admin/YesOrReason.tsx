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
  words: { no: string; reason: string; reasonHint: string };
  /** Left out when we said yes before and can only take it back */
  yes?: { label: string; sure: string; action: () => Promise<ActionResult<unknown>> };
  /** Harmful is what the box below the reason says */
  onNo: (reason: string, harmful: boolean) => Promise<ActionResult<unknown>>;
  /** Good to know before saying yes */
  children?: ReactNode;
}

/** The two answers to something a customer handed in: yes, or no with a reason they get to read. */
export function YesOrReason({ lang, t, errors, about, words, yes, onNo, children }: YesOrReasonProps) {
  const router = useRouter();
  const [isRefusing, setRefusing] = useUntilLeave(false);
  return (
    <>
      <div className="row gap-2.5">
        {yes && <ConfirmButton {...{ lang, errors, about, ...yes }} no={t.no} />}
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
            mark={t.watch.harmful}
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
