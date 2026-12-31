"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type { ErrorsCopy } from "@/copy/errors";
import type { KycCopy } from "@/copy/kyc";
import { STEP_FILES } from "@/data/kycFiles";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { KycFileKind, KycStep } from "@/types/kyc.types";
import { PaperRow } from "./PaperRow";

/** What both steps share. Files are sent one by one as they are chosen, so nothing is lost when something goes wrong at the end. */
export interface StepFormProps {
  lang: Lang;
  t: KycCopy;
  errors: ErrorsCopy;
  /** The files we already have */
  files: KycFileKind[];
  /** Why the step came back */
  reason: string | null;
}

interface PaperFormProps extends StepFormProps {
  step: KycStep;
  title: string;
  note?: string;
  /** What went wrong with the last try, in words */
  problem: string | null;
  pending: boolean;
  onSubmit: () => void;
  /** The fields above the files */
  children: ReactNode;
}

export function PaperForm({ lang, t, errors, step, title, note, files, reason, problem, pending, onSubmit, children }: PaperFormProps) {
  const [have, setHave] = useState(files);
  const [tried, setTried] = useState(false);
  const { needed, extra } = STEP_FILES[step];
  const left = needed.filter((kind) => !have.includes(kind));

  const send = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    if (left.length === 0) onSubmit();
  };

  return (
    <form onSubmit={send} noValidate className="card stack gap-5 md:p-7">
      <div className="stack gap-2">
        <h2 className="t2">{title}</h2>
        {note && <p className="text-muted">{note}</p>}
      </div>
      {reason && (
        <div className="rounded-well border border-ink p-4">
          <h3 className="font-semibold">{t.sentBack}</h3>
          <p className="break-words">{reason}</p>
        </div>
      )}
      {children}
      <ul className="stack gap-3">
        {[...needed, ...extra].map((kind) => (
          <PaperRow
            key={kind}
            lang={lang}
            t={t}
            errors={errors}
            step={step}
            kind={kind}
            needed={needed.includes(kind)}
            added={have.includes(kind)}
            onAdded={() => setHave((before) => (before.includes(kind) ? before : [...before, kind]))}
          />
        ))}
      </ul>
      <p role="status" className={tried && left.length > 0 ? "font-semibold" : "text-muted"}>
        {tried && left.length > 0
          ? t.left.replace("{names}", left.map((kind) => t.files[kind].name).join(", "))
          : t.count.replace("{all}", formatNumber(lang, needed.length)).replace("{done}", formatNumber(lang, needed.length - left.length))}
      </p>
      {problem && (
        <p role="alert" className="font-medium">
          {problem}
        </p>
      )}
      <button type="submit" className="btn btn-big btn-black self-start" disabled={pending}>
        {t.submit}
      </button>
    </form>
  );
}
