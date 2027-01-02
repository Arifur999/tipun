"use client";

import { refuseCampaignAction, releaseCampaignAction } from "@/app/[lang]/admin/campaigns/_action";
import { Facts } from "@/components/shared/Facts";
import { formatDate, formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import type { CampaignToRead } from "@/types/admin.types";
import type { AdminWords } from "./adminWords";
import { CustomerLink } from "./CustomerLink";
import { YesOrReason } from "./YesOrReason";

/** One campaign on hold: what it says, why the system held it and the decision. */
export function ReviewCard({ campaign, ...words }: AdminWords & { campaign: CampaignToRead }) {
  const { lang, t } = words;
  const { id, business, text, sender, people, held, doubts, call, startAt, since } = campaign;
  // Without a name in it, everyone gets the same text
  const examples = [...new Set(campaign.examples)].filter((example) => example !== text);
  const callWords = ({ name, after }: { name: string; after: number }) =>
    t.campaigns.callAfter.replace("{hours}", formatNumber(lang, after)).replace("{name}", () => name);
  const isPlanned = startAt && startAt > since;
  return (
    <section className="card stack gap-5 md:p-7" aria-label={business.name}>
      <h2 className="text-xl">
        <CustomerLink lang={lang} customer={business} />
      </h2>
      <div className="row items-start gap-x-10 gap-y-5">
        <div className="stack min-w-0 flex-[3_1_340px] gap-4">
          <div>
            <h3 className="mb-1.5 text-muted">{t.campaigns.sms}</h3>
            <p className="well break-words whitespace-pre-wrap">{text}</p>
          </div>
          {examples.length > 0 && (
            <div>
              <h3 className="mb-1.5 text-muted">{t.campaigns.examples}</h3>
              <ul className="stack gap-2">
                {examples.map((example, index) => (
                  <li key={index} className="rounded-[14px] border border-line px-4 py-3 break-words whitespace-pre-wrap">
                    {example}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="stack min-w-0 flex-[2_1_280px] gap-4">
          <div>
            <h3 className="mb-1.5 text-muted">{t.campaigns.why}</h3>
            <ul className="list-disc space-y-1 pl-5 font-semibold">
              {doubts.map((rule) => (
                <li key={rule}>{t.campaigns.doubts[rule]}</li>
              ))}
            </ul>
          </div>
          <Facts
            rows={[
              ...(sender ? [{ name: t.sender.title, value: sender }] : []),
              { name: t.campaigns.people, value: formatNumber(lang, people) },
              { name: t.campaigns.held, value: formatMoney(lang, held) },
              { name: t.campaigns.start, value: isPlanned ? formatDateTime(lang, startAt) : t.campaigns.now },
              ...(call ? [{ name: t.campaigns.call, value: callWords(call) }] : []),
              { name: t.campaigns.since, value: formatDateTime(lang, since) },
              { name: t.campaigns.opened, value: formatDate(lang, business.createdAt) },
            ]}
          />
        </div>
      </div>
      <YesOrReason
        {...words}
        about={business.name}
        words={t.campaigns.answer}
        yes={{ label: t.campaigns.answer.yes, sure: t.campaigns.answer.yesSure, withPassword: (password) => releaseCampaignAction({ id, password }) }}
        onNo={(reason, harmful) => refuseCampaignAction({ id, reason, harmful })}
      >
        {doubts.includes("LINK") && <p className="text-muted">{t.campaigns.releaseNote}</p>}
      </YesOrReason>
    </section>
  );
}
