import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { Pager } from "@/components/shared/Pager";
import { Tabs } from "@/components/shared/Tabs";
import { adminService } from "@/services/admin.services";
import { WORK_TABS, type WorkTab } from "@/types/admin.types";
import { getAdminWords } from "./adminWords";
import { DoneRecharges } from "./DoneRecharges";
import { RechargeCard } from "./RechargeCard";

const PATH = "/admin/recharges";

/** What no payment company could settle. A card that got its decision is gone, so the cursor goes back to the heading. */
export async function RechargeList({ tab, page }: { tab: WorkTab; page: number }) {
  const [words, recharges] = await Promise.all([getAdminWords(), adminService.recharges(tab, page)]);
  const { t } = words;
  return (
    <FocusOnChange value={`${tab} ${recharges.total}`}>
      <div className="stack gap-5">
        <div>
          <h1 className="t1" data-focus tabIndex={-1}>
            {t.menu.recharges}
          </h1>
          <p className="text-muted">{t.recharges.text}</p>
        </div>
        <div className="row *:bg-paper">
          <Tabs label={t.tabsLabel} path={PATH} tabs={WORK_TABS} names={t.recharges.tabs} open={tab} />
        </div>
        {recharges.total === 0 && <p className="card text-muted">{t.recharges.none[tab]}</p>}
        {recharges.total > 0 && tab === "done" && <DoneRecharges recharges={recharges.items} />}
        {tab === "waiting" && recharges.items.map((recharge) => <RechargeCard key={recharge.id} {...words} recharge={recharge} />)}
        <Pager path={PATH} page={recharges.page} totalPage={recharges.totalPage} query={tab === "waiting" ? undefined : { tab }} />
      </div>
    </FocusOnChange>
  );
}
