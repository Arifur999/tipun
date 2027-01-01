"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { addPersonAction } from "@/app/[lang]/dashboard/contacts/_action";
import { Field } from "@/components/shared/Field";
import type { ContactsCopy } from "@/copy/contacts";
import type { ErrorsCopy } from "@/copy/errors";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import { MAX_NAME } from "@/zod/contacts.validation";

const EMPTY = { name: "", phone: "" };

export function PersonForm({ lang, t, errors, listId }: { lang: Lang; t: ContactsCopy; errors: ErrorsCopy; listId: string }) {
  const router = useRouter();
  const [person, setPerson] = useState(EMPTY);
  const [done, setDone] = useState("");
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);
  const alreadyIn = failure?.code === "ALREADY_EXISTS";

  const add = (event: FormEvent) => {
    event.preventDefault();
    if (pending) return;
    setDone("");
    submit(
      () => addPersonAction({ listId, ...person }),
      () => {
        setDone(t.personAdded.replace("{phone}", person.phone));
        setPerson(EMPTY);
        router.refresh();
      },
    );
  };

  return (
    <section className="card stack gap-3">
      <h2 className="t2">{t.addPerson}</h2>
      <form ref={form} method="post" onSubmit={add} noValidate className="row items-start gap-3">
        <div className="min-w-0 flex-[1_1_200px]">
          <Field
            label={t.name}
            name="personName"
            autoComplete="off"
            maxLength={MAX_NAME}
            value={person.name}
            onChange={(event) => setPerson({ ...person, name: event.target.value })}
            problem={isWrong("name") && t.nameProblem}
          />
        </div>
        <div className="min-w-0 flex-[1_1_200px]">
          <Field
            label={t.phone}
            name="personPhone"
            type="tel"
            autoComplete="off"
            maxLength={20}
            placeholder="01XXXXXXXXX"
            value={person.phone}
            onChange={(event) => setPerson({ ...person, phone: event.target.value })}
            problem={(isWrong("phone") && t.phoneProblem) || (alreadyIn && t.alreadyIn)}
          />
        </div>
        <button type="submit" className="btn btn-black sm:mt-[30px]" aria-disabled={pending}>
          {t.add}
        </button>
      </form>
      {failure && !isWrong("name") && !isWrong("phone") && !alreadyIn && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <p role="status" className="empty:sr-only">
        {done}
      </p>
    </section>
  );
}
