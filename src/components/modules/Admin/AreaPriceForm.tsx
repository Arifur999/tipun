"use client";

import { offerAreaAction } from "@/app/[lang]/admin/areas/_action";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { MAX_REASON } from "@/zod/admin.validation";
import type { AdminWords } from "./adminWords";

/** What the supplier can do, and what the customer pays for it in all. */
export function AreaPriceForm({ id, onDone, ...words }: AdminWords & { id: string; onDone: () => void }) {
  const t = words.t.areas;
  return (
    <PasswordForm
      {...words}
      submitLabel={t.send}
      before={(isWrong) => (
        <>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
            <Field label={t.canReach} name="people" inputMode="numeric" autoComplete="off" maxLength={12} problem={isWrong("people") && t.peopleProblem} />
            <Field
              label={t.costAll}
              name="cost"
              inputMode="decimal"
              autoComplete="off"
              maxLength={14}
              hint={t.costHint}
              problem={isWrong("cost") && words.t.amountProblem}
            />
            <Field
              label={t.totalAll}
              name="total"
              inputMode="decimal"
              autoComplete="off"
              maxLength={14}
              hint={t.totalHint}
              problem={isWrong("total") && t.totalProblem}
            />
          </div>
          <Field label={t.note} name="note" autoComplete="off" maxLength={MAX_REASON} hint={t.noteHint} problem={isWrong("note") && t.noteProblem} />
        </>
      )}
      action={(read) =>
        offerAreaAction({ id, people: read("people"), total: read("total"), cost: read("cost"), note: read("note"), password: read("password") })
      }
      onDone={onDone}
    />
  );
}
