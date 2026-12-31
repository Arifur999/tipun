"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * For a switch whose button is gone once it was pressed. When `value` changes, the cursor goes to the part marked with `data-focus`,
 * so people on a keyboard keep their place and a screen reader says what is true now.
 */
export function FocusOnChange({ value, children }: { value: unknown; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const before = useRef(value);
  useEffect(() => {
    if (before.current === value) return;
    before.current = value;
    box.current?.querySelector<HTMLElement>("[data-focus]")?.focus();
  }, [value]);
  return (
    <div ref={box} className="contents">
      {children}
    </div>
  );
}
