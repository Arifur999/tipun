import type { Metadata } from "next";
import { NumberLookup } from "@/components/modules/Admin/NumberLookup";
import { readPage } from "@/components/shared/Pager";
import { sentCopy } from "@/copy/sent";
import { getCopy } from "@/lib/copy";
import { readText } from "@/lib/readText";
import { requireAdmin } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(sentCopy);
  return { title: t.number.title };
}

export default async function NumbersPage({ searchParams }: PageProps<"/[lang]/admin/numbers">) {
  await requireAdmin();
  const [{ t }, { find, page }] = await Promise.all([getCopy(sentCopy), searchParams]);
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.number.title}</h1>
        <p className="max-w-[70ch] text-muted">{t.number.text}</p>
      </div>
      <NumberLookup find={readText(find, 30)} page={readPage(page)} />
    </div>
  );
}
