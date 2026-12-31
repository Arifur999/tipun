"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANGS, localHref, splitPath, type Lang } from "@/lib/i18n";

const NAMES: Record<Lang, string> = { bn: "বাংলা", en: "EN" };

/** Both languages in a pill. The other one opens the same page. */
export function LangSwitch({ lang, label, className = "" }: { lang: Lang; label: string; className?: string }) {
  const { path } = splitPath(usePathname());
  return (
    <span className={`lang ${className}`.trim()} role="group" aria-label={label}>
      {LANGS.map((item) =>
        item === lang ? (
          <span key={item} lang={item} aria-current="true">
            {NAMES[item]}
          </span>
        ) : (
          <Link key={item} href={localHref(item, path)} lang={item} aria-label={item === "en" ? "EN, English" : undefined}>
            {NAMES[item]}
          </Link>
        ),
      )}
    </span>
  );
}
