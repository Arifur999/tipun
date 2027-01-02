"use client";

import { startGoogleAction } from "@/app/[lang]/(auth)/_action";
import { GoogleIcon } from "@/components/shared/BrandIcons";
import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import { visit } from "@/lib/leaveTo";

/** Stands above a form, as the other way in. */
export function GoogleButton({ lang, t, errors }: { lang: Lang; t: AuthCopy["google"]; errors: ErrorsCopy }) {
  const { pending, failure, submit } = useSubmit();
  return (
    <>
      <button
        type="button"
        className="btn btn-big btn-white"
        aria-disabled={pending}
        onClick={() =>
          submit(
            () => startGoogleAction({ language: lang }),
            ({ url }) => visit(url),
          )
        }
      >
        <GoogleIcon />
        {t.button}
      </button>
      {failure && (
        <p role="alert" className="auth-problem">
          {failureText(lang, errors, failure)}
        </p>
      )}
      <p className="auth-or">{t.or}</p>
    </>
  );
}
