"use client";

import { useState } from "react";
import { finishLoginAction, resendLoginCodeAction } from "@/app/[lang]/(auth)/_action";
import type { AuthCopy } from "@/copy/auth";
import type { ErrorsCopy } from "@/copy/errors";
import { localHref, type Lang } from "@/lib/i18n";
import { leaveTo } from "@/lib/leaveTo";
import type { LoginStep } from "@/types/auth.types";
import { CodeStep } from "./CodeStep";

interface SecondStepProps {
  lang: Lang;
  t: AuthCopy;
  errors: ErrorsCopy;
  /** What the API said after the password, or after Google */
  first: LoginStep;
  onBack: () => void;
}

/** The code that a login needs on a new device. */
export function SecondStep({ lang, t: copy, errors, first, onBack }: SecondStepProps) {
  const { login: t, wrong } = copy;
  const [way, setWay] = useState<"sms" | "app" | "backup">(first.step === "app" ? "app" : "sms");

  const ways = {
    sms: { title: t.codeTitle.replace("{phone}", first.phone ?? ""), help: copy.code.help, problem: wrong.code, resend: resendLoginCodeAction },
    app: { title: t.appTitle, help: t.appHelp, problem: wrong.code, other: { label: t.useBackup, onPress: () => setWay("backup") } },
    backup: {
      title: t.backupTitle,
      help: t.backupHelp,
      problem: wrong.backupCode,
      isBackup: true,
      other: { label: t.useApp, onPress: () => setWay("app") },
    },
  };

  return (
    <CodeStep
      // Another way in starts with an empty box
      key={way}
      lang={lang}
      t={copy.code}
      {...ways[way]}
      errors={errors}
      submitLabel={t.codeSubmit}
      backLabel={t.codeBack}
      onBack={onBack}
      verify={(code, form) => finishLoginAction({ code, rememberDevice: form.has("rememberDevice") })}
      onDone={() => leaveTo(localHref(lang, "/dashboard"))}
    >
      {!first.everyTime && (
        <label className="check">
          <input type="checkbox" name="rememberDevice" />
          {t.remember}
        </label>
      )}
      <p className="hint">{t.lockNote}</p>
    </CodeStep>
  );
}
