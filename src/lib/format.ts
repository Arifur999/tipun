import type { Lang } from "@/lib/i18n";

const LOCALE: Record<Lang, string> = { bn: "bn-BD", en: "en-US" };

/** A whole number in the page's digits: ১০,০০০ or 10,000. */
export const formatNumber = (lang: Lang, value: number) => Math.round(value).toLocaleString(LOCALE[lang]);

/** Taka with both paisa digits: ৳০.৪০ or ৳0.40. */
export const formatRate = (lang: Lang, value: number) => `৳${value.toLocaleString(LOCALE[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Taka rounded to a whole number: ৳১,০০০ or ৳1,000. */
export const formatTaka = (lang: Lang, value: number) => `৳${formatNumber(lang, value)}`;

const BANGLA_DIGITS = "০১২৩৪৫৬৭৮৯";

/** ০১৭ typed on a Bangla keyboard means 017. */
export const toEnglishDigits = (text: string) => text.replace(/[০-৯]/g, (digit) => String(BANGLA_DIGITS.indexOf(digit)));
