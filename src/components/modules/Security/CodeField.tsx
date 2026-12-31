import { Field } from "@/components/shared/Field";
import type { SecurityCopy } from "@/copy/security";

/** Takes what the app shows or a backup code, for someone who lost the phone with the app. */
export function CodeField({ t, isWrong }: { t: SecurityCopy; isWrong: boolean }) {
  return (
    <Field
      label={t.login.code}
      name="code"
      autoComplete="one-time-code"
      autoCapitalize="none"
      spellCheck={false}
      maxLength={20}
      problem={isWrong && t.login.codeProblem}
    />
  );
}
