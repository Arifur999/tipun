import type { Metadata } from "next";
import { CustomerTable } from "@/components/modules/Admin/CustomerTable";
import { readPage } from "@/components/shared/Pager";
import { readTab } from "@/components/shared/Tabs";
import { adminCopy } from "@/copy/admin";
import { getCopy } from "@/lib/copy";
import { readText } from "@/lib/readText";
import { requireAdmin } from "@/lib/session";
import { CUSTOMER_TABS } from "@/types/admin.types";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.menu.customers };
}

export default async function CustomersPage({ searchParams }: PageProps<"/[lang]/admin/customers">) {
  await requireAdmin();
  const [{ t }, { tab, page, find }] = await Promise.all([getCopy(adminCopy), searchParams]);
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.menu.customers}</h1>
        <p className="text-muted">{t.customers.text}</p>
      </div>
      <CustomerTable tab={readTab(CUSTOMER_TABS, tab)} page={readPage(page)} find={readText(find, 60)} />
    </div>
  );
}
