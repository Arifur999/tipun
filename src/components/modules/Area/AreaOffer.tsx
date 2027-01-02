import Link from "next/link";
import { acceptAreaAction } from "@/app/[lang]/dashboard/areas/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { areasCopy } from "@/copy/areas";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import type { AreaOrder } from "@/types/area.types";

interface AreaOfferProps {
  id: string;
  offer: NonNullable<AreaOrder["offer"]>;
  /** Nobody said yes in time */
  isOver: boolean;
  balance: string;
  maySend: boolean;
}

/** Our price, and the button that says yes to exactly this price. Everyone in the team sees it, because everyone may recharge for it. */
export async function AreaOffer({ id, offer, isOver, balance, maySend }: AreaOfferProps) {
  const { lang, t } = await getCopy(areasCopy);
  const { people, total, note, until } = offer;
  const missing = Number(total) - Number(balance);
  const amount = formatMoney(lang, total);
  return (
    <div className="stack gap-3 rounded-well border-2 border-text p-4 md:p-5">
      <p className="row items-baseline gap-x-3">
        <strong className="num text-3xl">{amount}</strong>
        <span>{t.price.replace("{count}", formatNumber(lang, people))}</span>
      </p>
      {note && <p className="break-words">{note}</p>}
      <p className="text-muted">{isOver ? t.overText : t.until.replace("{date}", formatDateTime(lang, until))}</p>
      {!isOver &&
        (missing > 0 ? (
          <div className="row gap-3">
            <p className="font-semibold">{t.missing.replace("{amount}", formatMoney(lang, missing.toFixed(2)))}</p>
            <Link href={localHref(lang, "/dashboard/recharge")} className="btn btn-black">
              {t.recharge}
            </Link>
          </div>
        ) : (
          maySend && (
            <div className="row">
              <ConfirmButton
                lang={lang}
                errors={errorsCopy[lang]}
                label={t.accept}
                sure={t.acceptSure.replace("{amount}", amount)}
                no={t.no}
                about={amount}
                action={acceptAreaAction.bind(null, { id, people, total })}
              />
            </div>
          )
        ))}
    </div>
  );
}
