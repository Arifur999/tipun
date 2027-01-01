import type { Lang } from "@/lib/i18n";

export const POLICY_PAGES = ["/terms", "/privacy", "/refund"] as const;

export type PolicyPath = (typeof POLICY_PAGES)[number];

/**
 * The day the owner and a lawyer approved the three pages, such as "2027-03-01".
 * While this is null the pages say that they are a draft, and search engines skip them.
 */
export const POLICY_SINCE: string | null = null;

/** What those pages promise, in numbers. Draft ones, like the prices. */
export const POLICY = {
  /** Unused balance is paid back within so many days */
  refundDays: 10,
  /** Questions about someone's data are answered within so many days */
  answerDays: 30,
  /** So many days ahead we tell about a big change */
  noticeDays: 30,
  /** So long a closed account can be opened again. Then what it held is deleted. The same number as REOPEN_DAYS in the API. */
  reopenDays: 30,
  /** For damage we cause we pay at most what the customer spent in so many months */
  liabilityMonths: 3,
} as const;

interface Gaps {
  court: string;
  serverPlace: string;
  keepRecords: string;
}

/** Nobody but the owner and a lawyer can fill these in. */
export const POLICY_GAPS: Record<Lang, Gaps> = {
  bn: { court: "[কোন জেলার]", serverPlace: "[কোন দেশে]", keepRecords: "[কত বছর]" },
  en: { court: "[which district]", serverPlace: "[which country]", keepRecords: "[how many years]" },
};
