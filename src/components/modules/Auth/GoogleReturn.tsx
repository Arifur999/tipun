"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import { failureText } from "@/lib/failureText";
import { finishGoogle, type GoogleBack } from "@/lib/googleBack";
import { localHref, type Lang } from "@/lib/i18n";
import { leaveTo } from "@/lib/leaveTo";
import { takeCursor } from "@/lib/takeCursor";
import { SecondStep } from "./SecondStep";
import { SignupFlow } from "./SignupFlow";

/** Back from Google: on to the code, to the sign up form, or to where they came from. */
export function GoogleReturn({ lang, t, errors }: { lang: Lang; t: AuthCopy; errors: ErrorsCopy }) {
  const [back, setBack] = useState<GoogleBack | null>(null);

  useEffect(() => {
    let isHere = true;
    finishGoogle().then((answer) => {
      if (!isHere) return;
      if (answer) setBack(answer);
      else leaveTo(localHref(lang, "/login"));
    });
    return () => {
      isHere = false;
    };
  }, [lang]);

  const step = back?.result.success ? back.result.data : null;
  // Nothing to ask here any more: the panel opens, or the page that shows it is connected
  const next = step?.step === "done" ? "/dashboard" : step?.step === "connected" ? "/dashboard/security" : null;
  useEffect(() => {
    if (next) leaveTo(localHref(lang, next));
  }, [lang, next]);

  if (back && !back.result.success) {
    const [href, label] = back.fromSecurity ? ["/dashboard/security", t.google.toSecurity] : ["/login", t.forgot.back];
    return (
      <div className="auth-form">
        <h1 className="t1 outline-none" tabIndex={-1} ref={takeCursor}>
          {t.google.failed}
        </h1>
        <p role="alert" className="auth-problem">
          {failureText(lang, errors, back.result)}
        </p>
        <Link href={localHref(lang, href)} className="btn btn-big btn-black">
          {label}
        </Link>
      </div>
    );
  }
  if (step?.step === "new") return <SignupFlow lang={lang} t={t} errors={errors} googleEmail={step.email} />;
  if (step?.step === "code" || step?.step === "app")
    return <SecondStep lang={lang} t={t} errors={errors} first={step} onBack={() => leaveTo(localHref(lang, "/login"))} />;
  return (
    <div className="auth-form" role="status">
      <h1 className="t1">{t.google.wait}</h1>
      <p className="text-muted">{t.google.waitText}</p>
    </div>
  );
}
