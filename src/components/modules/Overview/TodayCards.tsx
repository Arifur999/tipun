import { overviewCopy } from "@/copy/overview";
import { getCopy } from "@/lib/copy";
import { formatNumber } from "@/lib/format";
import type { Overview } from "@/types/overview.types";

/** What went out today and what people answered. */
export async function TodayCards({ days, today }: Pick<Overview, "days" | "today">) {
  const { lang, t } = await getCopy(overviewCopy);
  const count = (value: number) => formatNumber(lang, value);
  const hint = (words: string, value: number) => value > 0 && words.replace("{count}", count(value));
  const newest = days.at(-1);
  const cards = [
    { name: t.cards.sms, value: newest?.sms ?? 0, hint: hint(t.cards.unsent, today.unsent) },
    { name: t.cards.calls, value: newest?.calls ?? 0, hint: hint(t.cards.missed, today.missed) },
    { name: t.cards.confirmed, value: today.confirmed, hint: hint(t.cards.cancelled, today.cancelled) },
    { name: t.cards.callMe, value: today.callMe, hint: today.callMe > 0 && t.cards.callMeHint },
  ];
  return (
    <dl className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
      {cards.map((card) => (
        <div key={card.name} className="card stack min-w-0 gap-0.5 break-words">
          <dt className="text-muted">{card.name}</dt>
          <dd className="num text-[40px] leading-tight font-semibold">{count(card.value)}</dd>
          {card.hint && <dd className="text-[15px] text-muted">{card.hint}</dd>}
        </div>
      ))}
    </dl>
  );
}
