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
import { cleanName, type FoundPeople } from "@/lib/numberFile";
import type { SavedList } from "@/types/contacts.types";
import { MAX_LIST_NAME } from "@/zod/contacts.validation";

const LINES_SHOWN = 10;
const PEOPLE_SHOWN = 3;

interface FoundListProps {
  lang: Lang;
  t: ContactsCopy;
  errors: ErrorsCopy;
  file: string;
  found: FoundPeople;
  onSaved: (saved: SavedList) => void;
  onCancel: () => void;
}

/** What is in the file, before anything is saved. */
export function FoundList({ lang, t, errors, file, found, onSaved, onCancel }: FoundListProps) {
  const [name, setName] = useState(() => cleanName(file.replace(/\.[^.]+$/, ""), MAX_LIST_NAME));
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);
  const count = (value: number) => formatNumber(lang, value);
  const nameTaken = failure?.code === "ALREADY_EXISTS";
  const lines = found.wrongLines.slice(0, LINES_SHOWN).map(count).join(", ") + (found.wrongLines.length > LINES_SHOWN ? " …" : "");

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (name.trim()) submit(() => saveListAction({ name, people: found.people }), onSaved);
    else document.getElementsByName("listName")[0]?.focus();
  };

  return (
    <form ref={form} method="post" onSubmit={save} noValidate className="well stack gap-3 md:p-5">
      <div role="status" className="stack gap-3">
        <strong className="text-lg break-words">{t.found.replace("{rows}", count(found.rows)).replace("{file}", () => file)}</strong>
        <div className="row gap-2">
          <span className="chip chip-ink">{t.good.replace("{count}", count(found.people.length))}</span>
          {found.repeated > 0 && <span className="chip chip-line">{t.repeated.replace("{count}", count(found.repeated))}</span>}
          {found.wrongLines.length > 0 && <span className="chip chip-line">{t.wrong.replace("{count}", count(found.wrongLines.length))}</span>}
        </div>
      </div>
      <div className="stack gap-2">
        <p className="text-muted">{t.firstOnes}</p>
        <ul className="stack gap-1">
          {found.people.slice(0, PEOPLE_SHOWN).map((person) => (
            <li key={person.phone} className="row gap-x-4 gap-y-0">
              <span className="num">{person.phone}</span>
              <strong className="min-w-0 break-words">{person.name || t.noName}</strong>
            </li>
          ))}
        </ul>
      </div>
      {lines && <p>{t.wrongLines.replace("{lines}", lines)}</p>}
      <p className="text-muted">{t.leftOut}</p>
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
          {t.save.replace("{count}", count(found.people.length))}
        </button>
        <button type="button" className="btn btn-white" aria-disabled={pending} onClick={() => !pending && onCancel()}>
          {t.cancel}
        </button>
      </div>
    </form>
  );
}
