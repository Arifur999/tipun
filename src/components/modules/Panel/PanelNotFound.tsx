import Link from "next/link";
import { siteCopy } from "@/copy/site";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";

/** For an address in a panel that does not exist. The way back leads to the panel of whoever is logged in. */
export async function PanelNotFound() {
  const { lang, t } = await getCopy(siteCopy);
  return (
    <div className="stack items-start gap-3">
      <h1 className="t1">{t.notFoundTitle}</h1>
      <p className="text-muted">{t.notFoundText}</p>
      <Link href={localHref(lang, "/dashboard")} className="btn btn-black">
        {t.backHome}
      </Link>
    </div>
  );
}
