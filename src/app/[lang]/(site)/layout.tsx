import { Suspense, type ComponentProps, type ReactNode } from "react";
import { SiteFooter } from "@/components/modules/Layout/SiteFooter";
import { SiteHeader } from "@/components/modules/Layout/SiteHeader";
import { siteCopy } from "@/copy/site";
import { getCopy } from "@/lib/copy";
import { hasLogin } from "@/lib/session";

/** Someone with a login finds the way back to the panel here. */
async function HeaderForMe(props: Omit<ComponentProps<typeof SiteHeader>, "isIn">) {
  return <SiteHeader {...props} isIn={await hasLogin()} />;
}

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const { lang, t } = await getCopy(siteCopy);
  const { menuLabel, menuButton, language, home, pricing, docs, login, signup, toPanel } = t;
  const header = { lang, t: { menuLabel, menuButton, language, home, pricing, docs, login, signup, toPanel } };
  return (
    <>
      <Suspense fallback={<SiteHeader {...header} isIn={false} />}>
        <HeaderForMe {...header} />
      </Suspense>
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
