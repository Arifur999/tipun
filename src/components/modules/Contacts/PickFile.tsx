"use client";

import { useState, type ReactNode } from "react";
import type { ContactsCopy } from "@/copy/contacts";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { NumberFileError, readNumberFile, type FileProblem, type FoundPeople } from "@/lib/numberFile";
import { MAX_PEOPLE } from "@/zod/contacts.validation";
import { DropFile } from "./DropFile";

type Step = { at: "empty"; problem?: FileProblem } | { at: "reading" } | { at: "found"; file: string; found: FoundPeople };

interface PickFileProps {
  lang: Lang;
  t: ContactsCopy;
  /** Something new was picked, so what was said about the last file is over */
  onPick?: () => void;
  /** What is shown once the file was read. `again` goes back to picking one. */
  children: (file: string, found: FoundPeople, again: () => void) => ReactNode;
}

/** Pick a file, and see what is in it. Nothing is sent from here. */
export function PickFile({ lang, t, onPick, children }: PickFileProps) {
  const [step, setStep] = useState<Step>({ at: "empty" });
  const max = formatNumber(lang, MAX_PEOPLE);

  const read = async (file: File) => {
    onPick?.();
    setStep({ at: "reading" });
    try {
      setStep({ at: "found", file: file.name, found: await readNumberFile(file) });
    } catch (error) {
      setStep({ at: "empty", problem: error instanceof NumberFileError ? error.problem : "UNREADABLE" });
    }
  };

  if (step.at === "found") return children(step.file, step.found, () => setStep({ at: "empty" }));
  return (
    <>
      <DropFile t={t} max={max} busy={step.at === "reading"} onFile={read} />
      {step.at === "empty" && step.problem && (
        <p role="alert" className="font-medium">
          {t.problems[step.problem].replace("{max}", max)}
        </p>
      )}
    </>
  );
}
