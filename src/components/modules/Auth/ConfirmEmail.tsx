"use client";

import Link from "next/link";
import { useState } from "react";
import { confirmEmailAction } from "@/app/[lang]/(auth)/_action";
import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { localHref, type Lang } from "@/lib/i18n";
import { linkToken } from "@/lib/linkToken";
import { AuthForm } from "./AuthForm";

/** Asks for a click, because some mail programs open every link by themselves to check it. */
export function ConfirmEmail({ lang, t: copy, errors }: { lang: Lang; t: AuthCopy; errors: ErrorsCopy }) {
  const t = copy.confirm;
  const [done, setDone] = useState(false);
  const { pending, failure, submit } = useSubmit();
  const openPanel = (
    <Link href={localHref(lang, "/dashboard")} className={`btn self-start ${done ? "btn-big btn-black" : "btn-white"}`}>
      {t.open}
    </Link>
  );

  if (done)
    return (
      <div className="auth-form" role="status">
        <h1 className="t1">{t.doneTitle}</h1>
        {openPanel}
      </div>
    );

  return (
    <AuthForm
      lang={lang}
      errors={errors}
      failure={failure}
      pending={pending}
      submitLabel={t.submit}
      onSubmit={() =>
        submit(
          () => confirmEmailAction(linkToken()),
          () => setDone(true),
        )
      }
      footer={
        failure?.code === "LINK_EXPIRED" && (
          <>
            <p>{t.expiredHelp}</p>
            {openPanel}
          </>
        )
      }
    >
      <h1 className="t1">{t.title}</h1>
      <p className="text-muted">{t.text}</p>
    </AuthForm>
  );
}
