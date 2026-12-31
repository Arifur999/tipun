import Link from "next/link";
import { Suspense } from "react";
import { LangSwitch } from "@/components/shared/LangSwitch";
import { LogoMark } from "@/components/shared/Logo";
import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { PanelLinks, type PanelLink } from "./PanelLinks";
import { PanelUser } from "./PanelUser";

/** The black menu of the panel. It lists only what works today. The parts that depend on the address or the person arrive a moment later. */
export async function PanelNav() {
  const { lang, t } = await getCopy(panelCopy);
  const links: PanelLink[] = [
    { href: "/dashboard", label: t.start, icon: "grid" },
    { href: "/dashboard/campaigns", label: t.campaigns, icon: "send" },
    { href: "/dashboard/contacts", label: t.contacts, icon: "people" },
    { href: "/dashboard/api-keys", label: t.apiKeys, icon: "key" },
    { href: "/dashboard/recharge", label: t.recharge, icon: "money" },
    { href: "/dashboard/kyc", label: t.kyc, icon: "id" },
    { href: "/dashboard/security", label: t.security, icon: "shield" },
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
