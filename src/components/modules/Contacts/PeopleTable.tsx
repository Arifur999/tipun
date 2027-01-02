import Form from "next/form";
import { removePersonAction } from "@/app/[lang]/dashboard/contacts/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { DataTable } from "@/components/shared/DataTable";
import { Field } from "@/components/shared/Field";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { Pager } from "@/components/shared/Pager";
import { contactsCopy } from "@/copy/contacts";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { orNotFound } from "@/lib/orNotFound";
import { contactsService } from "@/services/contacts.services";

interface PeopleTableProps {
  listId: string;
  /** Nobody can bring someone back who was taken out, so that is for those who may send */
  mayRemove: boolean;
  page: number;
  find: string;
}

/** Everyone in a list, or only the ones someone looked for. */
export async function PeopleTable({ listId, mayRemove, page, find }: PeopleTableProps) {
  const { lang, t } = await getCopy(contactsCopy);
  const people = await orNotFound(contactsService.people(listId, page, find));
  const path = `/dashboard/contacts/${listId}`;
  return (
    <FocusOnChange value={people.total} onlyWhenLost>
      <section className="card stack min-w-0 gap-3">
        <h2 className="t2" data-focus tabIndex={-1}>
          {t.inList}
        </h2>
        <Form action={localHref(lang, path)} className="row items-end gap-3" role="search">
          <div className="min-w-0 flex-[0_1_360px]">
            <Field key={find} label={t.find} name="find" type="search" autoComplete="off" maxLength={60} defaultValue={find} />
          </div>
          <button type="submit" className="btn btn-white">
            {t.search}
          </button>
        </Form>
        {people.total === 0 ? (
          <p role="status" className="break-words text-muted">
            {find ? t.noneFound.replace("{find}", () => find) : t.nobody}
          </p>
        ) : (
          <DataTable
            label={t.inList}
            columns={[{ name: t.name }, { name: t.phone }, { name: t.state }, ...(mayRemove ? [{ name: t.action }] : [])]}
            rows={people.items.map(({ id, name, phone, stopped }) => ({
              id,
              cells: [
                <span key="name" className="break-words">
                  {name ?? <span className="font-normal text-muted">{t.noName}</span>}
                </span>,
                phone,
                <span key="state" className={`chip ${stopped ? "chip-ink" : ""}`.trim()}>
                  {stopped ? t.quiet : t.gets}
                </span>,
                ...(mayRemove
                  ? [
                      <ConfirmButton
                        key="remove"
                        lang={lang}
                        errors={errorsCopy[lang]}
                        label={t.remove}
                        sure={t.removeSure}
                        no={t.no}
                        about={name ?? phone}
                        action={removePersonAction.bind(null, { listId, id })}
                      />,
                    ]
                  : []),
              ],
            }))}
          />
        )}
        <Pager path={path} page={people.page} totalPage={people.totalPage} query={find ? { find } : undefined} />
      </section>
    </FocusOnChange>
  );
}
