import type { Metadata } from "next";
import { getAdminWords } from "@/components/modules/Admin/adminWords";
import { WatchCard } from "@/components/modules/Admin/WatchCard";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { Pager, readPage } from "@/components/shared/Pager";
import { readTab, Tabs } from "@/components/shared/Tabs";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { requireAdmin } from "@/lib/session";
import { adminService } from "@/services/admin.services";
import { WATCH_TABS } from "@/types/admin.types";

const PATH = "/admin/watch";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.watch };
}

/** Customers who tried to send something that is not allowed: who, what, when and how often. */
export default async function WatchPage({ searchParams }: PageProps<"/[lang]/admin/watch">) {
  await requireAdmin();
  const query = await searchParams;
  const tab = readTab(WATCH_TABS, query.tab);
  const [words, watched] = await Promise.all([getAdminWords(), adminService.watched(tab, readPage(query.page))]);
  const { t } = words;
  return (
    <FocusOnChange value={watched.total} onlyWhenLost>
      <div className="stack gap-5">
        <div>
          <h1 className="t1" data-focus tabIndex={-1}>
            {t.menu.watch}
          </h1>
          <p className="max-w-[70ch] text-muted">{t.watch.text}</p>
        </div>
        <div className="row *:bg-paper">
          <Tabs label={t.tabsLabel} path={PATH} tabs={WATCH_TABS} names={t.watch.tabs} open={tab} />
        </div>
        {watched.total === 0 && <p className="card text-muted">{t.watch.none[tab]}</p>}
        {watched.items.map((customer) => (
          <WatchCard key={customer.business.id} {...words} customer={customer} isOpen={tab === "open"} />
        ))}
        <Pager path={PATH} page={watched.page} totalPage={watched.totalPage} query={tab === "open" ? undefined : { tab }} />
      </div>
    </FocusOnChange>
  );
}
