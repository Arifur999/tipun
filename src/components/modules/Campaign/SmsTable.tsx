import { DataTable } from "@/components/shared/DataTable";
import { Pager } from "@/components/shared/Pager";
import { Tabs } from "@/components/shared/Tabs";
import { campaignsCopy } from "@/copy/campaigns";
import { getCopy } from "@/lib/copy";
import { campaignService } from "@/services/campaign.services";
import { RESULT_TABS, type ResultTab } from "@/types/campaign.types";

const TABS_WITHOUT_LINK = ["all", "unsent"] as const;

/** What happened with each person. */
export async function SmsTable({ id, hasLink, tab, page }: { id: string; hasLink: boolean; tab: ResultTab; page: number }) {
  const { t } = await getCopy(campaignsCopy);
  const people = await campaignService.people(id, tab, page);
  const path = `/dashboard/campaigns/${id}`;
  return (
    <section className="card stack min-w-0 gap-3">
      <h2 className="t2">{t.each}</h2>
      <Tabs label={t.eachLabel} path={path} tabs={hasLink ? RESULT_TABS : TABS_WITHOUT_LINK} names={t.eachTabs} open={tab} />
      {people.total === 0 ? (
        <p className="p-2 text-muted">{t.nobodyHere}</p>
      ) : (
        <DataTable
          label={t.each}
          columns={[{ name: t.phone }, { name: t.file.name }, { name: t.file.sms }, ...(hasLink ? [{ name: t.result }] : [])]}
          rows={people.items.map(({ id: smsId, phone, name, status, reply }) => ({
            id: smsId,
            cells: [
              phone,
              <span key="name" className="min-w-0 break-words">
                {name ?? t.replies.dash}
              </span>,
              t.smsState[status],
              ...(hasLink
                ? [
                    <span key="reply" className={`chip ${reply === "CONFIRMED" ? "chip-ink" : reply ? "chip-line" : ""}`.trim()}>
                      {status === "SENT" ? t.replies[reply ?? "none"] : t.replies.dash}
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
