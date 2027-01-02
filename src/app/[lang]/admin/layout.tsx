import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PanelFrame } from "@/components/modules/Panel/PanelFrame";
import type { PanelLink } from "@/components/modules/Panel/PanelLinks";
import { adminCopy } from "@/copy/admin";
import { newsCopy } from "@/copy/news";
import { getCopy } from "@/lib/copy";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(adminCopy);
  return { title: t.area, robots: { index: false } };
}

/** The panel of a Super Admin. */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const { lang, t } = await getCopy(adminCopy);
  const links: PanelLink[] = [
    { href: "/admin", label: t.menu.today, icon: "grid", isStart: true },
    { href: "/admin/kyc", label: t.menu.kyc, icon: "id" },
    { href: "/admin/recharges", label: t.menu.recharges, icon: "money" },
    { href: "/admin/payouts", label: t.menu.payouts, icon: "back" },
    { href: "/admin/campaigns", label: t.menu.campaigns, icon: "eye" },
    { href: "/admin/voices", label: t.menu.voices, icon: "phone" },
    { href: "/admin/areas", label: t.menu.areas, icon: "pin" },
    { href: "/admin/watch", label: t.menu.watch, icon: "alert" },
    { href: "/admin/customers", label: t.menu.customers, icon: "people" },
    { href: "/admin/numbers", label: t.menu.numbers, icon: "search" },
    { href: "/admin/prices", label: t.menu.prices, icon: "tag" },
    { href: "/admin/news", label: newsCopy[lang].title, icon: "mail" },
    { href: "/admin/log", label: t.menu.log, icon: "list" },
    { href: "/admin/security", label: t.menu.security, icon: "shield" },
  ];
  return (
    <PanelFrame area={t.area} links={links}>
      {children}
    </PanelFrame>
  );
}
