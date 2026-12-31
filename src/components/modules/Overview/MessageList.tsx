import { campaignsCopy } from "@/copy/campaigns";
import { overviewCopy } from "@/copy/overview";
import { getCopy } from "@/lib/copy";
import { formatDateTime } from "@/lib/format";
import type { Message } from "@/types/overview.types";
import { resultOf } from "./messageText";

/** SMS and calls, the newest first. */
export async function MessageList({ messages }: { messages: Message[] }) {
  const [{ lang, t }, campaigns] = await Promise.all([getCopy(overviewCopy), getCopy(campaignsCopy)]);
  return (
    <ul>
      {messages.map((message) => (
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
  );
}
