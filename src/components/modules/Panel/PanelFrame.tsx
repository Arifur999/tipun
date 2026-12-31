import type { ReactNode } from "react";
import "@/styles/tipun-panel.css";
import { KeepFresh } from "@/components/shared/KeepFresh";
import type { PanelLink } from "./PanelLinks";
import { PanelNav } from "./PanelNav";

interface PanelFrameProps {
  /** Whose panel this is, under the logo */
  area: string;
  links: PanelLink[];
  children: ReactNode;
}

/** The black frame with the menu on the left and a light sheet for the page. Customers and Super Admins have the same one. */
export function PanelFrame({ area, links, children }: PanelFrameProps) {
  return (
    <div className="panel">
      <KeepFresh />
      <PanelNav area={area} links={links} />
      <main id="main" className="panel-main">
        {children}
      </main>
    </div>
  );
}
