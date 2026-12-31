"use client";

import { useState, type ChangeEvent } from "react";
import { saveFileAction } from "@/app/[lang]/dashboard/kyc/_action";
import type { ErrorsCopy } from "@/copy/errors";
import type { KycCopy } from "@/copy/kyc";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import { readPaper } from "@/lib/paperFile";
import type { KycFileKind, KycStep } from "@/types/kyc.types";
import { FILE_TYPES } from "@/zod/kyc.validation";

interface PaperRowProps {
  lang: Lang;
  t: KycCopy;
  errors: ErrorsCopy;
  step: KycStep;
  kind: KycFileKind;
  needed: boolean;
  added: boolean;
  onAdded: () => void;
}

/** One paper: what it has to be, whether we have it, and a button that sends it right away. */
export function PaperRow({ lang, t, errors, step, kind, needed, added, onAdded }: PaperRowProps) {
  const [reading, setReading] = useState(false);
  const [problem, setProblem] = useState("");
  const { pending, failure, submit } = useSubmit();
  const { name, note } = t.files[kind];
  const isSelfie = kind === "SELFIE";
  const busy = reading || pending;
  const button = busy ? t.file.sending : added ? t.file.change : t.file.choose;

  const choose = async (event: ChangeEvent<HTMLInputElement>) => {
    const chosen = event.target.files?.[0];
    // Emptied, so the same file can be picked again
    event.target.value = "";
    if (!chosen || busy) return;
    setProblem("");
    setReading(true);
    const paper = await readPaper(chosen);
    setReading(false);
    if ("problem" in paper) return setProblem(t.file[paper.problem]);
    const form = new FormData();
    form.set("step", step);
    form.set("kind", kind);
    form.set("file", paper.file);
    submit(() => saveFileAction(form), onAdded);
  };

  return (
    <li className="well stack gap-2">
      <div className="row gap-3">
        <span className="min-w-0 flex-[1_1_200px]">
          <strong>{name}</strong>
          <br />
          <span className="text-[15px] text-muted">{note}</span>
        </span>
        <span role="status" className={`chip ${added ? "chip-ink" : "chip-line"}`}>
          <span className="sr-only">{name}: </span>
          {added ? t.file.added : needed ? t.file.missing : t.file.optional}
          {busy && <span className="sr-only">, {t.file.sending}</span>}
        </span>
        <label className="btn btn-white cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-aria-disabled:cursor-progress has-aria-disabled:opacity-55">
          <input
            type="file"
            accept={isSelfie ? "image/jpeg,image/png" : FILE_TYPES.join(",")}
            // Phones open the front camera right away
            capture={isSelfie ? "user" : undefined}
            className="sr-only"
            aria-label={`${name}: ${button}`}
            // Really disabled, it would lose the focus, and people without a mouse would start again at the top of the page
            aria-disabled={busy}
            onClick={(event) => busy && event.preventDefault()}
            onChange={choose}
          />
          <span aria-hidden="true">{button}</span>
        </label>
      </div>
      {(problem || failure) && (
        <p role="alert" className="font-medium">
          {problem || (failure && failureText(lang, errors, failure))}
        </p>
      )}
    </li>
  );
}
