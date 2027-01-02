import type { Metadata } from "next";
import { connection } from "next/server";
import { AreaForm } from "@/components/modules/Area/AreaForm";
import { AreaList } from "@/components/modules/Area/AreaList";
import { KycNotice } from "@/components/modules/Kyc/KycNotice";
import { WarningNotice } from "@/components/modules/Security/WarningNotice";
import { AskOwner } from "@/components/modules/Team/AskOwner";
import { readPage } from "@/components/shared/Pager";
import { areasCopy } from "@/copy/areas";
import { districtsCopy } from "@/copy/districts";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { startTimes } from "@/lib/dhakaTime";
import { formatNumber } from "@/lib/format";
import { requireMe } from "@/lib/session";
import { areaService } from "@/services/area.services";
import { voiceService } from "@/services/voice.services";
import { walletService } from "@/services/wallet.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(areasCopy);
  return { title: t.title };
}

/** SMS and calls to an area: ask for a price, say yes, and see how many people it reached. */
export default async function AreasPage({ searchParams }: PageProps<"/[lang]/dashboard/areas">) {
  const me = await requireMe();
  await connection();
  const page = readPage((await searchParams).page);
  const [{ lang, t }, orders, { callsAreOn, voices }, wallet] = await Promise.all([
    getCopy(areasCopy),
    areaService.all(page),
    voiceService.all(),
    walletService.get(),
  ]);
  const maySend = me.business?.maySend ?? false;
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.title}</h1>
        <p className="text-muted">{t.text}</p>
      </div>
      <KycNotice me={me} />
      <WarningNotice me={me} />
      {!maySend && <AskOwner about="send" />}
      {/* On a phone the orders are far below the form */}
      {maySend && orders.items.some(({ status }) => status === "PRICED") && (
        <p className="card row justify-between gap-3 border-2 border-text">
          <strong className="font-semibold">{t.answer}</strong>
          <a href="#orders" className="btn btn-black">
            {t.see}
          </a>
        </p>
      )}
      <div className="row items-start gap-5">
        {maySend && me.business?.level !== "STARTER" && (
          <AreaForm
            lang={lang}
            t={t.form}
            errors={errorsCopy[lang]}
            districts={districtsCopy[lang]}
            voices={callsAreOn ? voices.filter(({ status }) => status === "APPROVED") : null}
            times={startTimes()}
          />
        )}
        <aside className="card ink on-dark stack min-w-0 flex-[4_1_300px] gap-4 md:p-7">
          <h2 className="t2">{t.how}</h2>
          <ol className="stack gap-3">
            {t.steps.map((step, index) => (
              <li key={step} className="row flex-nowrap items-start gap-3">
                <span className="num text-xl font-semibold">{formatNumber(lang, index + 1)}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="border-t border-line-ink pt-4 text-on-ink">{t.honest}</p>
        </aside>
      </div>
      <AreaList orders={orders} balance={wallet.balance} maySend={maySend} />
    </div>
  );
}
