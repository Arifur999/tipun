import type { Metadata } from "next";
import { getAdminWords } from "@/components/modules/Admin/adminWords";
import { AreaToDoCard } from "@/components/modules/Admin/AreaToDoCard";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { Pager, readPage } from "@/components/shared/Pager";
import { readTab, Tabs } from "@/components/shared/Tabs";
import { adminCopy } from "@/copy/admin";
import { areasCopy } from "@/copy/areas";
import { districtsCopy } from "@/copy/districts";
import { getCopy } from "@/lib/copy";
import { requireAdmin } from "@/lib/session";
import { adminService } from "@/services/admin.services";
import { AREA_TABS } from "@/types/area.types";

const PATH = "/admin/areas";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.areas };
}

/** Orders by area: ask a supplier, tell the customer the price, and say how many people it reached. */
export default async function AdminAreasPage({ searchParams }: PageProps<"/[lang]/admin/areas">) {
  await requireAdmin();
  const query = await searchParams;
  const tab = readTab(AREA_TABS, query.tab);
  const [words, orders] = await Promise.all([getAdminWords(), adminService.areas(tab, readPage(query.page))]);
  const { lang, t } = words;
  return (
    <FocusOnChange value={orders.total} onlyWhenLost>
      <div className="stack gap-5">
        <div>
          <h1 className="t1" data-focus tabIndex={-1}>
            {t.menu.areas}
          </h1>
          <p className="max-w-[70ch] text-muted">{t.areas.text}</p>
        </div>
        <div className="row *:bg-paper">
          <Tabs label={t.tabsLabel} path={PATH} tabs={AREA_TABS} names={t.areas.tabs} open={tab} />
        </div>
        {orders.total === 0 && <p className="card text-muted">{t.areas.none[tab]}</p>}
        {orders.items.map((order) => (
          <AreaToDoCard key={order.id} {...words} area={areasCopy[lang]} district={districtsCopy[lang][order.district]} order={order} />
        ))}
        <Pager path={PATH} page={orders.page} totalPage={orders.totalPage} query={tab === "asked" ? undefined : { tab }} />
      </div>
    </FocusOnChange>
  );
}
