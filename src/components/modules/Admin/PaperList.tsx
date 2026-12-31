"use client";

import { useUntilLeave } from "@/hooks/useUntilLeave";
import type { AdminCopy } from "@/copy/admin";
import { localHref, type Lang } from "@/lib/i18n";
import type { CheckDetail } from "@/types/admin.types";
import type { KycFileKind } from "@/types/kyc.types";
import { PaperPhoto } from "./PaperPhoto";

interface PaperListProps {
  lang: Lang;
  t: AdminCopy["kyc"];
  names: Record<KycFileKind, string>;
  checkId: string;
  files: CheckDetail["files"];
}

const NOTHING: KycFileKind[] = [];

/** The papers of one step. None opens by itself, because every look is written in the log. Photos open here, to compare them side by side. */
export function PaperList({ lang, t, names, checkId, files }: PaperListProps) {
  const [shown, setShown] = useUntilLeave(NOTHING);
  return (
    <section className="card stack gap-4 md:p-7">
      <h2 className="t2">{t.papers}</h2>
      <ul className="grid gap-4 md:grid-cols-2">
        {files.map(({ kind, type }) => {
          const href = localHref(lang, `/admin/kyc/${checkId}/papers/${kind}`);
          const name = names[kind];
          const isPhoto = type.startsWith("image/");
          const isShown = shown.includes(kind);
          const press = isShown ? t.hide : t.show;
          return (
            <li key={kind} className="well stack min-w-0 gap-3">
              <div>
                <h3 className="font-semibold">{name}</h3>
                <p className="text-[15px] text-muted">{t.look[kind]}</p>
              </div>
              {isShown && <PaperPhoto src={href} alt={name} unreadable={t.unreadable} />}
              <div className="row gap-2.5">
                {isPhoto && (
                  <button
                    type="button"
                    className={`btn ${isShown ? "btn-white" : "btn-black"}`}
                    aria-label={`${press}: ${name}`}
                    onClick={() => setShown(isShown ? shown.filter((one) => one !== kind) : [...shown, kind])}
                  >
                    {press}
                  </button>
                )}
                <a href={href} target="_blank" rel="noreferrer" className={`btn ${isPhoto ? "btn-white" : "btn-black"}`} aria-label={`${t.open}: ${name}`}>
                  {t.open}
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
