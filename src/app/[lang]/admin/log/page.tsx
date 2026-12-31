import type { Metadata } from "next";
import { getAdminWords } from "@/components/modules/Admin/adminWords";
import { LogButton } from "@/components/modules/Admin/LogButton";
import { LogTable } from "@/components/modules/Admin/LogTable";
import { readPage } from "@/components/shared/Pager";
import { readTab } from "@/components/shared/Tabs";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { requireAdmin } from "@/lib/session";
import { LOG_TABS } from "@/types/admin.types";
import { idSchema } from "@/zod/id";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.log };
}

export default async function LogPage({ searchParams }: PageProps<"/[lang]/admin/log">) {
  await requireAdmin();
  const [words, { tab: asked, page, customer: id }] = await Promise.all([getAdminWords(), searchParams]);
  const { t } = words;
  const tab = readTab(LOG_TABS, asked);
  const customer = idSchema.safeParse({ id }).data?.id ?? "";
  return (
    <div className="stack gap-5">
      <div className="row justify-between gap-4">
        <div className="min-w-0">
          <h1 className="t1">{t.menu.log}</h1>
          <p className="text-muted">{t.log.text}</p>
        </div>
        <LogButton {...words} tab={tab} customer={customer} />
      </div>
      <LogTable tab={tab} page={readPage(page)} customer={customer} />
    </div>
  );
}
