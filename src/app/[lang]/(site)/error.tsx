"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessagePage } from "@/components/shared/MessagePage";
import { siteCopy } from "@/copy/site";
import { localHref, splitPath } from "@/lib/i18n";

/** Shown when a page fails to render. "Try again" renders it once more without a full reload. */
export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const { lang } = splitPath(usePathname());
  const t = siteCopy[lang];
  return (
    <MessagePage title={t.errorTitle} text={t.errorText}>
      <button type="button" className="btn btn-big btn-black" onClick={retry}>
        {t.retry}
      </button>
      <Link className="btn btn-big btn-white" href={localHref(lang, "/")}>
        {t.backHome}
      </Link>
    </MessagePage>
  );
}
