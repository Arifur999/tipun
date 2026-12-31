import type { Metadata } from "next";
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
  const [{ t }, { tab, page, customer }] = await Promise.all([getCopy(adminCopy), searchParams]);
  const only = idSchema.safeParse({ id: customer });
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.menu.log}</h1>
        <p className="text-muted">{t.log.text}</p>
      </div>
      <LogTable tab={readTab(LOG_TABS, tab)} page={readPage(page)} customer={only.success ? only.data.id : ""} />
    </div>
  );
}
