import { AccountCard } from "@/components/modules/Panel/AccountCard";
import { ConfirmNotice } from "@/components/modules/Panel/ConfirmNotice";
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
      <div className="row items-stretch gap-5">
        <AccountCard me={me} />
        <section className="card stack min-w-0 flex-[5_1_300px] gap-4 p-7">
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
    </div>
  );
}
