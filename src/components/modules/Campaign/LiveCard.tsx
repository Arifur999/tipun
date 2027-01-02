import Link from "next/link";
import { moveCampaignAction } from "@/app/[lang]/dashboard/campaigns/_action";
import { ActionButton } from "@/components/shared/ActionButton";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { campaignsCopy } from "@/copy/campaigns";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { formatMoney, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { campaignService } from "@/services/campaign.services";
import { KeepLooking } from "./KeepLooking";
import { secondsUntilNews } from "./progress";

/** The campaign that is running right now. Nothing at all when there is none. Everyone may pause it, going on is sending. */
export async function LiveCard({ maySend }: { maySend: boolean }) {
  const { lang, t } = await getCopy(campaignsCopy);
  const [newest] = (await campaignService.all("live", 1)).items;
  if (!newest) return null;
  const campaign = await campaignService.get(newest.id);
  const isPaused = campaign.state === "PAUSED";
  const count = (value: number) => formatNumber(lang, value);
  const facts = [
    campaign.hasLink || campaign.call
      ? { name: t.live.confirmed, value: count(campaign.replies.CONFIRMED) }
      : { name: t.live.sent, value: count(campaign.counts.SENT) },
    { name: t.live.spent, value: formatMoney(lang, campaign.spentSoFar) },
  ];
  return (
    <FocusOnChange value={isPaused} onlyWhenLost>
      <section className="card ink on-dark row gap-x-10 gap-y-5 md:p-7">
        {campaign.state === "LIVE" && !campaign.waitsFor && <KeepLooking seconds={secondsUntilNews(campaign)} />}
        <div className="stack min-w-0 flex-[2_1_300px] items-start gap-1.5">
          <span className="chip">{t.states[campaign.state]}</span>
          <h2 className="t2 max-w-full text-[26px] break-words outline-none" data-focus tabIndex={-1}>
            {campaign.name}
          </h2>
          <p className="text-on-ink">{t.live.text.replace("{people}", count(campaign.people)).replace("{sent}", count(campaign.counts.SENT))}</p>
        </div>
        {facts.map((fact) => (
          <div key={fact.name} className="stack flex-[1_1_130px]">
            <span className="text-on-ink">{fact.name}</span>
            <strong className="num text-[34px] leading-tight">{fact.value}</strong>
          </div>
        ))}
        <div className="row gap-2.5">
          {campaign.state !== "REVIEW" && (maySend || !isPaused) && (
            <ActionButton
              lang={lang}
              errors={errorsCopy[lang]}
              label={isPaused ? t.resume : t.pause}
              action={moveCampaignAction.bind(null, { id: campaign.id, to: isPaused ? "ACTIVE" : "PAUSED" })}
            />
          )}
          <Link href={localHref(lang, `/dashboard/campaigns/${campaign.id}`)} className="btn btn-line" prefetch={false}>
            {t.live.open}
          </Link>
        </div>
      </section>
    </FocusOnChange>
  );
}
