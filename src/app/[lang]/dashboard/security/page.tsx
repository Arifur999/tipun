import type { Metadata } from "next";
import { ActivityCard } from "@/components/modules/Security/ActivityCard";
import { CloseCard } from "@/components/modules/Security/CloseCard";
import { DevicesCard } from "@/components/modules/Security/DevicesCard";
import { LimitCard } from "@/components/modules/Security/LimitCard";
import { LoginCard } from "@/components/modules/Security/LoginCard";
import { StoppedByUs } from "@/components/modules/Security/StoppedByUs";
import { StoppedCard } from "@/components/modules/Security/StoppedCard";
import { StoppedNotice } from "@/components/modules/Security/StoppedNotice";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { readPage } from "@/components/shared/Pager";
import { StartOver } from "@/components/shared/StartOver";
import { errorsCopy } from "@/copy/errors";
import { securityCopy } from "@/copy/security";
import { getCopy } from "@/lib/copy";
import { isOwner, requireMe } from "@/lib/session";
import { accountService } from "@/services/account.services";
import { safetyService } from "@/services/safety.services";
import { stopSendingAction } from "./_action";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(securityCopy);
  return { title: t.title };
}

export default async function SecurityPage({ searchParams }: PageProps<"/[lang]/dashboard/security">) {
  const me = await requireMe();
  const [{ lang, t }, { page }, account, safety] = await Promise.all([
    getCopy(securityCopy),
    searchParams,
    accountService.mine(),
    // Someone who belongs to no customer has nothing to send or to spend
    me.business ? safetyService.mine() : null,
  ]);
  const isMine = isOwner(me);
  const words = { lang, t, errors: errorsCopy[lang] };
  return (
    <div className="stack gap-5">
      <FocusOnChange value={safety?.stoppedAt}>
        <div className="row justify-between gap-4">
          <div className="min-w-0">
            <h1 className="t1">{t.title}</h1>
            <p className="text-muted">{t.text}</p>
          </div>
          {safety && !safety.stoppedAt && (
            <div data-focus tabIndex={-1}>
              <ConfirmButton lang={lang} errors={words.errors} label={t.sending.stop} sure={t.sending.sure} no={t.no} action={stopSendingAction} />
            </div>
          )}
        </div>
        {isMine && safety?.stoppedByUs && <StoppedByUs />}
        {!isMine && <StoppedNotice me={me} />}
        {isMine && safety?.stoppedAt && <StoppedCard {...words} stoppedAt={safety.stoppedAt} />}
      </FocusOnChange>
      <div className="row items-start gap-5">
        <LoginCard me={me} account={account} />
        {isMine && safety && (
          <StartOver>
            <LimitCard {...words} safety={safety} />
          </StartOver>
        )}
      </div>
      <DevicesCard account={account} />
      {me.business && <ActivityCard page={readPage(page)} />}
      {me.business?.role === "OWNER" && <CloseCard {...words} />}
    </div>
  );
}
