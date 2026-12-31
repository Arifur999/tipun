import Link from "next/link";
import { DataTable } from "@/components/shared/DataTable";
import { Pager } from "@/components/shared/Pager";
import { Tabs } from "@/components/shared/Tabs";
import { campaignsCopy } from "@/copy/campaigns";
import { getCopy } from "@/lib/copy";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { campaignService } from "@/services/campaign.services";
import { CAMPAIGN_TABS, type CampaignTab } from "@/types/campaign.types";
import { StateChip } from "./StateChip";

const PATH = "/dashboard/campaigns";

export async function CampaignTable({ tab, page }: { tab: CampaignTab; page: number }) {
  const { lang, t } = await getCopy(campaignsCopy);
  const campaigns = await campaignService.all(tab, page);
  const button = (id: string, name: string, isDraft: boolean) => {
    const text = isDraft ? t.write : t.report;
    return (
      <Link
        key="open"
        href={localHref(lang, isDraft ? `${PATH}/new?from=${id}` : `${PATH}/${id}`)}
        className="btn btn-white"
        prefetch={false}
        aria-label={`${text}: ${name}`}
      >
        {text}
      </Link>
    );
  };
  return (
    <section className="card stack min-w-0 gap-2.5">
      <Tabs label={t.tabsLabel} path={PATH} tabs={CAMPAIGN_TABS} names={t.tabs} open={tab} />
      {campaigns.total === 0 ? (
        <p className="p-2 text-muted">{tab === "all" ? t.first : t.none}</p>
      ) : (
        <DataTable
          label={t.title}
          columns={[{ name: t.name }, { name: t.when }, { name: t.people, end: true }, { name: t.cost, end: true }, { name: t.state }, { name: t.action }]}
          rows={campaigns.items.map(({ id, name, state, startAt, people, held, spent }) => ({
            id,
            cells: [
              <span key="name" className="break-words">
                {name}
              </span>,
              startAt ? formatDateTime(lang, startAt) : t.asap,
              formatNumber(lang, people),
              spent ? formatMoney(lang, spent) : state === "DRAFT" ? formatMoney(lang, "0") : t.upTo.replace("{amount}", formatMoney(lang, held)),
              <StateChip key="state" t={t} state={state} />,
              button(id, name, state === "DRAFT"),
            ],
          }))}
        />
      )}
      <Pager path={PATH} page={campaigns.page} totalPage={campaigns.totalPage} query={tab === "all" ? undefined : { tab }} />
    </section>
  );
}
