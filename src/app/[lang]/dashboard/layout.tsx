import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import "@/styles/tipun-panel.css";
import { PanelNav } from "@/components/modules/Panel/PanelNav";
import { PanelUser } from "@/components/modules/Panel/PanelUser";
import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(panelCopy);
  return { title: t.pageTitle, robots: { index: false } };
}

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const { lang, t } = await getCopy(panelCopy);
  return (
    <div className="panel">
      <PanelNav lang={lang} t={t}>
        <Suspense>
          <PanelUser />
        </Suspense>
      </PanelNav>
      <main id="main" className="panel-main">
        {children}
      </main>
    </div>
  );
}
