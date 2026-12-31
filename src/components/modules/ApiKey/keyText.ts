import type { ApiKeysCopy } from "@/copy/apiKeys";
import { formatMoney } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { ApiKey } from "@/types/apikey.types";

/** What is left to show of a key: sk_live_...7Kq2 */
export const shortKey = ({ kind, ending }: ApiKey) => `${kind === "LIVE" ? "sk_live" : "sk_test"}_...${ending}`;

export const spentText = (lang: Lang, t: ApiKeysCopy, { spentToday, dailyLimit }: ApiKey) =>
  dailyLimit ? `${formatMoney(lang, spentToday)} / ${formatMoney(lang, dailyLimit)}` : t.free;
