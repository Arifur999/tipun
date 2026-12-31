import Link from "next/link";
import { Suspense } from "react";
import { LangSwitch } from "@/components/shared/LangSwitch";
import { LogoMark } from "@/components/shared/Logo";
import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { PanelLinks, type PanelLink } from "./PanelLinks";
import { PanelUser } from "./PanelUser";

/** The black menu of a panel. The parts that depend on the address or the person arrive a moment later. */
export async function PanelNav({ area, links }: { area: string; links: PanelLink[] }) {
  const { lang, t } = await getCopy(panelCopy);
  return (
    <nav aria-label={t.menuLabel} className="panel-nav on-dark">
      <Link href={localHref(lang, "/")} className="panel-brand">
        <LogoMark inverted />
        <span className="leading-tight">
          <strong className="text-xl">Tipun</strong>
          <br />
          <span className="text-sm text-on-ink">{area}</span>
        </span>
      </Link>
      <div className="panel-links">
        <Suspense
          fallback={links.map((link) => (
            <span key={link.href} className="nav-item">
              {link.label}
            </span>
          ))}
        >
          <PanelLinks lang={lang} links={links} />
        </Suspense>
      </div>
      <Suspense>
        <LangSwitch lang={lang} label={t.language} className="panel-lang" />
      </Suspense>
      <div className="panel-user">
        <Suspense>
          <PanelUser />
        </Suspense>
      </div>
    </nav>
  );
}
