import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/tipun-panel.css";
import { PanelNav } from "@/components/modules/Panel/PanelNav";
import { KeepFresh } from "@/components/shared/KeepFresh";
import { panelCopy } from "@/copy/panel";
import { getCopy } from "@/lib/copy";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(panelCopy);
  return { title: t.pageTitle, robots: { index: false } };
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="panel">
      <KeepFresh />
      <PanelNav />
      <main id="main" className="panel-main">
        {children}
      </main>
    </div>
  );
}
