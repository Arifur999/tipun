import Link from "next/link";
import { contactsCopy } from "@/copy/contacts";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { contactsService } from "@/services/contacts.services";
import { StopForm } from "./StopForm";

export async function StoppedCard() {
  const { lang, t } = await getCopy(contactsCopy);
  const { total } = await contactsService.stopped(1);
  return (
    <section className="card ink on-dark stack min-w-0 flex-[4_1_300px] gap-3.5 md:p-7">
      <h2 className="t2">{t.stoppedTitle}</h2>
      <strong className="num text-[46px] leading-[1.1]">{formatNumber(lang, total)}</strong>
      <p className="text-on-ink">{t.stoppedText}</p>
      <StopForm lang={lang} t={t} errors={errorsCopy[lang]} />
      {total > 0 && (
        <Link href={localHref(lang, "/dashboard/contacts/stopped")} className="btn btn-line mt-auto">
          {t.seeStopped}
        </Link>
      )}
    </section>
  );
}
