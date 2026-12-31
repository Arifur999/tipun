import Link from "next/link";
import { DataTable } from "@/components/shared/DataTable";
import { Pager } from "@/components/shared/Pager";
import { contactsCopy } from "@/copy/contacts";
import { getCopy } from "@/lib/copy";
import { formatDate, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { contactsService } from "@/services/contacts.services";

export async function ListTable({ page }: { page: number }) {
  const { lang, t } = await getCopy(contactsCopy);
  const lists = await contactsService.lists(page);
  return (
    <section className="card min-w-0">
      <h2 className="t2 mb-2">{t.lists}</h2>
      {lists.total === 0 ? (
        <p className="text-muted">{t.noLists}</p>
      ) : (
        <DataTable
          label={t.lists}
          columns={[{ name: t.name }, { name: t.people, end: true }, { name: t.added }, { name: t.used }, { name: t.action }]}
          rows={lists.items.map(({ id, name, people, createdAt, usedAt }) => ({
            id,
            cells: [
              <span key="name" className="break-words">
                {name}
              </span>,
              formatNumber(lang, people),
              formatDate(lang, createdAt),
              usedAt ? formatDate(lang, usedAt) : t.never,
              <span key="action" className="row justify-end gap-2 md:justify-start">
                <Link
                  href={localHref(lang, `/dashboard/campaigns/new?list=${id}`)}
                  className="btn btn-black"
                  prefetch={false}
                  aria-label={`${t.send}: ${name}`}
                >
                  {t.send}
                </Link>
                <Link href={localHref(lang, `/dashboard/contacts/${id}`)} className="btn btn-white" prefetch={false} aria-label={`${t.open}: ${name}`}>
                  {t.open}
                </Link>
              </span>,
            ],
          }))}
        />
      )}
      <Pager path="/dashboard/contacts" page={lists.page} totalPage={lists.totalPage} />
    </section>
  );
}
