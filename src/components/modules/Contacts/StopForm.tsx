"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { stopNumberAction } from "@/app/[lang]/dashboard/contacts/_action";
import { Field } from "@/components/shared/Field";
import type { ContactsCopy } from "@/copy/contacts";
import type { ErrorsCopy } from "@/copy/errors";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";

/** For someone who asked by phone or in the shop to get no more messages. */
export function StopForm({ lang, t, errors }: { lang: Lang; t: ContactsCopy; errors: ErrorsCopy }) {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState("");
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);

  const stop = (event: FormEvent) => {
    event.preventDefault();
    if (pending) return;
    setDone("");
    submit(
      () => stopNumberAction({ phone }),
      () => {
        setDone(t.stopDone.replace("{phone}", phone));
        setPhone("");
        router.refresh();
      },
    );
  };

  return (
    <form ref={form} method="post" onSubmit={stop} noValidate className="stack gap-3.5">
      <Field
        label={t.stopField}
        name="stopPhone"
        type="tel"
        autoComplete="off"
        maxLength={20}
        placeholder="01XXXXXXXXX"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        problem={isWrong("phone") && t.phoneProblem}
      />
      {failure && !isWrong("phone") && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <button type="submit" className="btn btn-white" aria-disabled={pending}>
        {t.stop}
      </button>
      <p role="status" className="text-on-ink">
        {done}
      </p>
    </form>
  );
}
