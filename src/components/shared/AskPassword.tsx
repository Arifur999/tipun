import type { PasswordWords } from "@/copy/password";
import type { Failure } from "@/types/api.types";
import { PasswordField } from "./PasswordField";
import { StartOver } from "./StartOver";

/** The box for the password in a form that asks for it again, with what was wrong about it. */
export function AskPassword({ t, failure }: { t: PasswordWords; failure: Failure | null }) {
  const problem = failure?.code === "WRONG_PASSWORD" ? t.passwordWrong : failure?.fields?.includes("password") && t.passwordProblem;
  return (
    // What was typed is gone once the person leaves the page
    <StartOver>
      <PasswordField label={t.password} name="password" autoComplete="current-password" showLabel={t.showPassword} problem={problem} />
    </StartOver>
  );
}
