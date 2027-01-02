import { cancelAreaAction } from "@/app/[lang]/dashboard/areas/_action";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { Facts } from "@/components/shared/Facts";
import { areasCopy } from "@/copy/areas";
import { districtsCopy } from "@/copy/districts";
import { errorsCopy } from "@/copy/errors";
import { getCopy } from "@/lib/copy";
import { formatDate, formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import type { AreaOrder } from "@/types/area.types";
import { AreaChip } from "./AreaChip";
import { AreaOffer } from "./AreaOffer";

/** One order by area: what was asked for, how it stands, and what the customer can do now. */
export async function AreaCard({ order, balance, maySend }: { order: AreaOrder; balance: string; maySend: boolean }) {
  const { lang, t } = await getCopy(areasCopy);
  const { id, channel, places, text, voice, people, startAt, note, status, offer, result, refusedFor, createdAt } = order;
  const district = districtsCopy[lang][order.district];
  const hasPrice = status === "PRICED" || status === "OVER";
  const back = offer && result ? (Number(offer.total) - Number(result.spent)).toFixed(2) : "0";
  return (
    <section className="card stack min-w-0 gap-4 md:p-7" aria-label={district}>
      <div className="row justify-between gap-x-6 gap-y-2">
        <div className="min-w-0 flex-[1_1_200px]">
          <h3 className="text-xl font-semibold break-words">{district}</h3>
          <p className="break-words text-muted">{places ?? t.wholeDistrict}</p>
        </div>
        <AreaChip names={t.states} state={status} />
      </div>
      <div className="row items-start gap-x-10 gap-y-4">
        <div className="stack min-w-0 flex-[3_1_300px] gap-4">
          {text && <p className="well break-words whitespace-pre-wrap">{text}</p>}
          {hasPrice && offer && <AreaOffer id={id} offer={offer} isOver={status === "OVER"} balance={balance} maySend={maySend} />}
          {status === "ACCEPTED" && offer && <p>{t.heldText.replace("{amount}", formatMoney(lang, offer.total))}</p>}
          {result && (
            <p className="font-semibold">
              {t.result.replace("{count}", formatNumber(lang, result.people)).replace("{amount}", formatMoney(lang, result.spent))}
              {Number(back) > 0 && ` ${t.back.replace("{amount}", formatMoney(lang, back))}`}
            </p>
          )}
          {refusedFor && (
            <div>
              <p className="font-semibold break-words">{t.refused.replace("{reason}", () => refusedFor)}</p>
              {offer && <p className="text-muted">{t.refusedMoney}</p>}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-[2_1_260px]">
          <Facts
            rows={[
              { name: t.channel, value: t.form.channels[channel] },
              ...(voice ? [{ name: t.voice, value: voice }] : []),
              { name: t.asked, value: t.peopleCount.replace("{count}", formatNumber(lang, people)) },
              ...(note ? [{ name: t.who, value: note }] : []),
              { name: t.start, value: startAt ? formatDateTime(lang, startAt) : t.asap },
              { name: t.since, value: formatDate(lang, createdAt) },
            ]}
          />
        </div>
      </div>
      {maySend && (hasPrice || status === "ASKED") && (
        <div className="row">
          <ConfirmButton
            lang={lang}
            errors={errorsCopy[lang]}
            label={t.cancel}
            sure={t.cancelSure}
            no={t.no}
            about={district}
            action={cancelAreaAction.bind(null, { id })}
          />
        </div>
      )}
    </section>
  );
}
