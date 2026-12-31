"use client";

import Link from "next/link";
import { useState } from "react";
import { resendConfirmMailAction } from "@/app/[lang]/dashboard/_action";
import type { ErrorsCopy } from "@/copy/errors";
import type { PanelCopy } from "@/copy/panel";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import { localHref, type Lang } from "@/lib/i18n";

/** Reminds the person that their email is not confirmed, until it is. */
export function ConfirmNotice({ lang, t, errors, email }: { lang: Lang; t: PanelCopy; errors: ErrorsCopy; email: string }) {
  const [sent, setSent] = useState(false);
  const { pending, failure, submit } = useSubmit();
  return (
    <section className="card row justify-between gap-x-6 gap-y-3">
      <div className="min-w-0 flex-[1_1_320px]">
        <h2 className="font-semibold">{t.confirmTitle}</h2>
        <p className="break-words text-muted">{t.confirmText.replace("{email}", () => email)}</p>
        <p role="status" className="font-medium">
          {failure ? failureText(lang, errors, failure) : sent && t.confirmSent}
        </p>
      </div>
      <div className="row gap-2">
        <Link href={localHref(lang, "/dashboard/security")} className="btn btn-white">
          {t.confirmWrong}
        </Link>
        <button type="button" className="btn btn-black" aria-disabled={pending} onClick={() => submit(resendConfirmMailAction, () => setSent(true))}>
          {t.confirmResend}
        </button>
      </div>
    </section>
  );
}
