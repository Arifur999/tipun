import { useEffect, useRef } from "react";
import type { Failure } from "@/types/api.types";

/** Puts the cursor in the first field of a form that needs another look. */
export function useFocusProblem(failure: Failure | null) {
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (failure) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [failure]);
  return form;
}
