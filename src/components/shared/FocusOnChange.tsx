"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * For a switch whose button is gone once it was pressed. When `value` changes, the cursor goes to the part marked with `data-focus`,
 * so people on a keyboard keep their place and a screen reader says what is true now.
 * A list says `onlyWhenLost`: it also changes for other reasons, and then the cursor stays where it is.
 */
export function FocusOnChange({ value, onlyWhenLost = false, children }: { value: unknown; onlyWhenLost?: boolean; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const before = useRef(value);
  useEffect(() => {
    if (before.current === value) return;
    before.current = value;
    if (onlyWhenLost && document.activeElement !== document.body) return;
    box.current?.querySelector<HTMLElement>("[data-focus]")?.focus();
  }, [value, onlyWhenLost]);
  return (
    <div ref={box} className="contents">
      {children}
    </div>
  );
}
