import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { OpenNews } from "@/components/modules/News/OpenNews";
import { PanelFrame } from "@/components/modules/Panel/PanelFrame";
import type { PanelLink } from "@/components/modules/Panel/PanelLinks";
import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(panelCopy);
  return { title: t.pageTitle, robots: { index: false } };
}

/** The panel of a customer. The menu lists only what works today. */
export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const { t } = await getCopy(panelCopy);
  const links: PanelLink[] = [
    { href: "/dashboard", label: t.start, icon: "grid", isStart: true },
    { href: "/dashboard/campaigns", label: t.campaigns, icon: "send" },
    { href: "/dashboard/areas", label: t.areas, icon: "pin" },
    { href: "/dashboard/messages", label: t.messages, icon: "list" },
    { href: "/dashboard/voices", label: t.voices, icon: "phone" },
    { href: "/dashboard/contacts", label: t.contacts, icon: "people" },
    { href: "/dashboard/api-keys", label: t.apiKeys, icon: "key" },
    { href: "/dashboard/recharge", label: t.recharge, icon: "money" },
    { href: "/dashboard/kyc", label: t.kyc, icon: "id" },
    { href: "/dashboard/security", label: t.security, icon: "shield" },
    { href: "/docs", label: t.docs, icon: "code" },
    { href: "/pricing", label: t.pricing, icon: "tag" },
  ];
  return (
    <PanelFrame area={t.area} links={links}>
      <Suspense>
        <OpenNews />
      </Suspense>
      {children}
    </PanelFrame>
  );
}
