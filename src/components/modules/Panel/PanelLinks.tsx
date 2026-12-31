"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/shared/Icon";
import { localHref, splitPath, type Lang } from "@/lib/i18n";

export interface PanelLink {
  href: string;
  label: string;
  icon: IconName;
}

export function PanelLinks({ lang, links }: { lang: Lang; links: PanelLink[] }) {
  const { path } = splitPath(usePathname());
  /** The start page counts only on itself, every other link also on the pages below it */
  const isHere = (href: string) => path === href || (href !== "/dashboard" && path.startsWith(`${href}/`));
  return links.map((link) => (
    <Link key={link.href} href={localHref(lang, link.href)} className="nav-item" aria-current={isHere(link.href) ? "page" : undefined}>
      <Icon name={link.icon} />
      {link.label}
    </Link>
  ));
}
