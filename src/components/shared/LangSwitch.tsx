"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { LANGS, localHref, splitPath, type Lang } from "@/lib/i18n";

const NAMES: Record<Lang, string> = { bn: "বাংলা", en: "EN" };

/** Both languages in a pill. The other one opens the same page. */
export function LangSwitch({ lang, label, className = "" }: { lang: Lang; label: string; className?: string }) {
  const { path } = splitPath(usePathname());
  const router = useRouter();

  /** Carries ?page=2 and #token=... along. The link itself has only the path, so the page can be built ahead of time. */
  const keepRest = (event: MouseEvent, href: string) => {
    const rest = window.location.search + window.location.hash;
    if (!rest || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    router.push(href + rest);
  };

  return (
    <span className={`lang ${className}`.trim()} role="group" aria-label={label}>
      {LANGS.map((item) => {
        if (item === lang)
          return (
            <span key={item} lang={item} aria-current="true">
              {NAMES[item]}
            </span>
          );
        const href = localHref(item, path);
        return (
          <Link key={item} href={href} lang={item} aria-label={item === "en" ? "EN, English" : undefined} onClick={(event) => keepRest(event, href)}>
            {NAMES[item]}
          </Link>
        );
      })}
    </span>
  );
}
