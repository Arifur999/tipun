import { campaignsCopy } from "@/copy/campaigns";
import { overviewCopy } from "@/copy/overview";
import { getCopy } from "@/lib/copy";
import { formatDateTime } from "@/lib/format";
import type { Message } from "@/types/overview.types";
import { resultOf } from "./messageText";

/** The newest SMS and calls. */
export async function LatestCard({ latest }: { latest: Message[] }) {
  const [{ lang, t }, campaigns] = await Promise.all([getCopy(overviewCopy), getCopy(campaignsCopy)]);
  return (
    <section className="card min-w-0 flex-[5_1_340px] md:p-7">
      <h2 className="t2 mb-3">{t.latest.title}</h2>
      <ul>
        {latest.map((message) => (
          <li key={message.id} className="row justify-between gap-x-4 gap-y-2 border-t border-line py-3.5 last:pb-0">
            <div className="min-w-0 flex-[1_1_180px]">
              <strong className="font-semibold">{message.phone}</strong>
              <p className="break-words text-muted">{[t.latest.kinds[message.kind], message.from].filter(Boolean).join(", ")}</p>
              <p className="text-[15px] text-muted">{formatDateTime(lang, message.at)}</p>
            </div>
            <span className="chip">{resultOf(lang, t.latest, campaigns.t.replies, message)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
