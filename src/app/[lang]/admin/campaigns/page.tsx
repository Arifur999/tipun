import type { Metadata } from "next";
import { getAdminWords } from "@/components/modules/Admin/adminWords";
import { ReviewCard } from "@/components/modules/Admin/ReviewCard";
import { RulesCard } from "@/components/modules/Admin/RulesCard";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { Pager, readPage } from "@/components/shared/Pager";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { requireAdmin } from "@/lib/session";
import { adminService } from "@/services/admin.services";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.campaigns };
}

/** Campaigns that wait until one of us has read them, and the rules that hold them back. */
export default async function ReviewPage({ searchParams }: PageProps<"/[lang]/admin/campaigns">) {
  await requireAdmin();
  const page = readPage((await searchParams).page);
  const [words, campaigns, rules] = await Promise.all([getAdminWords(), adminService.campaigns(page), adminService.rules()]);
  const { t } = words;
  return (
    <FocusOnChange value={campaigns.total}>
      <div className="stack gap-5">
        <div>
          <h1 className="t1" data-focus tabIndex={-1}>
            {t.menu.campaigns}
          </h1>
          <p className="text-muted">{t.campaigns.text}</p>
        </div>
        {campaigns.total === 0 && <p className="card text-muted">{t.campaigns.none}</p>}
        {campaigns.items.map((campaign) => (
          <ReviewCard key={campaign.id} {...words} campaign={campaign} />
        ))}
        <Pager path="/admin/campaigns" page={campaigns.page} totalPage={campaigns.totalPage} />
        <RulesCard {...words} rules={rules} />
      </div>
    </FocusOnChange>
  );
}
