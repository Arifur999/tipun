"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { createKeyAction } from "@/app/[lang]/dashboard/api-keys/_action";
import { AskPassword } from "@/components/shared/AskPassword";
import { CopyBox } from "@/components/shared/CopyBox";
import type { ApiKeysCopy } from "@/copy/apiKeys";
import type { ErrorsCopy } from "@/copy/errors";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import type { KeyKind } from "@/types/apikey.types";
import { KeyFields, type KeyValues } from "./KeyFields";

const EMPTY: KeyValues = { name: "", allowedIps: "", dailyLimit: "300" };

/** Makes a key, then shows it this one time in the place of the form. */
export function NewKeyCard({ lang, t, errors }: { lang: Lang; t: ApiKeysCopy; errors: ErrorsCopy }) {
  const router = useRouter();
  const [kind, setKind] = useState<KeyKind>("LIVE");
  const [values, setValues] = useState(EMPTY);
  const [newKey, setNewKey] = useUntilLeave("");
  const title = useRef<HTMLHeadingElement>(null);
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);

  useEffect(() => {
    if (newKey) title.current?.focus();
  }, [newKey]);

  const create = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password") ?? "");
    submit(
      () => createKeyAction(kind === "LIVE" ? { kind, ...values, password } : { kind, name: values.name }),
      ({ key }) => {
        setNewKey(key);
        setValues(EMPTY);
        router.refresh();
      },
    );
  };

  if (newKey)
    return (
      <section className="card stack min-w-0 flex-[6_1_380px] gap-4 md:p-7">
        <h2 ref={title} tabIndex={-1} className="t2 outline-none">
          {t.made.title}
        </h2>
        <p>
          <strong>{t.made.strong}</strong> {t.made.text}
        </p>
        <CopyBox label={t.made.label} value={newKey} t={t} />
        <button type="button" className="btn btn-white self-start" onClick={() => setNewKey("")}>
          {t.made.done}
        </button>
      </section>
    );

  return (
    <section className="card min-w-0 flex-[6_1_380px] md:p-7">
      <form ref={form} method="post" onSubmit={create} noValidate className="stack gap-4">
        <h2 className="t2">{t.form.title}</h2>
        <div className="stack gap-2">
          <div className="seg self-start" role="group" aria-label={t.form.kind}>
            {(["LIVE", "TEST"] as const).map((choice) => (
              <button key={choice} type="button" aria-pressed={choice === kind} onClick={() => setKind(choice)}>
                {t.form.kinds[choice]}
              </button>
            ))}
          </div>
          <p className="text-muted">{t.form.kindText[kind]}</p>
        </div>
        <KeyFields t={t.form} isLive={kind === "LIVE"} values={values} onChange={setValues} isWrong={isWrong} />
        {kind === "LIVE" && <AskPassword t={t} failure={failure} />}
        {failure && failure.code !== "WRONG_PASSWORD" && (
          <p role="alert" className="font-medium">
            {failureText(lang, errors, failure)}
          </p>
        )}
        <button type="submit" className="btn btn-big btn-black self-start" aria-disabled={pending}>
          {t.form.create}
        </button>
      </form>
    </section>
  );
}
