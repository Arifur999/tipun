import type { AdminCopy } from "@/copy/admin";
import { formatDateTime, formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { Flag } from "@/types/admin.types";

const SHOWN = 5;

/** What a customer tried to send. Many of them fold together, but all are there, because a decision counts for all. */
export function FlagList({ lang, t: { watch: t }, flags }: { lang: Lang; t: AdminCopy; flags: Flag[] }) {
  const list = (some: Flag[]) => (
    <ul className="stack gap-3">
      {some.map(({ id, kind, rule, text, times, who, lastAt, ending, reason }) => (
        <li key={id} className="stack gap-2 rounded-[14px] border border-line px-4 py-3">
          <p className="break-words whitespace-pre-wrap">{text}</p>
          <p className="font-semibold">{[t.rules[rule], t.kinds[kind], t.count.replace("{count}", formatNumber(lang, times))].join(" · ")}</p>
          <p className="break-words text-muted">{[who, formatDateTime(lang, lastAt)].filter(Boolean).join(", ")}</p>
          {ending && <p className="break-words">{[t.endings[ending], reason].filter(Boolean).join(": ")}</p>}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="stack min-w-0 flex-[3_1_340px] gap-3">
      <h3 className="text-muted">{t.tried}</h3>
      {list(flags.slice(0, SHOWN))}
      {flags.length > SHOWN && (
        <details>
          <summary className="cursor-pointer py-2 font-semibold underline">{t.more.replace("{count}", formatNumber(lang, flags.length - SHOWN))}</summary>
          <div className="pt-2">{list(flags.slice(SHOWN))}</div>
        </details>
      )}
    </div>
  );
}
