import Link from "next/link";
import { DataTable } from "@/components/shared/DataTable";
import { Pager } from "@/components/shared/Pager";
import { Tabs } from "@/components/shared/Tabs";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { formatDateTime } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { adminService } from "@/services/admin.services";
import { LOG_TABS, type LogTab } from "@/types/admin.types";
import { CustomerLink } from "./CustomerLink";
import { logText } from "./logText";

const PATH = "/admin/log";

/** Who did what, newest first: for everyone, or for one customer. */
export async function LogTable({ tab, page, customer }: { tab: LogTab; page: number; customer: string }) {
  const [{ lang, t: copy }, log] = await Promise.all([getCopy(adminCopy), adminService.log(tab, customer, page)]);
  const t = copy.log;
  const only = customer ? { customer } : undefined;
  return (
    <section className="card stack min-w-0 gap-3">
      {customer && (
        <div className="row justify-between gap-3">
          <p className="font-medium">{t.onlyOne}</p>
          <Link href={localHref(lang, PATH)} className="btn btn-white">
            {t.everyone}
          </Link>
        </div>
      )}
      <Tabs label={copy.tabsLabel} path={PATH} tabs={LOG_TABS} names={t.tabs} open={tab} query={only} />
      {log.total === 0 ? (
        <p className="p-2 text-muted">{t.none}</p>
      ) : (
        <DataTable
          label={copy.menu.log}
          columns={[{ name: t.when }, { name: t.what }, { name: t.who }, { name: copy.customer }, { name: t.where }]}
          rows={log.items.map((entry) => ({
            id: entry.id,
            cells: [
              <span key="when" className="font-normal">
                {formatDateTime(lang, entry.at)}
              </span>,
              <span key="what" className="break-words">
                {logText(lang, entry)}
              </span>,
              entry.who ? [entry.who.name, entry.who.role === "SUPER_ADMIN" && copy.area].filter(Boolean).join(", ") : t.unknown,
              entry.business ? <CustomerLink key="customer" lang={lang} customer={entry.business} /> : "-",
              entry.ip ?? "-",
            ],
          }))}
        />
      )}
      <Pager path={PATH} page={log.page} totalPage={log.totalPage} query={{ ...only, ...(tab !== LOG_TABS[0] && { tab }) }} />
    </section>
  );
}
