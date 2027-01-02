import { AccountCard } from "@/components/modules/Panel/AccountCard";
import { BalanceCard } from "@/components/modules/Wallet/BalanceCard";
import { overviewCopy } from "@/copy/overview";
import { getCopy } from "@/lib/copy";
import { isOwner } from "@/lib/session";
import { kycService } from "@/services/kyc.services";
import { overviewService } from "@/services/overview.services";
import { safetyService } from "@/services/safety.services";
import { walletService } from "@/services/wallet.services";
import type { Me } from "@/types/auth.types";
import { LatestCard } from "./LatestCard";
import { SpentWeek } from "./SpentWeek";
import { TodayCards } from "./TodayCards";
import { TodoCard } from "./TodoCard";
import { todosOf } from "./todos";

/** The money, what needs doing, and how today and the week go. */
export async function Overview({ me, level }: { me: Me; level: NonNullable<Me["business"]>["level"] }) {
  const [{ lang, t }, overview, wallet, safety, kyc] = await Promise.all([
    getCopy(overviewCopy),
    overviewService.mine(),
    walletService.get(),
    safetyService.mine(),
    level === "VERIFIED" && isOwner(me) ? kycService.mine() : null,
  ]);
  const wasBusy = overview.latest.length > 0;
  return (
    <>
      <div className="row items-stretch gap-5">
        <BalanceCard balance={wallet.balance} safety={safety} />
        <TodoCard todos={todosOf(lang, t.todo, { overview, wallet, level, papers: kyc?.PAPERS ?? null, isOwner: isOwner(me) })} />
      </div>
      <TodayCards days={overview.days} today={overview.today} />
      {wasBusy ? (
        <div className="row items-stretch gap-5">
          <SpentWeek days={overview.days} />
          <LatestCard latest={overview.latest} />
        </div>
      ) : (
        <AccountCard me={me} />
      )}
    </>
  );
}
