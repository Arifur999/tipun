import Form from "next/form";
import { Field } from "@/components/shared/Field";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { Pager } from "@/components/shared/Pager";
import { Tabs } from "@/components/shared/Tabs";
import { localHref } from "@/lib/i18n";
import { adminService } from "@/services/admin.services";
import { RECHARGE_TABS, type RechargeTab } from "@/types/admin.types";
import { getAdminWords } from "./adminWords";
import { RechargeCard } from "./RechargeCard";
import { RechargeRows } from "./RechargeRows";

const PATH = "/admin/recharges";

/** What no payment company could settle, and a search through every recharge there is. A card that got its decision is gone, so the cursor goes back to the heading. */
export async function RechargeList({ tab, find, page }: { tab: RechargeTab; find: string; page: number }) {
  const [words, recharges] = await Promise.all([getAdminWords(), adminService.recharges(tab, find, page)]);
  const { lang, t } = words;
  const query = find ? { find } : undefined;
  // Found by the number on the bank statement: the money came after the recharge was cancelled
  const late = find && tab !== "waiting" ? recharges.items.filter(({ method, status }) => method === "BANK" && status === "CANCELLED") : [];
  return (
    <FocusOnChange value={`${tab} ${find} ${recharges.total} ${late.length}`}>
      <div className="stack gap-5">
        <div>
          <h1 className="t1" data-focus tabIndex={-1}>
            {t.menu.recharges}
          </h1>
          <p className="text-muted">{t.recharges.text}</p>
        </div>
        <Form key={find} action={localHref(lang, PATH)} className="card row items-start gap-3" role="search">
          <div className="min-w-0 flex-[0_1_420px]">
            <Field label={t.recharges.find} name="find" type="search" autoComplete="off" maxLength={60} defaultValue={find} hint={t.recharges.findHint} />
          </div>
          <input type="hidden" name="tab" value="all" />
          <button type="submit" className="btn btn-white md:mt-8">
            {t.customers.search}
          </button>
        </Form>
        <div className="row *:bg-paper">
          <Tabs label={t.tabsLabel} path={PATH} tabs={RECHARGE_TABS} names={t.recharges.tabs} open={tab} query={query} />
        </div>
        {recharges.total === 0 && (
          <p role="status" className="card break-words text-muted">
            {find ? t.recharges.noneFound.replace("{find}", () => find) : t.recharges.none[tab]}
          </p>
        )}
        {recharges.total > 0 && tab !== "waiting" && <RechargeRows label={t.recharges.tabs[tab]} recharges={recharges.items} />}
        {(tab === "waiting" ? recharges.items : late).map((recharge) => (
          <RechargeCard key={recharge.id} {...words} recharge={recharge} />
        ))}
        <Pager path={PATH} page={recharges.page} totalPage={recharges.totalPage} query={{ ...query, ...(tab !== "waiting" && { tab }) }} />
      </div>
    </FocusOnChange>
  );
}
