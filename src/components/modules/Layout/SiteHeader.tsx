"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { LangSwitch } from "@/components/shared/LangSwitch";
import { LogoMark } from "@/components/shared/Logo";
import type { SiteCopy } from "@/copy/site";
import { localHref, splitPath, type Lang } from "@/lib/i18n";

type HeaderCopy = Pick<SiteCopy, "menuLabel" | "menuButton" | "language" | "home" | "pricing" | "docs" | "login" | "signup" | "toPanel">;

/** The rounded white menu bar. On a phone the links fold behind a button. */
export function SiteHeader({ lang, t, isIn }: { lang: Lang; t: HeaderCopy; isIn: boolean }) {
  const { path } = splitPath(usePathname());
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // Next.js keeps a page you left in memory. Close the menu on the way out, or it is still open when you come back.
  useLayoutEffect(() => close, []);

  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !open) return;
    close();
    menuButton.current?.focus();
  };

  const links = [
    { href: "/", label: t.home },
    { href: "/pricing", label: t.pricing },
    { href: "/docs", label: t.docs },
    ...(isIn ? [] : [{ href: "/login", label: t.login }]),
  ];

  return (
    <header className="relative z-3 py-4">
      <div className="wrap">
        <nav aria-label={t.menuLabel} className="site-bar row" onKeyDown={closeOnEscape}>
          <Link href={localHref(lang, "/")} className="wordmark mr-auto">
            <LogoMark /> Tipun
          </Link>
          <LangSwitch lang={lang} label={t.language} className="site-lang-small" />
          <button
            ref={menuButton}
            type="button"
            className="site-menu btn btn-white"
            aria-expanded={open}
            aria-controls="site-links"
            onClick={() => setOpen(!open)}
          >
            {t.menuButton}
          </button>
          <div id="site-links" className="site-links" data-open={open}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={localHref(lang, link.href)}
                className="nav-item"
                aria-current={path === link.href ? "page" : undefined}
                onClick={close}
              >
                {link.label}
              </Link>
            ))}
            <LangSwitch lang={lang} label={t.language} className="site-lang mx-1" />
            <Link href={localHref(lang, isIn ? "/dashboard" : "/signup")} className="btn btn-black" onClick={close}>
              {isIn ? t.toPanel : t.signup}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
