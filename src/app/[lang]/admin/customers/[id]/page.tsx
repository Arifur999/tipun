import type { Metadata } from "next";
import Link from "next/link";
import { getAdminWords } from "@/components/modules/Admin/adminWords";
import { CustomerChanges } from "@/components/modules/Admin/CustomerChanges";
import { CustomerFacts } from "@/components/modules/Admin/CustomerFacts";
import { SuspendedCard } from "@/components/modules/Admin/SuspendedCard";
import { DataTable } from "@/components/shared/DataTable";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { adminCopy } from "@/copy/admin";
import { panelCopy } from "@/copy/panel";
import { walletCopy } from "@/copy/wallet";
import { getCopy } from "@/lib/copy";
import { formatDate, formatDateTime, formatMoney } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { orNotFound } from "@/lib/orNotFound";
import { requireAdmin } from "@/lib/session";
import { adminService } from "@/services/admin.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.customers };
}

/** Everything about one customer, and what we can change for them. */
export default async function CustomerPage({ params }: PageProps<"/[lang]/admin/customers/[id]">) {
  await requireAdmin();
  const [words, { id }] = await Promise.all([getAdminWords(), params]);
  const { lang, t } = words;
  const customer = await orNotFound(adminService.customer(id));
  const { entries: names, ...wallet } = walletCopy[lang];
  const since = t.customers.since.replace("{kind}", panelCopy[lang].kinds[customer.kind]).replace("{date}", formatDate(lang, customer.createdAt));
  return (
    <FocusOnChange value={customer.suspendedAt}>
      <div className="stack gap-5">
        <div className="row justify-between gap-4">
          <div className="min-w-0">
            <h1 className="t1 break-words" data-focus={customer.suspendedAt ? undefined : true} tabIndex={-1}>
              {customer.name}
            </h1>
            <p className="text-muted">{since}</p>
          </div>
          <div className="row gap-2.5">
            {/* Plain, because opening it is written in the log */}
            <a href={localHref(lang, `/admin/customers/${customer.id}/messages`)} className="btn btn-white">
              {t.sent.title}
            </a>
            <Link href={localHref(lang, `/admin/log?customer=${customer.id}`)} className="btn btn-white" prefetch={false}>
              {t.customers.log}
            </Link>
            <Link href={localHref(lang, "/admin/customers")} className="btn btn-white">
              {t.customers.all}
            </Link>
          </div>
        </div>
        {customer.suspendedAt && <SuspendedCard {...words} customer={customer} since={customer.suspendedAt} />}
        <div className="row items-start gap-5">
          <CustomerFacts customer={customer} />
          <CustomerChanges {...words} customer={customer} />
        </div>
        <section className="card stack min-w-0 gap-3">
          <h2 className="t2">{t.customers.entries}</h2>
          {customer.entries.length === 0 ? (
            <p className="text-muted">{names.none}</p>
          ) : (
            <DataTable
              label={t.customers.entries}
              columns={[{ name: wallet.date }, { name: names.what }, { name: wallet.amount, end: true }, { name: names.after, end: true }]}
              rows={customer.entries.map(({ id: entryId, createdAt, kind, amount, balanceAfter }) => ({
                id: entryId,
                cells: [
                  formatDateTime(lang, createdAt),
                  names.kinds[kind],
                  <strong key="amount">
                    {Number(amount) > 0 && "+"}
                    {formatMoney(lang, amount)}
                  </strong>,
                  formatMoney(lang, balanceAfter),
                ],
              }))}
            />
          )}
        </section>
      </div>
    </FocusOnChange>
  );
}
