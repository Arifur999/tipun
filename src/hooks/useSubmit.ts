import { useState, useTransition } from "react";
import type { ActionResult, Failure } from "@/types/api.types";

/** Runs a server action from a form and keeps whether it is busy and what went wrong. */
export function useSubmit() {
  const [pending, startTransition] = useTransition();
  const [failure, setFailure] = useState<Failure | null>(null);

  const submit = <T>(action: () => Promise<ActionResult<T>>, onSuccess: (data: T) => void | Promise<void>) => {
    // A button that is only marked as busy can still be pressed
    if (pending) return;
    setFailure(null);
    startTransition(async () => {
      const result = await action().catch((): Failure => ({ success: false, code: "OFFLINE" }));
      if (result.success) await onSuccess(result.data);
      else setFailure(result);
    });
  };

  const isWrong = (field: string) => failure?.fields?.includes(field) ?? false;

  return { pending, failure, submit, isWrong };
}
