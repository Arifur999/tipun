import { DataTable } from "@/components/shared/DataTable";
import { Pager } from "@/components/shared/Pager";
import { Tabs } from "@/components/shared/Tabs";
import { campaignsCopy } from "@/copy/campaigns";
import { getCopy } from "@/lib/copy";
import { campaignService } from "@/services/campaign.services";
import { RESULT_TABS, type CampaignDetail, type ResultTab } from "@/types/campaign.types";
import { callText } from "./callText";

/** Only the tabs that can have someone in them */
function tabsOf({ hasLink, call }: SmsTableProps["campaign"]) {
  if (call) return RESULT_TABS;
  return hasLink ? RESULT_TABS.filter((tab) => tab !== "callme") : (["all", "unsent"] as const);
}

interface SmsTableProps {
  campaign: Pick<CampaignDetail, "id" | "hasLink" | "call">;
  tab: ResultTab;
  page: number;
}

/** What happened with each person. */
export async function SmsTable({ campaign, tab, page }: SmsTableProps) {
  const { id, hasLink, call: calling } = campaign;
  const hasAnswers = hasLink || calling !== null;
  const { lang, t } = await getCopy(campaignsCopy);
  const people = await campaignService.people(id, tab, page);
  const path = `/dashboard/campaigns/${id}`;
  return (
    <section className="card stack min-w-0 gap-3">
      <h2 className="t2">{t.each}</h2>
      <Tabs label={t.eachLabel} path={path} tabs={tabsOf(campaign)} names={t.eachTabs} open={tab} />
      {people.total === 0 ? (
        <p className="p-2 text-muted">{t.nobodyHere}</p>
      ) : (
        <DataTable
          label={t.each}
          columns={[
            { name: t.phone },
            { name: t.file.name },
            { name: t.file.sms },
            ...(calling ? [{ name: t.file.call }] : []),
            ...(hasAnswers ? [{ name: t.result }] : []),
          ]}
          rows={people.items.map(({ id: smsId, phone, name, status, reply, call }) => ({
            id: smsId,
            cells: [
              phone,
              <span key="name" className="min-w-0 break-words">
                {name ?? t.replies.dash}
              </span>,
              t.smsState[status],
              ...(calling ? [callText(lang, t, call)] : []),
              ...(hasAnswers
                ? [
                    <span key="reply" className={`chip ${reply === "CONFIRMED" ? "chip-ink" : reply ? "chip-line" : ""}`.trim()}>
                      {reply || status === "SENT" ? t.replies[reply ?? "none"] : t.replies.dash}
                    </span>,
                  ]
                : []),
            ],
          }))}
        />
      )}
      <Pager path={path} page={people.page} totalPage={people.totalPage} query={tab === "all" ? undefined : { tab }} />
    </section>
  );
}
