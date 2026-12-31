"use client";

import { logFileAction } from "@/app/[lang]/admin/log/_action";
import { useSubmit } from "@/hooks/useSubmit";
import { failureText } from "@/lib/failureText";
import { formatDateTime } from "@/lib/format";
import { saveExcel } from "@/lib/saveExcel";
import type { LogEntry, LogTab } from "@/types/admin.types";
import type { AdminWords } from "./adminWords";
import { logText } from "./logText";
import { logWho } from "./logWho";

/** Downloads the newest entries of the log that is open. */
export function LogButton({ lang, t, errors, tab, customer }: AdminWords & { tab: LogTab; customer: string }) {
  const { pending, failure, submit } = useSubmit();
  const titles = [t.log.when, t.log.what, t.log.who, t.customer, t.log.where];
  const rowOf = (entry: LogEntry) => [formatDateTime(lang, entry.at), logText(lang, entry), logWho(t, entry), entry.business?.name ?? "", entry.ip ?? ""];
  const download = (entries: LogEntry[]) => saveExcel(t.log.fileName, [titles, ...entries.map(rowOf)]);

  return (
    <div className="stack items-end gap-1">
      <button type="button" className="btn btn-white" aria-disabled={pending} onClick={() => submit(() => logFileAction({ tab, customer }), download)}>
        {t.log.download}
      </button>
      {failure && (
        <span role="alert" className="font-medium">
          {failureText(lang, errors, failure)}
        </span>
      )}
    </div>
  );
}
