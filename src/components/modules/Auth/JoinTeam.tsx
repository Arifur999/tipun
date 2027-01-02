"use client";

import { useId, useState } from "react";
import { joinTeamAction, lookAtInviteAction } from "@/app/[lang]/(auth)/_action";
import { Field } from "@/components/shared/Field";
import { PasswordField } from "@/components/shared/PasswordField";
import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import type { TeamCopy } from "@/copy/team";
import { useSubmit } from "@/hooks/useSubmit";
import { localHref, type Lang } from "@/lib/i18n";
import { leaveTo } from "@/lib/leaveTo";
import { linkToken } from "@/lib/linkToken";
import type { Invite } from "@/types/team.types";
import { AgreeText } from "./AgreeText";
import { AuthForm } from "./AuthForm";

/** Out here, so React runs it once. A new function on every render would take the cursor out of the form each time. */
const takeCursor = (title: HTMLElement | null) => title?.focus();

interface JoinTeamProps {
  lang: Lang;
  t: TeamCopy["join"];
  auth: AuthCopy;
  errors: ErrorsCopy;
}

/** First who it is from, then an email and a password. The link came by SMS, so the number is proven already. */
export function JoinTeam({ lang, t, auth, errors }: JoinTeamProps) {
  const [invite, setInvite] = useState<Invite | null>(null);
  const { pending, failure, submit, isWrong } = useSubmit();
  const terms = useId();
  const words = { lang, errors, failure, pending, footer: failure?.code === "LINK_EXPIRED" && <p>{t.expired}</p> };

  if (!invite)
    return (
      <AuthForm {...words} submitLabel={t.look} onSubmit={() => submit(() => lookAtInviteAction(linkToken()), setInvite)}>
        <h1 className="t1">{t.title}</h1>
        <p className="text-muted">{t.text}</p>
      </AuthForm>
    );

  const join = (form: FormData) =>
    submit(
      () => joinTeamAction({ ...Object.fromEntries(form), token: linkToken(), acceptedTerms: form.has("acceptedTerms"), language: lang }),
      () => leaveTo(localHref(lang, "/dashboard")),
    );
  return (
    <AuthForm key="join" {...words} submitLabel={t.submit} onSubmit={join}>
      {/* The button that was pressed is gone, so the cursor comes here */}
      <h1 className="t1 break-words" tabIndex={-1} ref={takeCursor}>
        {t.business.replace("{business}", () => invite.business)}
      </h1>
      <p className="break-words text-muted">{t.login.replace("{phone}", invite.phone).replace("{name}", () => invite.name)}</p>
      <Field
        label={auth.signup.email}
        name="email"
        type="email"
        placeholder={auth.emailPlaceholder}
        autoComplete="email"
        problem={isWrong("email") && auth.wrong.email}
      />
      <PasswordField
        label={auth.signup.password}
        name="password"
        placeholder={auth.signup.passwordPlaceholder}
        autoComplete="new-password"
        showLabel={auth.showPassword}
        problem={isWrong("password") && auth.wrong.newPassword}
      />
      <div>
        <label className="check">
          <input type="checkbox" name="acceptedTerms" aria-invalid={isWrong("acceptedTerms") || undefined} aria-describedby={terms} />
          <AgreeText lang={lang} t={auth.signup} />
        </label>
        <p id={terms} className="text-sm font-semibold">
          {isWrong("acceptedTerms") && auth.wrong.acceptedTerms}
        </p>
      </div>
    </AuthForm>
  );
}
