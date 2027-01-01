import Link from "next/link";
import { FocusOnChange } from "@/components/shared/FocusOnChange";
import { StartOver } from "@/components/shared/StartOver";
import { TickList } from "@/components/shared/TickList";
import { errorsCopy } from "@/copy/errors";
import { passwordWords } from "@/copy/password";
import { walletCopy } from "@/copy/wallet";
import { POLICY } from "@/data/policy";
import { getCopy } from "@/lib/copy";
import { formatMoney, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import { walletService } from "@/services/wallet.services";
import { PayoutForm } from "./PayoutForm";

/** How much of the balance can go back, and the form to ask for it. One at a time. */
export async function PayoutCard() {
  const [{ lang, t: copy }, { refundable, onTheWayBack }] = await Promise.all([getCopy(walletCopy), walletService.get()]);
  const t = copy.payouts;
  const points = t.points.map((point) => point.replace("{days}", formatNumber(lang, POLICY.refundDays)));
  return (
    <FocusOnChange value={onTheWayBack}>
      <div className="row items-start gap-5">
        <section className="card stack min-w-0 flex-[1_1_340px] gap-4 md:p-7">
          <div data-focus tabIndex={-1}>
            <h2 className="t2">{onTheWayBack ? t.waiting : t.can}</h2>
            <strong className="num text-4xl break-words">{formatMoney(lang, onTheWayBack ?? refundable)}</strong>
          </div>
          {onTheWayBack && <p>{t.waitingText}</p>}
          {!onTheWayBack && Number(refundable) === 0 && <p className="text-muted">{t.nothing}</p>}
          {!onTheWayBack && Number(refundable) > 0 && (
            <StartOver>
              <PayoutForm lang={lang} t={t} password={passwordWords[lang]} errors={errorsCopy[lang]} />
            </StartOver>
          )}
        </section>
        <section className="card stack min-w-0 flex-[1_1_340px] gap-4 md:p-7">
          <h2 className="t2">{t.how}</h2>
          <TickList items={points} />
          <Link href={localHref(lang, "/refund")} className="btn btn-white self-start">
            {t.policy}
          </Link>
        </section>
      </div>
    </FocusOnChange>
  );
}
