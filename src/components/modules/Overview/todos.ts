import type { OverviewCopy } from "@/copy/overview";
import { formatNumber } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { AccountLevel, Kyc } from "@/types/kyc.types";
import type { Overview } from "@/types/overview.types";
import type { Wallet } from "@/types/wallet.types";

export interface Todo {
  title: string;
  text: string;
  href: string;
  go: string;
}

/** Below this many taka the balance is low, also for someone who hardly sends anything */
const LITTLE = 20;

interface Facts {
  overview: Pick<Overview, "answers" | "days">;
  wallet: Pick<Wallet, "balance" | "prices">;
  level: AccountLevel;
  /** Only known when the business papers are the next step */
  papers: Kyc["PAPERS"] | null;
  /** Someone in the team has no keys to look after */
  isOwner: boolean;
}

/** What a customer should look at now, the most urgent first. Before the NID is checked nobody can recharge or send, so then it is what they can already prepare. */
export function todosOf(lang: Lang, t: OverviewCopy["todo"], { overview: { answers, days }, wallet, level, papers, isOwner }: Facts): Todo[] {
  if (level === "STARTER") {
    return [
      ...(isOwner ? [{ title: t.tryKey, text: t.tryKeyText, href: "/dashboard/api-keys", go: t.goKey }] : []),
      { title: t.addList, text: t.addListText, href: "/dashboard/contacts", go: t.goList },
    ];
  }
  const count = (value: number) => formatNumber(lang, value);
  const people = (key: "cancelled" | "callMe", tab: string) =>
    answers
      .filter((campaign) => campaign[key] > 0)
      .map((campaign) => ({
        title: t[key].replace("{count}", count(campaign[key])),
        text: t[`${key}Text`].replace("{name}", () => campaign.name),
        href: `/dashboard/campaigns/${campaign.campaignId}?tab=${tab}`,
        go: t.see,
      }));

  const balance = Number(wallet.balance);
  const busiestDay = Math.max(...days.map(({ spent }) => Number(spent)));
  const left = Math.max(0, Math.floor(balance / Number(wallet.prices.SMS.now)));
  const money = { href: "/dashboard/recharge", go: t.recharge };
  const isLow = balance < Math.max(LITTLE, busiestDay);

  const paper = { href: "/dashboard/kyc", go: t.goPapers };
  return [
    ...people("callMe", "callme"),
    ...people("cancelled", "cancelled"),
    ...(isLow
      ? [left > 0 ? { title: t.low, text: t.lowText.replace("{count}", count(left)), ...money } : { title: t.empty, text: t.emptyText, ...money }]
      : []),
    ...(papers?.status === "SENT_BACK" ? [{ title: t.papersBack, text: papers.reason ?? "", ...paper }] : []),
    ...(papers?.status === "OPEN" ? [{ title: t.papers, text: t.papersText, ...paper }] : []),
  ];
}
