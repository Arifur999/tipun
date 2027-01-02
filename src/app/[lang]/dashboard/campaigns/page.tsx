import type { Metadata } from "next";
import Link from "next/link";
import { CampaignTable } from "@/components/modules/Campaign/CampaignTable";
import { LiveCard } from "@/components/modules/Campaign/LiveCard";
import { StoppedNotice } from "@/components/modules/Security/StoppedNotice";
import { readPage } from "@/components/shared/Pager";
import { readTab } from "@/components/shared/Tabs";
import { campaignsCopy } from "@/copy/campaigns";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { requireMe } from "@/lib/session";
import { CAMPAIGN_TABS } from "@/types/campaign.types";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(campaignsCopy);
  return { title: t.title };
}

export default async function CampaignsPage({ searchParams }: PageProps<"/[lang]/dashboard/campaigns">) {
  const me = await requireMe();
  const [{ lang, t }, { tab, page }] = await Promise.all([getCopy(campaignsCopy), searchParams]);
  return (
    <div className="stack gap-5">
      <div className="row justify-between gap-4">
        <div>
          <h1 className="t1">{t.title}</h1>
          <p className="text-muted">{t.text}</p>
        </div>
        <Link href={localHref(lang, "/dashboard/campaigns/new")} className="btn btn-black">
          {t.create}
        </Link>
      </div>
      <StoppedNotice me={me} />
      <LiveCard maySend={me.business?.maySend ?? false} />
      <CampaignTable tab={readTab(CAMPAIGN_TABS, tab)} page={readPage(page)} />
    </div>
  );
}
