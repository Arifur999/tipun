"use client";

import { logoutAction } from "@/app/[lang]/dashboard/_action";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import { localHref, type Lang } from "@/lib/i18n";
import { leaveTo } from "@/lib/leaveTo";

export function LogoutButton({ lang, label, errors }: { lang: Lang; label: string; errors: ErrorsCopy }) {
  const { pending, failure, submit } = useSubmit();
  return (
    <>
      <button type="button" className="panel-logout" aria-disabled={pending} onClick={() => submit(logoutAction, () => leaveTo(localHref(lang, "/login")))}>
        {label}
      </button>
      {failure && (
        <span role="alert" className="block text-sm">
          {failureText(lang, errors, failure)}
        </span>
      )}
    </>
  );
}
