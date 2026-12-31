"use client";

import { showNidAction } from "@/app/[lang]/admin/kyc/_action";
import { useSubmit } from "@/hooks/useSubmit";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { failureText } from "@/lib/failureText";
import type { AdminWords } from "./adminWords";

/** The end of the NID number, and all of it after a press. The API writes down who looked. */
export function ShowNid({ lang, t, errors, id, masked }: AdminWords & { id: string; masked: string }) {
  const [nid, setNid] = useUntilLeave("");
  const { pending, failure, submit } = useSubmit();
  return (
    <span className="row justify-end gap-3">
      <span role="status">{nid ? <span className="font-mono text-lg select-all">{nid}</span> : masked}</span>
      {!nid && (
        <button
          type="button"
          className="btn btn-white"
          disabled={pending}
          onClick={() =>
            submit(
              () => showNidAction({ id }),
              (data) => setNid(data.nid),
            )
          }
        >
          {t.kyc.showNid}
        </button>
      )}
      {failure && (
        <span role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </span>
      )}
    </span>
  );
}
