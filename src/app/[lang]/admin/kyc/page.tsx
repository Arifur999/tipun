import type { Metadata } from "next";
import { CheckTable } from "@/components/modules/Admin/CheckTable";
import { readPage } from "@/components/shared/Pager";
import { readTab } from "@/components/shared/Tabs";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { requireAdmin } from "@/lib/session";
import { WORK_TABS } from "@/types/admin.types";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.kyc };
}

export default async function ChecksPage({ searchParams }: PageProps<"/[lang]/admin/kyc">) {
  await requireAdmin();
  const [{ t }, { tab, page }] = await Promise.all([getCopy(adminCopy), searchParams]);
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.menu.kyc}</h1>
        <p className="text-muted">{t.kyc.text}</p>
      </div>
      <CheckTable tab={readTab(WORK_TABS, tab)} page={readPage(page)} />
    </div>
  );
}
