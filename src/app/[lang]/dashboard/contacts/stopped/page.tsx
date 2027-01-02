import type { Metadata } from "next";
import Link from "next/link";
import { allowNumberAction } from "@/app/[lang]/dashboard/contacts/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { DataTable } from "@/components/shared/DataTable";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { Pager, readPage } from "@/components/shared/Pager";
import { contactsCopy } from "@/copy/contacts";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { formatDate } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { requireMe } from "@/lib/session";
import { contactsService } from "@/services/contacts.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(contactsCopy);
  return { title: t.stoppedTitle };
}

/** Everyone who asked to stop. Taking a number off again needs their word for it, and is only for people who may send. */
export default async function StoppedPage({ searchParams }: PageProps<"/[lang]/dashboard/contacts/stopped">) {
  const maySend = (await requireMe()).business?.maySend ?? false;
  const [{ lang, t }, { page }] = await Promise.all([getCopy(contactsCopy), searchParams]);
  const numbers = await contactsService.stopped(readPage(page));
  return (
    <FocusOnChange value={numbers.total} onlyWhenLost>
      <div className="stack gap-5">
        <div className="row justify-between gap-4">
          <div className="max-w-[640px] min-w-0">
            <h1 className="t1" data-focus tabIndex={-1}>
              {t.stoppedTitle}
            </h1>
            <p className="text-muted">{t.stoppedText}</p>
          </div>
          <Link href={localHref(lang, "/dashboard/contacts")} className="btn btn-white">
            {t.allLists}
          </Link>
        </div>
        <section className="card min-w-0">
          {numbers.total === 0 ? (
            <p className="text-muted">{t.noStopped}</p>
          ) : (
            <DataTable
              label={t.stoppedTitle}
              columns={[{ name: t.phone }, { name: t.since }, { name: t.action }]}
              rows={numbers.items.map(({ id, phone, byThemself, createdAt }) => ({
                id,
                cells: [
                  phone,
                  formatDate(lang, createdAt),
                  byThemself ? (
                    t.byThemself
                  ) : maySend ? (
                    <ConfirmButton
                      key="allow"
                      lang={lang}
                      errors={errorsCopy[lang]}
                      label={t.allow}
                      sure={t.allowSure}
                      no={t.no}
                      about={phone}
                      action={allowNumberAction.bind(null, { id })}
                    />
                  ) : (
                    t.byYou
                  ),
                ],
              }))}
            />
          )}
          <Pager path="/dashboard/contacts/stopped" page={numbers.page} totalPage={numbers.totalPage} />
        </section>
      </div>
    </FocusOnChange>
  );
}
