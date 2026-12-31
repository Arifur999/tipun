import type { Lang } from "@/lib/i18n";

const LOCALE: Record<Lang, string> = { bn: "bn-BD", en: "en-US" };

/** A whole number in the page's digits: ১০,০০০ or 10,000. */
export const formatNumber = (lang: Lang, value: number) => Math.round(value).toLocaleString(LOCALE[lang]);

/** Taka with both paisa digits: ৳০.৪০ or ৳0.40. */
export const formatRate = (lang: Lang, value: number) => `৳${value.toLocaleString(LOCALE[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** A price with up to four digits behind the dot, because suppliers count that fine: ৳0.40 or ৳0.2875. */
export const formatFineRate = (lang: Lang, value: number) => `৳${value.toLocaleString(LOCALE[lang], { minimumFractionDigits: 2, maximumFractionDigits: 4 })}`;

/** Taka rounded to a whole number: ৳১,০০০ or ৳1,000. */
export const formatTaka = (lang: Lang, value: number) => `৳${formatNumber(lang, value)}`;

/** An amount as the API writes it, "500.00" or "-12.50", with paisa only when there are any: ৳500, −৳12.50. */
export function formatMoney(lang: Lang, amount: string) {
  const value = Number(amount);
  const text = Number.isInteger(value) ? formatTaka(lang, Math.abs(value)) : formatRate(lang, Math.abs(value));
  return value < 0 ? `−${text}` : text;
}

/** The same in as few signs as possible, for a small space: ৳৯৫০, ৳১২ হা or ৳12K. */
export const formatShortTaka = (lang: Lang, value: number) =>
  Math.abs(value) < 10_000 ? formatTaka(lang, value) : `৳${value.toLocaleString(LOCALE[lang], { notation: "compact", maximumFractionDigits: 1 })}`;

/** The day in Bangladesh, wherever our server is: ৩১ ডিসেম্বর ২০২৬ or 31 December 2026. */
export const formatDate = (lang: Lang, time: string) =>
  new Date(time).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { timeZone: "Asia/Dhaka", day: "numeric", month: "long", year: "numeric" });

/** The month: ডিসেম্বর ২০২৬ or December 2026. */
export const formatMonth = (lang: Lang, time: string) =>
  new Date(time).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { timeZone: "Asia/Dhaka", month: "long", year: "numeric" });

/** A day with the time. */
export const formatDateTime = (lang: Lang, time: string) =>
  `${formatDate(lang, time)}, ${new Date(time).toLocaleTimeString(LOCALE[lang], { timeZone: "Asia/Dhaka", hour: "numeric", minute: "2-digit" })}`;

/** The day of the week, short: বুধ or Wed. */
export const formatWeekday = (lang: Lang, day: string) => new Date(day).toLocaleDateString(LOCALE[lang], { timeZone: "Asia/Dhaka", weekday: "short" });

const BANGLA_DIGITS = "০১২৩৪৫৬৭৮৯";

/** ০১৭ typed on a Bangla keyboard means 017. */
export const toEnglishDigits = (text: string) => text.replace(/[০-৯]/g, (digit) => String(BANGLA_DIGITS.indexOf(digit)));
