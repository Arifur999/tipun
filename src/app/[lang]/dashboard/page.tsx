import Link from "next/link";
import { LiveCard } from "@/components/modules/Campaign/LiveCard";
import { KycNotice } from "@/components/modules/Kyc/KycNotice";
import { Overview } from "@/components/modules/Overview/Overview";
import { AccountCard } from "@/components/modules/Panel/AccountCard";
import { ConfirmNotice } from "@/components/modules/Panel/ConfirmNotice";
import { StoppedNotice } from "@/components/modules/Security/StoppedNotice";
import { WarningNotice } from "@/components/modules/Security/WarningNotice";
import { PriceNotice } from "@/components/modules/Wallet/PriceNotice";
import { errorsCopy } from "@/copy/errors";
import { overviewCopy } from "@/copy/overview";
import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";
import { formatDate } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { requireMe } from "@/lib/session";

export default async function DashboardPage() {
  const me = await requireMe();
  const [{ lang, t }, panel] = await Promise.all([getCopy(overviewCopy), getCopy(panelCopy)]);
  const { business } = me;
  const about = t.text.replace("{date}", formatDate(lang, new Date().toISOString())).replace("{name}", () => business?.name ?? me.name);
  return (
    <div className="stack gap-5">
      <div className="row justify-between gap-4">
        <div className="min-w-0">
          <h1 className="t1">{t.title}</h1>
          <p className="break-words text-muted">{about}</p>
        </div>
        <Link href={localHref(lang, "/dashboard/campaigns/new")} className="btn btn-black">
          {t.create}
        </Link>
      </div>
      {!me.emailVerified && <ConfirmNotice lang={lang} t={panel.t} errors={errorsCopy[lang]} email={me.email} />}
      <KycNotice me={me} />
      <WarningNotice me={me} />
      <StoppedNotice me={me} />
      {business && <PriceNotice senderName={business.senderName} />}
      {business && <LiveCard maySend={business.maySend} />}
      {business ? <Overview me={me} level={business.level} /> : <AccountCard me={me} />}
    </div>
  );
}
