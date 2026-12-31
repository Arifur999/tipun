import type { ReactNode } from "react";
import { SiteFooter } from "@/components/modules/Layout/SiteFooter";
import { SiteHeader } from "@/components/modules/Layout/SiteHeader";
import { siteCopy } from "@/copy/site";
import { getCopy } from "@/lib/copy";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const { lang, t } = await getCopy(siteCopy);
  const { menuLabel, menuButton, language, home, pricing, docs, login, signup } = t;
  return (
    <>
      <SiteHeader lang={lang} t={{ menuLabel, menuButton, language, home, pricing, docs, login, signup }} />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
