import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { cancelCampaignAction, moveCampaignAction } from "@/app/[lang]/dashboard/campaigns/_action";
import { CallResults } from "@/components/modules/Campaign/CallResults";
import { ExcelButton } from "@/components/modules/Campaign/ExcelButton";
import { KeepLooking } from "@/components/modules/Campaign/KeepLooking";
import { isOnlyCalling, secondsUntilNews } from "@/components/modules/Campaign/progress";
import { Results } from "@/components/modules/Campaign/Results";
import { SmsTable } from "@/components/modules/Campaign/SmsTable";
import { StoppedNotice } from "@/components/modules/Security/StoppedNotice";
import { ActionButton } from "@/components/shared/ActionButton";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { readPage } from "@/components/shared/Pager";
import { readTab } from "@/components/shared/Tabs";
import { campaignsCopy } from "@/copy/campaigns";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { formatDateTime } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { orNotFound } from "@/lib/orNotFound";
import { requireMe } from "@/lib/session";
import { campaignService } from "@/services/campaign.services";
import { RESULT_TABS } from "@/types/campaign.types";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(campaignsCopy);
  return { title: t.report };
}

/** One campaign: what it is doing now and what came of it. */
export default async function CampaignPage({ params, searchParams }: PageProps<"/[lang]/dashboard/campaigns/[id]">) {
  const me = await requireMe();
  const [{ lang, t }, { id }, { tab, page }] = await Promise.all([getCopy(campaignsCopy), params, searchParams]);
  const campaign = await orNotFound(campaignService.get(id));
  const { state, startAt, settledAt, call } = campaign;
  const copyHref = localHref(lang, `/dashboard/campaigns/new?from=${campaign.id}`);
  if (state === "DRAFT") redirect(copyHref);

  const isOver = state === "FINISHED" || state === "CANCELLED";
  const isPaused = state === "PAUSED";
  const maySend = me.business?.maySend ?? false;
  const status = campaign.waitsFor ?? (isOnlyCalling(campaign) ? "CALLS" : state);
  const time = state === "NEXT" ? startAt : settledAt;
  return (
    <div className="stack gap-5">
      {state === "LIVE" && !campaign.waitsFor && <KeepLooking seconds={secondsUntilNews(campaign)} />}
      {!isOver && <StoppedNotice me={me} />}
      <FocusOnChange value={`${isPaused} ${state === "CANCELLED"}`} onlyWhenLost>
        <div className="row justify-between gap-4">
          <div className="min-w-0">
            <h1 className="t1 break-words outline-none" data-focus tabIndex={-1}>
              {campaign.name}
            </h1>
            <p role="status" className="text-muted">
              {campaign.refusedFor
                ? t.refused.replace("{reason}", () => campaign.refusedFor ?? "")
                : t.status[status].replace("{time}", time ? formatDateTime(lang, time) : "")}
            </p>
          </div>
          <div className="row gap-2.5">
            <Link href={localHref(lang, "/dashboard/campaigns")} className="btn btn-white">
              {t.all}
            </Link>
            {(state === "LIVE" || (isPaused && maySend)) && (
              <ActionButton
                lang={lang}
                errors={errorsCopy[lang]}
                label={isPaused ? t.resume : t.pause}
                action={moveCampaignAction.bind(null, { id: campaign.id, to: isPaused ? "ACTIVE" : "PAUSED" })}
              />
            )}
            {isOver ? (
              <>
                <ExcelButton lang={lang} t={t} errors={errorsCopy[lang]} id={campaign.id} hasCalls={call !== null} name={campaign.name} />
                <Link href={copyHref} className="btn btn-black" prefetch={false}>
                  {t.again}
                </Link>
              </>
            ) : (
              maySend && (
                <ConfirmButton
                  lang={lang}
                  errors={errorsCopy[lang]}
                  label={t.cancel}
                  sure={t.cancelSure}
                  no={t.no}
                  action={cancelCampaignAction.bind(null, { id: campaign.id })}
                />
              )
            )}
          </div>
        </div>
      </FocusOnChange>
      <Results lang={lang} t={t} campaign={campaign} />
      {call && <CallResults lang={lang} t={t.calls} call={call} calls={campaign.calls} nextCallAt={campaign.nextCallAt} />}
      <section className="card stack min-w-0 gap-2">
        <h2 className="t2">{t.smsText}</h2>
        <p className="well break-words whitespace-pre-wrap">{campaign.text}</p>
        {campaign.sender && <p className="text-muted">{t.sentAs.replace("{name}", campaign.sender)}</p>}
      </section>
      <SmsTable campaign={campaign} tab={readTab(RESULT_TABS, tab)} page={readPage(page)} />
    </div>
  );
}
