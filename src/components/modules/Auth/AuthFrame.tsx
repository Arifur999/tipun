import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import "@/styles/tipun-auth.css";
import { LangSwitch } from "@/components/shared/LangSwitch";
import { LogoMark } from "@/components/shared/Logo";
import { StartOver } from "@/components/shared/StartOver";
import { authCopy } from "@/copy/auth";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";

interface AuthFrameProps {
  photo: string;
  photoAlt: string;
  /** Which part of the photo to keep in view, as a Tailwind class */
  photoView?: string;
  line: string;
  children: ReactNode;
}

/** The white sheet of the login pages: a photo with one sentence on the left, the form on the right. */
export async function AuthFrame({ photo, photoAlt, photoView = "", line, children }: AuthFrameProps) {
  const { lang, t } = await getCopy(authCopy);
  return (
    <div className="auth">
      <div className="auth-sheet">
        <div className="auth-photo on-dark">
          <Image src={photo} alt={photoAlt} fill preload sizes="(max-width: 860px) 100vw, 543px" className={`photo ${photoView}`} />
          <div className="auth-top">
            <Link href={localHref(lang, "/")} aria-label={t.home} className="auth-logo wordmark">
              <LogoMark /> Tipun
            </Link>
            <LangSwitch lang={lang} label={t.language} />
          </div>
          <p className="auth-line">{line}</p>
        </div>
        <main id="main" className="auth-main">
          <StartOver>{children}</StartOver>
        </main>
      </div>
    </div>
  );
}
