import Link from "next/link";
import { DataTable } from "@/components/shared/DataTable";
import { Pager } from "@/components/shared/Pager";
import { Tabs } from "@/components/shared/Tabs";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { formatDateTime } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { adminService } from "@/services/admin.services";
import { WORK_TABS, type WorkTab } from "@/types/admin.types";
import { CheckChip } from "./CheckChip";

const PATH = "/admin/kyc";

/** Who handed in papers. The one that waits longest comes first. */
export async function CheckTable({ tab, page }: { tab: WorkTab; page: number }) {
  const [{ lang, t }, checks] = await Promise.all([getCopy(adminCopy), adminService.checks(tab, page)]);
  const isWaiting = tab === "waiting";
  return (
    <section className="card stack min-w-0 gap-2.5">
      <Tabs label={t.tabsLabel} path={PATH} tabs={WORK_TABS} names={t.kyc.tabs} open={tab} />
      {checks.total === 0 ? (
        <p className="p-2 text-muted">{t.kyc.none[tab]}</p>
      ) : (
        <DataTable
          label={t.kyc.tabs[tab]}
          columns={[{ name: t.customer }, { name: t.kyc.step }, { name: t.kyc.handedIn }, { name: t.kyc.state }, { name: t.action }]}
          rows={checks.items.map(({ id, business, step, status, submittedAt }) => ({
            id,
            cells: [
              <span key="name" className="break-words">
                {business.name}
              </span>,
              t.kyc.steps[step],
              submittedAt ? formatDateTime(lang, submittedAt) : "-",
              <CheckChip key="state" t={t} status={status} />,
              <Link
                key="open"
                href={localHref(lang, `${PATH}/${id}`)}
                className={`btn ${isWaiting ? "btn-black" : "btn-white"}`}
                prefetch={false}
                aria-label={`${t.see}: ${business.name}, ${t.kyc.steps[step]}`}
              >
                {t.see}
              </Link>,
            ],
          }))}
        />
      )}
      <Pager path={PATH} page={checks.page} totalPage={checks.totalPage} query={isWaiting ? undefined : { tab }} />
    </section>
  );
}
