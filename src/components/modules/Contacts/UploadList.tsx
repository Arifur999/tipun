"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ContactsCopy } from "@/copy/contacts";
import type { ErrorsCopy } from "@/copy/errors";
import { formatNumber } from "@/lib/format";
import { localHref, type Lang } from "@/lib/i18n";
import { NumberFileError, readNumberFile, type FileProblem, type FoundPeople } from "@/lib/numberFile";
import type { SavedList } from "@/types/contacts.types";
import { MAX_PEOPLE } from "@/zod/contacts.validation";
import { DropFile } from "./DropFile";
import { FoundList } from "./FoundList";

type Step = { at: "empty"; problem?: FileProblem; saved?: SavedList } | { at: "reading" } | { at: "found"; file: string; found: FoundPeople };

/** Pick a file, see what is in it, then save it as a list. Nothing is sent before "save". */
export function UploadList({ lang, t, errors }: { lang: Lang; t: ContactsCopy; errors: ErrorsCopy }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>({ at: "empty" });
  const max = formatNumber(lang, MAX_PEOPLE);

  const read = async (file: File) => {
    setStep({ at: "reading" });
    try {
      setStep({ at: "found", file: file.name, found: await readNumberFile(file) });
    } catch (error) {
      setStep({ at: "empty", problem: error instanceof NumberFileError ? error.problem : "UNREADABLE" });
    }
  };

  const onSaved = (saved: SavedList) => {
    setStep({ at: "empty", saved });
    router.refresh();
  };

  return (
    <section className="card stack min-w-0 flex-[6_1_400px] gap-4 md:p-7">
      <h2 className="t2">{t.upload}</h2>
      {step.at === "found" ? (
        <FoundList lang={lang} t={t} errors={errors} file={step.file} found={step.found} onSaved={onSaved} onCancel={() => setStep({ at: "empty" })} />
      ) : (
        <DropFile t={t} max={max} busy={step.at === "reading"} onFile={read} />
      )}
      <div role="status">
        {step.at === "empty" && step.saved && (
          <p className="row gap-3 font-medium">
            {t.saved.replace("{count}", formatNumber(lang, step.saved.people))}
            <Link href={localHref(lang, `/dashboard/contacts/${step.saved.id}`)} className="btn btn-white">
              {t.open}
            </Link>
          </p>
        )}
      </div>
      {step.at === "empty" && step.problem && (
        <p role="alert" className="font-medium">
          {t.problems[step.problem].replace("{max}", max)}
        </p>
      )}
      <div className="row mt-auto justify-between gap-x-5 gap-y-2 text-[15px]">
        <span className="text-muted">{t.agreed}</span>
        <a href="/number-list-sample.csv" className="underline underline-offset-4" download>
          {t.sample}
        </a>
      </div>
    </section>
  );
}
