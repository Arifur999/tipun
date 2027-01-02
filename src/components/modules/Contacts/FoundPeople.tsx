import type { ContactsCopy } from "@/copy/contacts";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { FoundPeople as Found } from "@/lib/numberFile";

const LINES_SHOWN = 10;
const PEOPLE_SHOWN = 3;

/** What is in a file, before anything is saved. */
export function FoundPeople({ lang, t, file, found }: { lang: Lang; t: ContactsCopy; file: string; found: Found }) {
  const count = (value: number) => formatNumber(lang, value);
  const lines = found.wrongLines.slice(0, LINES_SHOWN).map(count).join(", ") + (found.wrongLines.length > LINES_SHOWN ? " …" : "");
  return (
    <>
      <div role="status" className="stack gap-3">
        <strong className="text-lg break-words">{t.found.replace("{rows}", count(found.rows)).replace("{file}", () => file)}</strong>
        <div className="row gap-2">
          <span className="chip chip-ink">{t.good.replace("{count}", count(found.people.length))}</span>
          {found.repeated > 0 && <span className="chip chip-line">{t.repeated.replace("{count}", count(found.repeated))}</span>}
          {found.wrongLines.length > 0 && <span className="chip chip-line">{t.wrong.replace("{count}", count(found.wrongLines.length))}</span>}
        </div>
      </div>
      <div className="stack gap-2">
        <p className="text-muted">{t.firstOnes}</p>
        <ul className="stack gap-1">
          {found.people.slice(0, PEOPLE_SHOWN).map((person) => (
            <li key={person.phone} className="row gap-x-4 gap-y-0">
              <span className="num">{person.phone}</span>
              <strong className="min-w-0 break-words">{person.name || t.noName}</strong>
            </li>
          ))}
        </ul>
      </div>
      {lines && <p>{t.wrongLines.replace("{lines}", lines)}</p>}
      <p className="text-muted">{t.leftOut}</p>
    </>
  );
}
