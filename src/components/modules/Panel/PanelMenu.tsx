import type { Lang } from "@/lib/i18n";
import { isOwner, requireLogin } from "@/lib/session";
import { PanelLinks, type PanelLink } from "./PanelLinks";

export type MenuLink = PanelLink & {
  /** Someone else in the team does not see it */
  forOwner?: true;
};

/** The menu of whoever is logged in. */
export async function PanelMenu({ lang, links }: { lang: Lang; links: MenuLink[] }) {
  const seesAll = isOwner(await requireLogin());
  const mine = links.filter(({ forOwner }) => seesAll || !forOwner).map(({ href, label, icon, isStart }) => ({ href, label, icon, isStart }));
  return <PanelLinks lang={lang} links={mine} />;
}
