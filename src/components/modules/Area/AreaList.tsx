import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { Pager } from "@/components/shared/Pager";
import { areasCopy } from "@/copy/areas";
import { getCopy } from "@/lib/copy";
import type { AreaOrder } from "@/types/area.types";
import type { Page } from "@/types/api.types";
import { AreaCard } from "./AreaCard";

/** The orders by area, the newest first. */
export async function AreaList({ orders, balance, maySend }: { orders: Page<AreaOrder>; balance: string; maySend: boolean }) {
  const { t } = await getCopy(areasCopy);
  return (
    <FocusOnChange value={orders.items.map(({ status }) => status).join()} onlyWhenLost>
      <section className="stack min-w-0 gap-4" id="orders">
        <h2 className="t2" data-focus tabIndex={-1}>
          {t.list}
        </h2>
        {orders.items.length === 0 && <p className="card text-muted">{t.none}</p>}
        {orders.items.map((order) => (
          <AreaCard key={order.id} order={order} balance={balance} maySend={maySend} />
        ))}
        <Pager path="/dashboard/areas" page={orders.page} totalPage={orders.totalPage} at="orders" />
      </section>
    </FocusOnChange>
  );
}
