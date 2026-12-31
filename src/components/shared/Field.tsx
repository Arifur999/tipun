"use client";

import { useId, type ComponentProps } from "react";

interface FieldProps extends ComponentProps<"input"> {
  label: string;
  hint?: string;
  /** Shown instead of the hint when the value needs another look */
  problem?: string | false;
}

export function Field({ label, hint, problem, ...input }: FieldProps) {
  const id = useId();
  const note = problem || hint;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className="input" aria-invalid={problem ? true : undefined} aria-describedby={note ? `${id}-note` : undefined} {...input} />
      {note && (
        <span id={`${id}-note`} className={problem ? "font-semibold" : "hint"}>
          {note}
        </span>
      )}
    </div>
  );
}
