"use client";

import { useRouter } from "next/navigation";
import { useRef, type MouseEvent } from "react";
import type { ErrorsCopy } from "@/copy/errors";
import { useSubmit } from "@/hooks/useSubmit";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { isSecondClick } from "@/lib/doubleClick";
import { failureText } from "@/lib/failureText";
import type { Lang } from "@/lib/i18n";
import type { ActionResult } from "@/types/api.types";

interface ConfirmButtonProps<T> {
  lang: Lang;
  errors: ErrorsCopy;
  label: string;
  /** What the button says once it was pressed, such as "Yes, delete" */
  sure: string;
  no: string;
  /** Which row it belongs to, for people who do not see the row */
  about?: string;
  action: () => Promise<ActionResult<T>>;
  /** What to do with the answer, before the page loads its data again */
  onDone?: (data: T) => void;
  /** Where to go afterwards. Without it the page loads its data again. */
  goTo?: string;
}

/** A button for things that cannot be undone: the first press asks, the second one does it. */
export function ConfirmButton<T>({ lang, errors, label, sure, no, about, action, onDone, goTo }: ConfirmButtonProps<T>) {
  const router = useRouter();
  const [asking, setAsking] = useUntilLeave(false);
  const { pending, failure, submit } = useSubmit();
  const button = useRef<HTMLButtonElement>(null);

  const press = (event: MouseEvent) => {
    // The second half of a double click is no answer
    if (isSecondClick(event)) return;
    if (!asking) return setAsking(true);
    submit(action, (data) => {
      setAsking(false);
      onDone?.(data);
      if (goTo) router.push(goTo);
      else router.refresh();
    });
  };

  const text = asking ? sure : label;
  return (
    <span className="row justify-end gap-2 md:justify-start">
      {failure && (
        <span role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </span>
      )}
      <button
        ref={button}
        type="button"
        className={`btn ${asking ? "btn-black" : "btn-white"}`}
        aria-label={about && `${text}: ${about}`}
        // Not `disabled`, which would take the cursor away from people on a keyboard
        aria-disabled={pending}
        onClick={press}
      >
        {text}
      </button>
      {asking && (
        <button
          type="button"
          className="btn btn-white"
          aria-disabled={pending}
          onClick={() => {
            if (pending) return;
            setAsking(false);
            // This button is gone now
            button.current?.focus();
          }}
        >
          {no}
        </button>
      )}
    </span>
  );
}
