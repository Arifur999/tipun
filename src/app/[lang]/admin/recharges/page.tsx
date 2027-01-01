import type { Metadata } from "next";
import { RechargeList } from "@/components/modules/Admin/RechargeList";
import { readPage } from "@/components/shared/Pager";
import { readTab } from "@/components/shared/Tabs";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { readText } from "@/lib/readText";
import { requireAdmin } from "@/lib/session";
import { RECHARGE_TABS } from "@/types/admin.types";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.recharges };
}

export default async function RechargesPage({ searchParams }: PageProps<"/[lang]/admin/recharges">) {
  await requireAdmin();
  const { tab, find, page } = await searchParams;
  return <RechargeList tab={readTab(RECHARGE_TABS, tab)} find={readText(find, 60)} page={readPage(page)} />;
}
