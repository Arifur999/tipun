import type { Metadata } from "next";
import Link from "next/link";
import { deleteListAction } from "@/app/[lang]/dashboard/contacts/_action";
import { ListChanges } from "@/components/modules/Contacts/ListChanges";
import { PeopleTable } from "@/components/modules/Contacts/PeopleTable";
import { PersonForm } from "@/components/modules/Contacts/PersonForm";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { readPage } from "@/components/shared/Pager";
import { contactsCopy } from "@/copy/contacts";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { formatDate, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { orNotFound } from "@/lib/orNotFound";
import { requireMe } from "@/lib/session";
import { contactsService } from "@/services/contacts.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(contactsCopy);
  return { title: t.title };
}

/** The people in one list. */
export default async function ListPage({ params, searchParams }: PageProps<"/[lang]/dashboard/contacts/[id]">) {
  const me = await requireMe();
  const [{ lang, t }, { id }, { page, find }] = await Promise.all([getCopy(contactsCopy), params, searchParams]);
  const list = await orNotFound(contactsService.list(id));
  const count = formatNumber(lang, list.people);
  return (
    <div className="stack gap-5">
      <div className="row justify-between gap-4">
        <div className="min-w-0">
          <h1 className="t1 break-words">{list.name}</h1>
          <p className="text-muted">
            {t.peopleCount.replace("{count}", count)}, {formatDate(lang, list.createdAt)}
          </p>
        </div>
        <div className="row gap-2.5">
          <Link href={localHref(lang, "/dashboard/contacts")} className="btn btn-white">
            {t.allLists}
          </Link>
          {me.business?.maySend && (
            <ConfirmButton
              lang={lang}
              errors={errorsCopy[lang]}
              label={t.deleteList}
              sure={t.deleteSure.replace("{count}", count)}
              no={t.no}
              action={deleteListAction.bind(null, { id })}
              goTo={localHref(lang, "/dashboard/contacts")}
            />
          )}
        </div>
      </div>
      <PersonForm lang={lang} t={t} errors={errorsCopy[lang]} listId={id} />
      <ListChanges lang={lang} t={t} errors={errorsCopy[lang]} list={list} />
      <PeopleTable
        listId={id}
        mayRemove={me.business?.maySend ?? false}
        page={readPage(page)}
        find={typeof find === "string" ? find.trim().slice(0, 60) : ""}
      />
    </div>
  );
}
