"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { changeKeyAction } from "@/app/[lang]/dashboard/api-keys/_action";
import { AskPassword } from "@/components/shared/AskPassword";
import type { ApiKeysCopy } from "@/copy/apiKeys";
import type { ErrorsCopy } from "@/copy/errors";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import type { ApiKey } from "@/types/apikey.types";
import { KeyFields } from "./KeyFields";

/** Another name, other servers or another limit for a key that stays the same. */
export function EditKeyForm({ lang, t, errors, apiKey }: { lang: Lang; t: ApiKeysCopy; errors: ErrorsCopy; apiKey: ApiKey }) {
  const { id, kind, name, allowedIps, dailyLimit } = apiKey;
  const router = useRouter();
  const [values, setValues] = useState({ name, allowedIps: allowedIps.join(", "), dailyLimit: String(Number(dailyLimit)) });
  const [saved, setSaved] = useState(false);
  /** A new box for the password after every save */
  const [saves, setSaves] = useState(0);
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const password = String(new FormData(event.currentTarget).get("password") ?? "");
    setSaved(false);
    submit(
      () => changeKeyAction(kind === "LIVE" ? { kind, id, ...values, password } : { kind, id, name: values.name }),
      () => {
        setSaved(true);
        setSaves(saves + 1);
        router.refresh();
      },
    );
  };

  return (
    <form ref={form} method="post" onSubmit={save} noValidate className="card stack max-w-[640px] gap-4 md:p-7">
      <div>
        <h2 className="t2">{kind === "LIVE" ? t.one.title : t.one.testTitle}</h2>
        <p className="text-muted">{t.one.same}</p>
      </div>
      <KeyFields
        t={t.form}
        isLive={kind === "LIVE"}
        values={values}
        onChange={(next) => {
          setValues(next);
          setSaved(false);
        }}
        isWrong={isWrong}
      />
      {kind === "LIVE" && <AskPassword key={saves} t={t} failure={failure} />}
      {failure && failure.code !== "WRONG_PASSWORD" && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <div className="row gap-3">
        <button type="submit" className="btn btn-big btn-black" aria-disabled={pending}>
          {t.one.save}
        </button>
        <p role="status">{saved && t.one.saved}</p>
      </div>
    </form>
  );
}
