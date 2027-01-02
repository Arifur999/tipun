"use client";

import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import { useGoogleLogin } from "@/hooks/useGoogleLogin";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";

/** Whose Google account the sign up form is for, and the way out when it is not theirs. */
export function GooglePerson({ lang, t, errors, email }: { lang: Lang; t: AuthCopy["google"]; errors: ErrorsCopy; email: string }) {
  const { pending, failure, go } = useGoogleLogin(lang);
  return (
    <div className="well">
      <p className="font-semibold break-words">{email}</p>
      <p className="text-muted">{t.newText}</p>
      <button type="button" className="auth-link" aria-disabled={pending} onClick={go}>
        {t.other}
      </button>
      {failure && (
        <p role="alert" className="font-semibold">
          {failureText(lang, errors, failure)}
        </p>
      )}
    </div>
  );
}
