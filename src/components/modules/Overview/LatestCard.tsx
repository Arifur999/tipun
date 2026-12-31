import { overviewCopy } from "@/copy/overview";
import { getCopy } from "@/lib/copy";
import type { Message } from "@/types/overview.types";
import { MessageList } from "./MessageList";

export async function LatestCard({ latest }: { latest: Message[] }) {
  const { t } = await getCopy(overviewCopy);
  return (
    <section className="card min-w-0 flex-[5_1_340px] md:p-7">
      <h2 className="t2 mb-3">{t.latest.title}</h2>
      <MessageList messages={latest} />
    </section>
  );
}
