"use client";

import { finishAreaAction } from "@/app/[lang]/admin/areas/_action";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { formatMoney, formatNumber } from "@/lib/format";
import type { AreaToDo } from "@/types/area.types";
import type { AdminWords } from "./adminWords";

interface AreaFinishFormProps extends AdminWords {
  id: string;
  offer: NonNullable<AreaToDo["offer"]>;
  onDone: () => void;
}

/** How many people the supplier really reached. The rest of the money goes back. */
export function AreaFinishForm({ id, offer, onDone, ...words }: AreaFinishFormProps) {
  const { lang } = words;
  const t = words.t.areas;
  return (
    <PasswordForm
      {...words}
      submitLabel={t.finish}
      before={(isWrong) => (
        <Field
          label={t.reachedAsk}
          name="reached"
          inputMode="numeric"
          autoComplete="off"
          maxLength={12}
          hint={t.reachedHint.replace("{count}", formatNumber(lang, offer.people)).replace("{amount}", formatMoney(lang, offer.total))}
          problem={isWrong("reached") && t.peopleProblem}
        />
      )}
      action={(read) => finishAreaAction({ id, reached: read("reached"), password: read("password") })}
      onDone={onDone}
    />
  );
}
