import { LiveCard } from "@/components/modules/Campaign/LiveCard";
import { KycNotice } from "@/components/modules/Kyc/KycNotice";
import { AccountCard } from "@/components/modules/Panel/AccountCard";
import { ConfirmNotice } from "@/components/modules/Panel/ConfirmNotice";
import { StoppedNotice } from "@/components/modules/Security/StoppedNotice";
import { BalanceCard } from "@/components/modules/Wallet/BalanceCard";
import { PriceNotice } from "@/components/modules/Wallet/PriceNotice";
import { errorsCopy } from "@/copy/errors";
import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";
import { requireMe } from "@/lib/session";

export default async function DashboardPage() {
  const me = await requireMe();
  const { lang, t } = await getCopy(panelCopy);
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1 break-words">{t.welcome.replace("{name}", () => me.business?.name ?? me.name)}</h1>
        <p className="text-muted">{t.welcomeText}</p>
      </div>
      {!me.emailVerified && <ConfirmNotice lang={lang} t={t} errors={errorsCopy[lang]} email={me.email} />}
      <KycNotice me={me} />
      <StoppedNotice me={me} />
      {me.business && <PriceNotice />}
      {me.business && <LiveCard />}
      <div className="row items-stretch gap-5">
        {me.business && <BalanceCard />}
        <AccountCard me={me} />
      </div>
      <section className="card stack gap-3 md:p-7">
        <div>
          <h2 className="t2">{t.next}</h2>
          <p className="text-muted">{t.nextText}</p>
        </div>
        <ul className="list-disc space-y-2 pl-5">
          {t.coming.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
