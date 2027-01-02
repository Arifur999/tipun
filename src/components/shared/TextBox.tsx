"use client";

import { useId, type ComponentProps } from "react";
import { useEarlyText } from "@/hooks/useEarlyText";

interface TextBoxProps extends ComponentProps<"textarea"> {
  label: string;
  hint?: string;
  /** Shown instead of the hint when the text needs another look */
  problem?: string | false;
}

/** A field for more than one line. */
export function TextBox({ label, hint, problem, ...input }: TextBoxProps) {
  const id = useId();
  const box = useEarlyText<HTMLTextAreaElement>(input);
  const note = problem || hint;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <textarea
        ref={box}
        id={id}
        className="input resize-y"
        aria-invalid={problem ? true : undefined}
        aria-describedby={note ? `${id}-note` : undefined}
        {...input}
      />
      {note && (
        <span id={`${id}-note`} className={problem ? "font-semibold" : "hint"}>
          {note}
        </span>
      )}
    </div>
  );
}
