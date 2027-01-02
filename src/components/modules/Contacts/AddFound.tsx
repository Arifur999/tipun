"use client";

import { addPeopleAction } from "@/app/[lang]/dashboard/contacts/_action";
import type { ContactsCopy } from "@/copy/contacts";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { FoundPeople as Found } from "@/lib/numberFile";
import { FoundPeople } from "./FoundPeople";

interface AddFoundProps {
  lang: Lang;
  t: ContactsCopy;
  errors: ErrorsCopy;
  listId: string;
  file: string;
  found: Found;
  /** Gets what to say about it */
  onAdded: (said: string) => void;
  onCancel: () => void;
}

/** What is in the file, and a button that adds it to a list there is. */
export function AddFound({ lang, t, errors, listId, file, found, onAdded, onCancel }: AddFoundProps) {
  const { pending, failure, submit } = useSubmit();
  const count = (value: number) => formatNumber(lang, value);
  const add = () =>
    submit(
      () => addPeopleAction({ listId, people: found.people }),
      ({ people, already }) =>
        onAdded(t.fileAdded.replace("{count}", count(people)) + (already > 0 ? ` ${t.fileKnown.replace("{count}", count(already))}` : "")),
    );
  return (
    <div className="stack gap-3">
      <FoundPeople lang={lang} t={t} file={file} found={found} />
      {failure && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <div className="row gap-2.5">
        <button type="button" className="btn btn-black" aria-disabled={pending} onClick={add}>
          {t.addFound.replace("{count}", count(found.people.length))}
        </button>
        <button type="button" className="btn btn-white" aria-disabled={pending} onClick={() => !pending && onCancel()}>
          {t.cancel}
        </button>
      </div>
    </div>
  );
}
