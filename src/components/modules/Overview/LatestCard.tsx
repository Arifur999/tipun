import Link from "next/link";
import { overviewCopy } from "@/copy/overview";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import type { Message } from "@/types/overview.types";
import { MessageList } from "./MessageList";

export async function LatestCard({ latest }: { latest: Message[] }) {
  const { lang, t } = await getCopy(overviewCopy);
  return (
    <section className="card min-w-0 flex-[5_1_340px] md:p-7">
      <div className="row mb-3 justify-between gap-3">
        <h2 className="t2">{t.latest.title}</h2>
        <Link href={localHref(lang, "/dashboard/messages")} className="font-semibold underline underline-offset-4">
          {t.latest.all}
        </Link>
      </div>
      <MessageList messages={latest} />
    </section>
  );
}
