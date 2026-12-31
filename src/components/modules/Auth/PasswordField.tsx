"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { Field } from "@/components/shared/Field";

interface PasswordFieldProps extends ComponentProps<typeof Field> {
  showLabel: string;
  /** Sits on the same line as "show password" */
  children?: ReactNode;
}

export function PasswordField({ showLabel, children, ...field }: PasswordFieldProps) {
  const [show, setShow] = useState(false);
  return (
    <div className="stack gap-1">
      <Field {...field} type={show ? "text" : "password"} autoCapitalize="none" spellCheck={false} />
      <div className="row justify-between gap-x-3">
        <label className="auth-check">
          <input type="checkbox" checked={show} onChange={() => setShow(!show)} />
          {showLabel}
        </label>
        {children}
      </div>
    </div>
  );
}
