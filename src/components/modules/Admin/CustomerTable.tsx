import Form from "next/form";
import { DataTable } from "@/components/shared/DataTable";
import { Field } from "@/components/shared/Field";
import { Pager } from "@/components/shared/Pager";
import { Tabs } from "@/components/shared/Tabs";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { formatMoney } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { adminService } from "@/services/admin.services";
import { CUSTOMER_TABS, type CustomerTab } from "@/types/admin.types";
import { CustomerLink } from "./CustomerLink";

const PATH = "/admin/customers";

/** Every customer, the newest first. Suspended ones say so next to their name. */
export async function CustomerTable({ tab, page, find }: { tab: CustomerTab; page: number; find: string }) {
  const [{ lang, t: copy }, customers] = await Promise.all([getCopy(adminCopy), adminService.customers(tab, find, page)]);
  const t = copy.customers;
  const isAll = tab === CUSTOMER_TABS[0];
  const query = find ? { find } : undefined;
  return (
    <section className="card stack min-w-0 gap-4">
      <Form action={localHref(lang, PATH)} className="row items-end gap-3" role="search">
        <div className="min-w-0 flex-[0_1_360px]">
          <Field key={find} label={t.find} name="find" type="search" autoComplete="off" maxLength={60} defaultValue={find} />
        </div>
        {!isAll && <input type="hidden" name="tab" value={tab} />}
        <button type="submit" className="btn btn-white">
          {t.search}
        </button>
      </Form>
      <Tabs label={copy.tabsLabel} path={PATH} tabs={CUSTOMER_TABS} names={t.tabs} open={tab} query={query} />
      {customers.total === 0 ? (
        <p role="status" className="p-2 break-words text-muted">
          {find ? t.noneFound.replace("{find}", () => find) : t.none}
        </p>
      ) : (
        <DataTable
          label={copy.menu.customers}
          columns={[{ name: t.name }, { name: t.level }, { name: t.balance, end: true }, { name: t.month, end: true }, { name: t.price, end: true }]}
          rows={customers.items.map((customer) => ({
            id: customer.id,
            cells: [
              <span key="name" className="row gap-2">
                <CustomerLink lang={lang} customer={customer} />
                {customer.suspendedAt && <span className="chip chip-ink">{customer.closedAt ? t.left : t.suspended}</span>}
              </span>,
              t.levels[customer.level],
              formatMoney(lang, customer.balance),
              formatMoney(lang, customer.spentThisMonth),
              formatMoney(lang, customer.smsPrice),
            ],
          }))}
        />
      )}
      <Pager path={PATH} page={customers.page} totalPage={customers.totalPage} query={{ ...query, ...(!isAll && { tab }) }} />
    </section>
  );
}
