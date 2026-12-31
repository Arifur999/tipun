import type { CampaignsCopy } from "@/copy/campaigns";
import { formatMoney, formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { CampaignDetail } from "@/types/campaign.types";

/** What came of a campaign, in numbers. When people could answer, the answers count most, otherwise the sent SMS do. */
export function Results({ lang, t, campaign }: { lang: Lang; t: CampaignsCopy; campaign: CampaignDetail }) {
  const { counts, replies, people, call, noReply, unsent, spent } = campaign;
  const hasAnswers = campaign.hasLink || call !== null;
  const words = t.results;
  const count = (value: number) => formatNumber(lang, value);
  const main = hasAnswers ? replies.CONFIRMED : counts.SENT;
  const percent = people > 0 ? Math.round((main / people) * 100) : 0;

  const steps = [
    { name: words.sent, value: counts.SENT },
    ...(hasAnswers
      ? [
          { name: words.confirmed, value: replies.CONFIRMED },
          { name: words.cancelled, value: replies.CANCELLED },
          ...(call ? [{ name: words.callMe, value: replies.CALL_ME }] : []),
          { name: words.noReply, value: noReply },
        ]
      : [{ name: words.waiting, value: counts.QUEUED + counts.SENDING }]),
    { name: words.unsent, value: unsent },
  ];
  const cards = [
    ...(hasAnswers
      ? [
          { name: words.cancelled, value: count(replies.CANCELLED), hint: words.cancelledHint },
          ...(call ? [{ name: words.callMe, value: count(replies.CALL_ME), hint: words.callMeHint }] : []),
          { name: words.noReply, value: count(noReply), hint: words.noReplyHint },
        ]
      : [{ name: words.unsent, value: count(unsent), hint: words.unsentHint }]),
    {
      name: spent ? words.cost : words.soFar,
      value: formatMoney(lang, spent ?? campaign.spentSoFar),
      hint: words.costHint.replace("{amount}", formatMoney(lang, campaign.held)),
    },
    spent
      ? { name: words.back, value: formatMoney(lang, (Number(campaign.held) - Number(spent)).toFixed(2)), hint: words.backHint }
      : { name: words.held, value: formatMoney(lang, campaign.held), hint: words.heldHint },
  ];

  return (
    <>
      <div className="row items-stretch gap-5">
        <section className="card ink on-dark stack min-w-0 flex-[4_1_260px] justify-center gap-1.5 md:p-7">
          <h2 className="font-sans text-[17px] font-medium">{hasAnswers ? words.confirmed : words.sent}</h2>
          <strong className="num text-[60px] leading-[1.1]">{count(main)}</strong>
          <span className="text-on-ink">{words.share.replace("{percent}", count(percent)).replace("{total}", count(people))}</span>
        </section>
        <section className="card stack min-w-0 flex-[8_1_420px] gap-3.5 md:p-7">
          <h2 className="t2">{words.title}</h2>
          <dl className="stack gap-3.5">
            {steps.map((step) => (
              <div key={step.name}>
                <div className="row justify-between gap-2">
                  <dt>{step.name}</dt>
                  <dd className="num font-semibold">{count(step.value)}</dd>
                </div>
                <div className="track" aria-hidden="true">
                  <div className="fill" style={{ width: `${people > 0 ? (step.value / people) * 100 : 0}%` }} />
                </div>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-4">
        {cards.map((card) => (
          <div key={card.name} className="card stack gap-0.5">
            <dt className="text-muted">{card.name}</dt>
            <dd className="num text-[32px] leading-snug font-semibold">{card.value}</dd>
            <dd className="text-[15px] text-muted">{card.hint}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
