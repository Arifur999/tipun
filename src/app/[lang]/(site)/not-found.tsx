import Link from "next/link";
import { MessagePage } from "@/components/shared/MessagePage";
import { siteCopy } from "@/copy/site";
import { getCopy } from "@/lib/copy";
import { localHref } from "@/lib/i18n";

export default async function NotFound() {
  const { lang, t } = await getCopy(siteCopy);
  return (
    <MessagePage title={t.notFoundTitle} text={t.notFoundText}>
      <Link className="btn btn-big btn-black" href={localHref(lang, "/")}>
        {t.backHome}
      </Link>
    </MessagePage>
  );
}
