"use client";

import type { FormEvent } from "react";
import { renameListAction } from "@/app/[lang]/dashboard/contacts/_action";
import { Field } from "@/components/shared/Field";
import type { ContactsCopy } from "@/copy/contacts";
import type { ErrorsCopy } from "@/copy/errors";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import { MAX_LIST_NAME } from "@/zod/contacts.validation";

interface RenameFormProps {
  lang: Lang;
  t: ContactsCopy;
  errors: ErrorsCopy;
  listId: string;
  name: string;
  onDone: () => void;
}

/** Another name for a list. */
export function RenameForm({ lang, t, errors, listId, name, onDone }: RenameFormProps) {
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);
  const nameTaken = failure?.code === "ALREADY_EXISTS";
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const typed = new FormData(event.currentTarget);
    submit(() => renameListAction({ id: listId, name: String(typed.get("name") ?? "") }), onDone);
  };
  return (
    <form ref={form} method="post" onSubmit={save} noValidate className="stack gap-4">
      <Field
        label={t.listName}
        name="name"
        autoComplete="off"
        maxLength={MAX_LIST_NAME}
        defaultValue={name}
        problem={(nameTaken && t.nameTaken) || (isWrong("name") && t.listNameProblem)}
      />
      {failure && !nameTaken && !isWrong("name") && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <button type="submit" className="btn btn-black self-start" aria-disabled={pending}>
        {t.saveName}
      </button>
    </form>
  );
}
