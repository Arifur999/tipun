"use client";

import { useRouter } from "next/navigation";
import { refuseCampaignAction, releaseCampaignAction } from "@/app/[lang]/admin/campaigns/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { Facts } from "@/components/shared/Facts";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { formatDate, formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import type { CampaignToRead } from "@/types/admin.types";
import type { AdminWords } from "./adminWords";
import { CustomerLink } from "./CustomerLink";
import { ReasonForm } from "./ReasonForm";

/** One campaign on hold: what it says, why the system held it and the decision. */
export function ReviewCard({ campaign, ...words }: AdminWords & { campaign: CampaignToRead }) {
  const router = useRouter();
  const [isRefusing, setRefusing] = useUntilLeave(false);
  const { lang, t, errors } = words;
  const { id, business, text, people, held, doubts, startAt, since } = campaign;
  // Without a name in it, everyone gets the same text
  const examples = [...new Set(campaign.examples)].filter((example) => example !== text);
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
              { name: t.campaigns.people, value: formatNumber(lang, people) },
              { name: t.campaigns.held, value: formatMoney(lang, held) },
              { name: t.campaigns.start, value: isPlanned ? formatDateTime(lang, startAt) : t.campaigns.now },
              { name: t.campaigns.since, value: formatDateTime(lang, since) },
              { name: t.campaigns.opened, value: formatDate(lang, business.createdAt) },
            ]}
          />
        </div>
      </div>
      <div className="row gap-2.5">
        <ConfirmButton
          lang={lang}
          errors={errors}
          label={t.campaigns.release}
          sure={t.campaigns.releaseSure}
          no={t.no}
          about={business.name}
          action={releaseCampaignAction.bind(null, { id })}
        />
        <button
          type="button"
          className="btn btn-white"
          aria-expanded={isRefusing}
          aria-label={`${t.campaigns.refuse}: ${business.name}`}
          onClick={() => setRefusing(!isRefusing)}
        >
          {t.campaigns.refuse}
        </button>
      </div>
      {isRefusing ? (
        <div className="well md:p-5">
          <ReasonForm
            {...words}
            label={t.campaigns.reason}
            hint={t.campaigns.reasonHint}
            submitLabel={t.campaigns.refuse}
            action={(reason) => refuseCampaignAction({ id, reason })}
            onDone={() => router.refresh()}
          />
        </div>
      ) : (
        doubts.includes("LINK") && <p className="text-muted">{t.campaigns.releaseNote}</p>
      )}
    </section>
  );
}
