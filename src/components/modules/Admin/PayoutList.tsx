import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { Pager } from "@/components/shared/Pager";
import { Tabs } from "@/components/shared/Tabs";
import { adminService } from "@/services/admin.services";
import { WORK_TABS, type WorkTab } from "@/types/admin.types";
import { getAdminWords } from "./adminWords";
import { DonePayouts } from "./DonePayouts";
import { PayoutToSendCard } from "./PayoutToSendCard";

const PATH = "/admin/payouts";

/** Money customers want back. A card that is done is gone, so the cursor goes back to the heading. */
export async function PayoutList({ tab, page }: { tab: WorkTab; page: number }) {
  const [words, payouts] = await Promise.all([getAdminWords(), adminService.payouts(tab, page)]);
  const { t } = words;
  return (
    <FocusOnChange value={`${tab} ${payouts.total}`}>
      <div className="stack gap-5">
        <div>
          <h1 className="t1" data-focus tabIndex={-1}>
            {t.menu.payouts}
          </h1>
          <p className="text-muted">{t.payouts.text}</p>
        </div>
        <div className="row *:bg-paper">
          <Tabs label={t.tabsLabel} path={PATH} tabs={WORK_TABS} names={t.payouts.tabs} open={tab} />
        </div>
        {payouts.total === 0 && <p className="card text-muted">{t.payouts.none[tab]}</p>}
        {payouts.total > 0 && tab === "done" && <DonePayouts payouts={payouts.items} />}
        {tab === "waiting" && payouts.items.map((payout) => <PayoutToSendCard key={payout.id} {...words} payout={payout} />)}
        <Pager path={PATH} page={payouts.page} totalPage={payouts.totalPage} query={tab === "waiting" ? undefined : { tab }} />
      </div>
    </FocusOnChange>
  );
}
