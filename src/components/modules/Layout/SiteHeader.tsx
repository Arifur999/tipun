"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LangSwitch } from "@/components/shared/LangSwitch";
import { LogoMark } from "@/components/shared/Logo";
import type { SiteCopy } from "@/copy/site";
import { localHref, splitPath, type Lang } from "@/lib/i18n";

type HeaderCopy = Pick<SiteCopy, "menuLabel" | "menuButton" | "language" | "home" | "pricing" | "docs" | "login" | "signup">;

/** The rounded white menu bar. On a phone the links fold behind a button. */
export function SiteHeader({ lang, t }: { lang: Lang; t: HeaderCopy }) {
  const { path } = splitPath(usePathname());
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;

  const links = [
    { href: "/", label: t.home },
    { href: "/pricing", label: t.pricing },
    { href: "/docs", label: t.docs },
    { href: "/login", label: t.login },
  ];

  return (
    <header className="relative z-3 py-4">
      <div className="wrap">
        <nav aria-label={t.menuLabel} className="site-bar row">
          <Link href={localHref(lang, "/")} className="wordmark mr-auto">
            <LogoMark /> Tipun
          </Link>
          <LangSwitch lang={lang} label={t.language} className="site-lang-small" />
          <button
            type="button"
            className="site-menu btn btn-white"
            aria-expanded={open}
            aria-controls="site-links"
            onClick={() => setOpenOn(open ? null : path)}
          >
            {t.menuButton}
          </button>
          <div id="site-links" className="site-links" data-open={open}>
            {links.map((link) => (
              <Link key={link.href} href={localHref(lang, link.href)} className="nav-item" aria-current={path === link.href ? "page" : undefined}>
                {link.label}
              </Link>
            ))}
            <LangSwitch lang={lang} label={t.language} className="site-lang mx-1" />
            <Link href={localHref(lang, "/signup")} className="btn btn-black">
              {t.signup}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
