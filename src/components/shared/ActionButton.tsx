"use client";

import { useRouter } from "next/navigation";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { isSecondClick } from "@/lib/doubleClick";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import type { ActionResult } from "@/types/api.types";

interface ActionButtonProps {
  lang: Lang;
  errors: ErrorsCopy;
  label: string;
  /** Which row it belongs to, for people who do not see the row */
  about?: string;
  action: () => Promise<ActionResult<void>>;
}

/** A button for one change that is easy to undo, such as a pause. The page then loads its data again. */
export function ActionButton({ lang, errors, label, about, action }: ActionButtonProps) {
  const router = useRouter();
  const { pending, failure, submit } = useSubmit();
  return (
    <>
      <button
        type="button"
        className="btn btn-white"
        aria-label={about && `${label}: ${about}`}
        // Not `disabled`, which would take the cursor away from people on a keyboard
        aria-disabled={pending}
        onClick={(event) => !isSecondClick(event) && submit(action, () => router.refresh())}
      >
        {label}
      </button>
      {failure && (
        <span role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </span>
      )}
    </>
  );
}
