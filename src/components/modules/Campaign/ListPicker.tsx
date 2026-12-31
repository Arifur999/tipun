import Link from "next/link";
import type { CampaignsCopy } from "@/copy/campaigns";
import { formatNumber } from "@/lib/format";
import { localHref, type Lang } from "@/lib/i18n";
import type { NumberList } from "@/types/contacts.types";

interface ListPickerProps {
  lang: Lang;
  t: CampaignsCopy["form"];
  lists: NumberList[];
  picked: string | null;
  onPick: (id: string) => void;
  problem?: string | false;
}

export function ListPicker({ lang, t, lists, picked, onPick, problem }: ListPickerProps) {
  return (
    <section className="card stack gap-3.5">
      <h2 className="t2">{t.who}</h2>
      {lists.length === 0 ? (
        <p>{t.noLists}</p>
      ) : (
        <div role="group" aria-label={t.whoLabel} className="grid grid-cols-[repeat(auto-fill,minmax(min(180px,100%),1fr))] gap-3">
          {lists.map((list) => (
            <button key={list.id} type="button" className="pick min-w-0" aria-pressed={list.id === picked} onClick={() => onPick(list.id)}>
              <strong className="max-w-full break-words">{list.name}</strong>
              <span className="text-muted">{t.peopleCount.replace("{count}", formatNumber(lang, list.people))}</span>
            </button>
          ))}
        </div>
      )}
      {problem && (
        <p role="alert" className="font-semibold">
          {problem}
        </p>
      )}
      <div className="row gap-3">
        <Link href={localHref(lang, "/dashboard/contacts")} className="btn btn-white">
          {t.upload}
        </Link>
        <span className="text-[15px] text-muted">{t.left}</span>
      </div>
    </section>
  );
}
