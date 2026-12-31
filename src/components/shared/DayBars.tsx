import { formatShortTaka, formatWeekday } from "@/lib/format";
import type { Lang } from "@/lib/i18n";

/** A bar of taka for each day, the last one in black. Screen readers get the same numbers from the table that belongs below it. */
export function DayBars({ lang, bars }: { lang: Lang; bars: { day: string; value: number }[] }) {
  const highest = Math.max(...bars.map(({ value }) => value), 1);
  return (
    <div aria-hidden="true" className="flex h-[190px] items-end gap-1.5 md:gap-3">
      {bars.map(({ day, value }, index) => (
        <div key={day} className="stack h-full min-w-0 flex-1 items-center justify-end gap-1 text-[13px]">
          <span className="num whitespace-nowrap">{formatShortTaka(lang, value)}</span>
          <span
            className={`w-full max-w-[52px] rounded-t-[6px] ${index === bars.length - 1 ? "bg-ink" : "bg-line-2"}`}
            style={{ height: `${(Math.max(value, 0) / highest) * 72}%`, minHeight: 3 }}
          />
          <span className="text-muted">{formatWeekday(lang, day)}</span>
        </div>
      ))}
    </div>
  );
}
