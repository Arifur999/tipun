import type { AdminCopy } from "@/copy/admin";
import { formatDateTime, formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { Flag } from "@/types/admin.types";

/** What a customer tried to send, the newest first. */
export function FlagList({ lang, t: { watch: t }, flags }: { lang: Lang; t: AdminCopy; flags: Flag[] }) {
  return (
    <div className="min-w-0 flex-[3_1_340px]">
      <h3 className="mb-1.5 text-muted">{t.tried}</h3>
      <ul className="stack gap-3">
        {flags.map(({ id, kind, rule, text, times, who, lastAt, ending, reason }) => (
          <li key={id} className="stack gap-2 rounded-[14px] border border-line px-4 py-3">
            <p className="break-words whitespace-pre-wrap">{text}</p>
            <p className="font-semibold">{[t.rules[rule], t.kinds[kind], t.count.replace("{count}", formatNumber(lang, times))].join(" · ")}</p>
            <p className="break-words text-muted">{[who, formatDateTime(lang, lastAt)].filter(Boolean).join(", ")}</p>
            {ending && <p className="break-words">{[t.endings[ending], reason].filter(Boolean).join(": ")}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
