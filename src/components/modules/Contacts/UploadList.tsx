"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ContactsCopy } from "@/copy/contacts";
import type { ErrorsCopy } from "@/copy/errors";
import { formatNumber } from "@/lib/format";
import { localHref, type Lang } from "@/lib/i18n";
import type { SavedList } from "@/types/contacts.types";
import { FoundList } from "./FoundList";
import { PickFile } from "./PickFile";

/** Pick a file, see what is in it, then save it as a list. Nothing is sent before "save". */
export function UploadList({ lang, t, errors }: { lang: Lang; t: ContactsCopy; errors: ErrorsCopy }) {
  const router = useRouter();
  const [saved, setSaved] = useState<SavedList | null>(null);
  return (
    <section className="card stack min-w-0 flex-[6_1_400px] gap-4 md:p-7">
      <h2 className="t2">{t.upload}</h2>
      <PickFile lang={lang} t={t} onPick={() => setSaved(null)}>
        {(file, found, again) => (
          <FoundList
            {...{ lang, t, errors, file, found }}
            onSaved={(list) => {
              setSaved(list);
              again();
              router.refresh();
            }}
            onCancel={again}
          />
        )}
      </PickFile>
      <div role="status">
        {saved && (
          <p className="row gap-3 font-medium">
            {t.saved.replace("{count}", formatNumber(lang, saved.people))}
            <Link href={localHref(lang, `/dashboard/contacts/${saved.id}`)} className="btn btn-white">
              {t.open}
            </Link>
          </p>
        )}
      </div>
      <div className="row mt-auto justify-between gap-x-5 gap-y-2 text-[15px]">
        <span className="text-muted">{t.agreed}</span>
        <a href="/number-list-sample.csv" className="underline underline-offset-4" download>
          {t.sample}
        </a>
      </div>
    </section>
  );
}
