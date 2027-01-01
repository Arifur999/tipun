import type { Metadata } from "next";
import type { Policy } from "@/copy/policy";
import { POLICY_SINCE, type PolicyPath } from "@/data/policy";
import type { Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/site";

/** Like pageMeta. A draft stays out of search engines. */
export const policyMeta = (lang: Lang, path: PolicyPath, { pageTitle, text }: Policy): Metadata => ({
  ...pageMeta(lang, path, pageTitle, text),
  ...(POLICY_SINCE ? {} : { robots: { index: false } }),
});
