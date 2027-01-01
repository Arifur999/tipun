import type { Metadata } from "next";
import { SentTable } from "@/components/modules/Sent/SentTable";
import { readPage } from "@/components/shared/Pager";
import { readTab } from "@/components/shared/Tabs";
import { sentCopy } from "@/copy/sent";
import { getCopy } from "@/lib/copy";
import { readText } from "@/lib/readText";
import { requireMe } from "@/lib/session";
import { z } from "@/lib/zod";
import { SENT_TABS } from "@/types/sent.types";

const readDay = z.iso.date().catch("");

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(sentCopy);
  return { title: t.title };
}

export default async function MessagesPage({ searchParams }: PageProps<"/[lang]/dashboard/messages">) {
  await requireMe();
  const [{ t }, { tab, find, day, page }] = await Promise.all([getCopy(sentCopy), searchParams]);
  return (
    <div className="stack gap-5">
      <div>
        <h1 className="t1">{t.title}</h1>
        <p className="text-muted">{t.text}</p>
      </div>
      <SentTable tab={readTab(SENT_TABS, tab)} find={readText(find, 30)} day={readDay.parse(day)} page={readPage(page)} />
    </div>
  );
}
