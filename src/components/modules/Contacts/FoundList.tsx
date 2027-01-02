"use client";

import { useState, type FormEvent } from "react";
import { saveListAction } from "@/app/[lang]/dashboard/contacts/_action";
import { Field } from "@/components/shared/Field";
import type { ContactsCopy } from "@/copy/contacts";
import type { ErrorsCopy } from "@/copy/errors";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { cleanName, type FoundPeople as Found } from "@/lib/numberFile";
import type { SavedList } from "@/types/contacts.types";
import { MAX_LIST_NAME } from "@/zod/contacts.validation";
import { FoundPeople } from "./FoundPeople";

interface FoundListProps {
  lang: Lang;
  t: ContactsCopy;
  errors: ErrorsCopy;
  file: string;
  found: Found;
  onSaved: (saved: SavedList) => void;
  onCancel: () => void;
}

/** What is in the file, and a name to save it under. */
export function FoundList({ lang, t, errors, file, found, onSaved, onCancel }: FoundListProps) {
  const [name, setName] = useState(() => cleanName(file.replace(/\.[^.]+$/, ""), MAX_LIST_NAME));
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);
  const nameTaken = failure?.code === "ALREADY_EXISTS";

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (name.trim()) submit(() => saveListAction({ name, people: found.people }), onSaved);
    else document.getElementsByName("listName")[0]?.focus();
  };

  return (
    <form ref={form} method="post" onSubmit={save} noValidate className="well stack gap-3 md:p-5">
      <FoundPeople lang={lang} t={t} file={file} found={found} />
      <Field
        label={t.listName}
        name="listName"
        autoComplete="off"
        maxLength={MAX_LIST_NAME}
        value={name}
        onChange={(event) => setName(event.target.value)}
        problem={(nameTaken && t.nameTaken) || (!name.trim() && t.nameNeeded) || (isWrong("name") && t.nameProblem)}
      />
      {failure && !nameTaken && !isWrong("name") && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <div className="row gap-2.5">
        <button type="submit" className="btn btn-black" aria-disabled={pending}>
          {t.save.replace("{count}", formatNumber(lang, found.people.length))}
        </button>
        <button type="button" className="btn btn-white" aria-disabled={pending} onClick={() => !pending && onCancel()}>
          {t.cancel}
        </button>
      </div>
    </form>
  );
}
