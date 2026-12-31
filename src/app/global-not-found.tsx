import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import "@/styles/tipun-base.css";
import "@/styles/tipun-site.css";
import { LogoMark } from "@/components/shared/Logo";
import { siteCopy } from "@/copy/site";
import { fontVariables } from "@/lib/fonts";
import { LANGS, localHref } from "@/lib/i18n";

export const metadata: Metadata = { title: "404 | Tipun" };

/** One page for every address that does not exist. It is built once, before the visitor's language is known, so it says it in both. */
export default function GlobalNotFound() {
  return (
    <html lang="bn" className={fontVariables}>
      <body>
        <main className="wrap grid min-h-screen place-items-center py-10">
          <div className="card stack w-full max-w-3xl gap-12 rounded-panel px-6 py-10 text-lg md:p-16">
            <span className="wordmark">
              <LogoMark /> Tipun
            </span>
            {LANGS.map((lang) => {
              const t = siteCopy[lang];
              const Heading = lang === "bn" ? "h1" : "h2";
              return (
                <div key={lang} lang={lang} className="stack items-start gap-4">
                  <Heading className="d2">{t.notFoundTitle}</Heading>
                  <p className="text-muted">{t.notFoundText}</p>
                  <Link className={`btn btn-big ${lang === "bn" ? "btn-black" : "btn-line"}`} href={localHref(lang, "/")}>
                    {t.backHome}
                  </Link>
                </div>
              );
            })}
          </div>
        </main>
      </body>
    </html>
  );
}
