"use client";

import { useState, type ReactNode } from "react";

interface CopyBoxProps {
  label: string;
  value: string;
  t: { copy: string; copied: string; copyFailed: string };
  /** Another way to show the value, such as a list */
  children?: ReactNode;
}

/** Something to take along, such as a new key, with a button that copies it. */
export function CopyBox({ label, value, t, children }: CopyBoxProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = () =>
    navigator.clipboard.writeText(value).then(
      () => setState("copied"),
      () => setState("failed"),
    );
  return (
    <div className="stack gap-2">
      <div className="row gap-3">
        {children ?? (
          <code aria-label={label} className="min-w-0 flex-[1_1_260px] rounded-[14px] border border-line bg-white px-4 py-3 break-all select-all">
            {value}
          </code>
        )}
        <button type="button" className="btn btn-black" onClick={copy}>
          {state === "copied" ? t.copied : t.copy}
        </button>
      </div>
      <p role="status" className={state === "failed" ? "" : "sr-only"}>
        {state === "copied" && t.copied}
        {state === "failed" && t.copyFailed}
      </p>
    </div>
  );
}
