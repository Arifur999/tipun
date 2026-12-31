import type { MetadataRoute } from "next";
import { LANGS, localHref } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const PAGES = ["/", "/pricing", "/docs"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((path) =>
    LANGS.map((lang) => ({
      url: SITE_URL + localHref(lang, path),
      alternates: { languages: Object.fromEntries(LANGS.map((other) => [other, SITE_URL + localHref(other, path)])) },
    })),
  );
}
