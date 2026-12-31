import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import "@/styles/tipun-base.css";
import "@/styles/tipun-site.css";
import { siteCopy } from "@/copy/site";
import { getCopy } from "@/lib/copy";
import { fontVariables } from "@/lib/fonts";
import { LANGS } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy(siteCopy);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.title, template: "%s | Tipun" },
    description: t.description,
    openGraph: { type: "website", siteName: "Tipun", title: t.title, description: t.description },
  };
}

export const viewport: Viewport = { themeColor: "#ffffff" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { lang, t } = await getCopy(siteCopy);
  return (
    <html lang={lang} className={fontVariables}>
      <body>
        <a href="#main" className="skip btn btn-black">
          {t.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
