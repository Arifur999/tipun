"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Icon, type IconName } from "@/components/shared/Icon";
import { localHref, splitPath, type Lang } from "@/lib/i18n";

export interface PanelLink {
  href: string;
  label: string;
  icon: IconName;
  /** The start page: it counts only on itself, every other link also on the pages below it */
  isStart?: true | undefined;
}

export function PanelLinks({ lang, links }: { lang: Lang; links: PanelLink[] }) {
  const { path } = splitPath(usePathname());
  const isHere = ({ href, isStart }: PanelLink) => path === href || (!isStart && path.startsWith(`${href}/`));
  const here = useRef<HTMLAnchorElement>(null);

  // On a phone the menu is one line that scrolls sideways. The page someone is on has to be in sight there.
  useEffect(() => {
    const link = here.current;
    const line = link?.parentElement;
    if (line) line.scrollLeft = link.offsetLeft - line.offsetLeft - (line.clientWidth - link.offsetWidth) / 2;
  }, [path]);

  return links.map((link) => (
    <Link
      key={link.href}
      ref={isHere(link) ? here : undefined}
      href={localHref(lang, link.href)}
      className="nav-item"
      aria-current={isHere(link) ? "page" : undefined}
    >
      <Icon name={link.icon} />
      {link.label}
    </Link>
  ));
}
