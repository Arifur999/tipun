"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/shared/Icon";
import { LangSwitch } from "@/components/shared/LangSwitch";
import { LogoMark } from "@/components/shared/Logo";
import type { PanelCopy } from "@/copy/panel";
import { localHref, splitPath, type Lang } from "@/lib/i18n";

/** The black menu of the panel. It lists only what works today. */
export function PanelNav({ lang, t, children }: { lang: Lang; t: PanelCopy; children: ReactNode }) {
  const { path } = splitPath(usePathname());
  const links: { href: string; label: string; icon: IconName }[] = [
    { href: "/dashboard", label: t.start, icon: "grid" },
    { href: "/docs", label: t.docs, icon: "code" },
    { href: "/pricing", label: t.pricing, icon: "tag" },
  ];

  return (
    <nav aria-label={t.menuLabel} className="panel-nav on-dark">
      <Link href={localHref(lang, "/")} className="panel-brand">
        <LogoMark inverted />
        <span className="leading-tight">
          <strong className="text-xl">Tipun</strong>
          <br />
          <span className="text-sm text-on-ink">{t.area}</span>
        </span>
      </Link>
      <div className="panel-links">
        {links.map((link) => (
          <Link key={link.href} href={localHref(lang, link.href)} className="nav-item" aria-current={path === link.href ? "page" : undefined}>
            <Icon name={link.icon} />
            {link.label}
          </Link>
        ))}
      </div>
      <LangSwitch lang={lang} label={t.language} className="panel-lang" />
      <div className="panel-user">{children}</div>
    </nav>
  );
}
