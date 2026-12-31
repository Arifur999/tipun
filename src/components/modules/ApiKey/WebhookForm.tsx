"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { changeSecretAction, removeWebhookAction, saveWebhookAction, testWebhookAction } from "@/app/[lang]/dashboard/api-keys/_action";
import { AskPassword } from "@/components/shared/AskPassword";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { CopyBox } from "@/components/shared/CopyBox";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import type { ApiKeysCopy } from "@/copy/apiKeys";
import type { ErrorsCopy } from "@/copy/errors";
import { useFocusProblem } from "@/hooks/useFocusProblem";
import { useSubmit } from "@/hooks/useSubmit";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import type { NewSecret, Webhook } from "@/types/apikey.types";

interface WebhookFormProps {
  lang: Lang;
  t: ApiKeysCopy;
  errors: ErrorsCopy;
  webhook: Webhook | null;
}

function answerText(t: ApiKeysCopy["webhook"]["answers"], status: number | null) {
  if (status === null) return t.none;
  return (status >= 200 && status < 300 ? t.fine : t.wrong).replace("{status}", String(status));
}

/** The address we tell what happened, and the secret that proves it was us. */
export function WebhookForm({ lang, t: copy, errors, webhook }: WebhookFormProps) {
  const t = copy.webhook;
  const router = useRouter();
  const [url, setUrl] = useState(webhook?.url ?? "");
  const [secret, setSecret] = useUntilLeave("");
  const [said, setSaid] = useState("");
  const [isChanging, setChanging] = useUntilLeave(false);
  const { pending, failure, submit, isWrong } = useSubmit();
  const form = useFocusProblem(failure);
  const isNew = url.trim() !== webhook?.url;

  const showSecret = (made: NewSecret) => {
    setSaid("");
    setSecret(made.secret ?? "");
    setChanging(false);
  };

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const password = String(new FormData(event.currentTarget).get("password") ?? "");
    setSaid("");
    submit(
      () => saveWebhookAction({ url, password }),
      (made) => {
        setUrl(url.trim());
        // A new address keeps the secret, so one that is still on the screen stays right
        if (made.secret) showSecret(made);
        else setSaid(t.saved);
        router.refresh();
      },
    );
  };

  const test = () => {
    if (pending) return;
    setSaid("");
    submit(testWebhookAction, ({ status }) => {
      setSaid(answerText(t.answers, status));
      router.refresh();
    });
  };

  return (
    <div className="stack gap-4">
      <form ref={form} method="post" onSubmit={save} noValidate className="stack gap-3">
        <Field
          label={t.url}
          name="webhookUrl"
          type="url"
          autoComplete="off"
          maxLength={500}
          placeholder="https://shop.example.com/hooks/tipun"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          problem={isWrong("url") && t.urlProblem}
        />
        {isNew && (
          <>
            <AskPassword t={copy} failure={failure} />
            <button type="submit" className="btn btn-black self-start" aria-disabled={pending}>
              {t.save}
            </button>
          </>
        )}
      </form>
      {secret && (
        <div className="well stack gap-3">
          <h3 className="font-semibold">{t.madeTitle}</h3>
          <p>
            <strong>{copy.made.strong}</strong> {t.madeText}
          </p>
          <CopyBox label={t.madeTitle} value={secret} t={copy} />
        </div>
      )}
      {webhook && (
        <>
          {!secret && (
            <p>
              {t.secret}: <code>whsec_...{webhook.ending}</code>
            </p>
          )}
          <div className="row gap-3">
            <button type="button" className="btn btn-black" aria-disabled={pending} disabled={isNew} onClick={test}>
              {t.test}
            </button>
            {!webhook.oldSecretUntil && (
              <button type="button" className="btn btn-white" aria-expanded={isChanging} onClick={() => setChanging(!isChanging)}>
                {t.change}
              </button>
            )}
            <ConfirmButton
              lang={lang}
              errors={errors}
              label={t.remove}
              sure={t.removeSure}
              no={copy.no}
              action={removeWebhookAction}
              onDone={() => {
                setUrl("");
                setSecret("");
                setSaid("");
              }}
            />
          </div>
          {isChanging && !webhook.oldSecretUntil && (
            <div className="well">
              <PasswordForm
                {...{ lang, errors }}
                t={copy}
                submitLabel={t.changeSure}
                action={(read) => changeSecretAction({ password: read("password") })}
                onDone={(made) => {
                  showSecret(made);
                  router.refresh();
                }}
              />
            </div>
          )}
        </>
      )}
      {failure && !failure.fields?.length && failure.code !== "WRONG_PASSWORD" && (
        <p role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <p role="status" className="empty:sr-only">
        {said}
      </p>
    </div>
  );
}
