import type { MetadataRoute } from "next";
import { POLICY_PAGES, POLICY_SINCE } from "@/data/policy";
import { LANGS, localHref } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const PAGES = ["/", "/pricing", "/docs", ...(POLICY_SINCE ? POLICY_PAGES : [])];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((path) =>
    LANGS.map((lang) => ({
      url: SITE_URL + localHref(lang, path),
      alternates: { languages: Object.fromEntries(LANGS.map((other) => [other, SITE_URL + localHref(other, path)])) },
    })),
  );
}
