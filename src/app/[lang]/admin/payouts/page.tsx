import type { Metadata } from "next";
import { PayoutList } from "@/components/modules/Admin/PayoutList";
import { readPage } from "@/components/shared/Pager";
import { readTab } from "@/components/shared/Tabs";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { requireAdmin } from "@/lib/session";
import { WORK_TABS } from "@/types/admin.types";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.payouts };
}

export default async function PayoutsPage({ searchParams }: PageProps<"/[lang]/admin/payouts">) {
  await requireAdmin();
  const { tab, page } = await searchParams;
  return <PayoutList tab={readTab(WORK_TABS, tab)} page={readPage(page)} />;
}
