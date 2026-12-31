"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { confirmAppAction, startAppAction } from "@/app/[lang]/dashboard/security/_action";
import { CopyBox } from "@/components/shared/CopyBox";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import type { AppSetup as Setup } from "@/types/security.types";
import { BackupCodes } from "./BackupCodes";
import type { SecurityWords } from "./securityWords";

/** First the password, then the code to scan, the backup codes and the first code from the app. Only that last one turns it on. */
export function AppSetup({ onDone, ...words }: SecurityWords & { onDone: () => void }) {
  const { lang, t, errors } = words;
  const [setup, setSetup] = useState<Setup | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);

  useEffect(() => {
    if (setup) title.current?.focus();
  }, [setup]);

  if (!setup)
    return (
      <div className="stack gap-4">
        <p>{t.setup.startText}</p>
        <PasswordForm {...words} submitLabel={t.setup.start} action={(read) => startAppAction({ password: read("password") })} onDone={setSetup} />
      </div>
    );

  const confirm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const code = String(new FormData(event.currentTarget).get("code"));
    submit(() => confirmAppAction({ code }), onDone);
  };
  const { qr } = setup;
  return (
    <div className="stack gap-6">
      <section className="stack gap-3">
        <h4 ref={title} tabIndex={-1} className="font-semibold outline-none">
          {t.setup.scan}
        </h4>
        <svg
          role="img"
          aria-label={t.setup.qr}
          viewBox={`0 0 ${qr.size} ${qr.size}`}
          shapeRendering="crispEdges"
          className="w-55 max-w-full rounded-well bg-white"
        >
          <path d={qr.path} />
        </svg>
        <a href={setup.url} className="btn btn-black self-start md:hidden">
          {t.setup.open}
        </a>
        <p>{t.setup.secret}</p>
        <CopyBox label={t.setup.secret} value={setup.secret} t={t} />
      </section>
      <section className="stack gap-3">
        <h4 className="font-semibold">{t.setup.codes}</h4>
        <BackupCodes t={t} codes={setup.backupCodes} />
      </section>
      <form ref={form} method="post" onSubmit={confirm} noValidate className="stack gap-3">
        <h4 className="font-semibold">{t.setup.first}</h4>
        <Field
          label={t.setup.firstLabel}
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={10}
          hint={t.setup.note}
          problem={isWrong("code") && t.setup.firstProblem}
        />
        {failure && !failure.fields?.length && (
          <p role="alert" className="font-medium">
            {failureText(lang, errors, failure)}
          </p>
        )}
        <button type="submit" className="btn btn-black self-start" aria-disabled={pending}>
          {t.setup.confirm}
        </button>
      </form>
    </div>
  );
}
