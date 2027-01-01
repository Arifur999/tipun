"use client";

import { useRouter } from "next/navigation";
import { refuseAreaAction } from "@/app/[lang]/admin/areas/_action";
import { AreaChip } from "@/components/modules/Area/AreaChip";
import { ListenButton } from "@/components/modules/Voice/ListenButton";
import { Facts } from "@/components/shared/Facts";
import type { AreasCopy } from "@/copy/areas";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { formatDate, formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import type { AreaToDo } from "@/types/area.types";
import type { AdminWords } from "./adminWords";
import { AreaFinishForm } from "./AreaFinishForm";
import { AreaPriceForm } from "./AreaPriceForm";
import { CustomerLink } from "./CustomerLink";
import { ReasonForm } from "./ReasonForm";

interface AreaToDoCardProps extends AdminWords {
  /** The words the customer sees for the same order */
  area: AreasCopy;
  district: string;
  order: AreaToDo;
}

/** One order by area: what to ask the supplier for, and the next step. */
export function AreaToDoCard({ area, district, order, ...words }: AreaToDoCardProps) {
  const router = useRouter();
  const [open, setOpen] = useUntilLeave<"price" | "finish" | "refuse" | null>(null);
  const { lang, t } = words;
  const { id, business, channel, places, text, voice, voiceId, people, startAt, note, status, offer, cost, result, refusedFor, createdAt } = order;
  const done = () => {
    setOpen(null);
    router.refresh();
  };
  const isPriced = status === "PRICED" || status === "OVER";
  const choices = [
    ...(status === "ASKED" || isPriced ? [{ form: "price", label: isPriced ? t.areas.newPrice : t.areas.price, look: "btn-black" } as const] : []),
    ...(status === "ACCEPTED" ? [{ form: "finish", label: t.areas.finish, look: "btn-black" } as const] : []),
    ...(status === "ASKED" || isPriced || status === "ACCEPTED" ? [{ form: "refuse", label: t.areas.refuse, look: "btn-white" } as const] : []),
  ];
  const count = (value: number) => area.peopleCount.replace("{count}", formatNumber(lang, value));
  const paid = result?.spent ?? offer?.total;
  return (
    <section className="card stack gap-5 md:p-7" aria-label={`${business.name}, ${district}`}>
      <div className="row justify-between gap-3">
        <h2 className="min-w-0 text-xl">
          <CustomerLink lang={lang} customer={business} />
        </h2>
        <span className="row gap-2">
          {/* Then nothing may go out for them, also not through a supplier by hand */}
          {business.suspendedAt && <span className="chip chip-ink">{t.customers.suspended}</span>}
          {business.heldAt && <span className="chip chip-ink">{t.watch.held}</span>}
          {business.stoppedAt && <span className="chip chip-ink">{t.customers.stoppedOwn}</span>}
          <AreaChip names={t.areas.states} state={status} />
        </span>
      </div>
      <div className="row items-start gap-x-10 gap-y-5">
        <div className="stack min-w-0 flex-[3_1_320px] gap-4">
          <p className="text-lg font-semibold break-words">
            {district}, {places ?? area.wholeDistrict}
          </p>
          {text && <p className="well break-words whitespace-pre-wrap">{text}</p>}
          {voice && voiceId && (
            <div className="row gap-3">
              <span className="break-words">{voice}</span>
              <ListenButton src={localHref(lang, `/admin/voices/${voiceId}/sound`)} label={t.voices.play} about={voice} failedText={t.voices.playFailed} />
            </div>
          )}
          {refusedFor && <p className="break-words">{area.refused.replace("{reason}", () => refusedFor)}</p>}
        </div>
        <div className="min-w-0 flex-[2_1_280px]">
          <Facts
            rows={[
              { name: area.channel, value: area.form.channels[channel] },
              { name: t.areas.asked, value: count(people) },
              ...(note ? [{ name: area.who, value: note }] : []),
              { name: area.start, value: startAt ? formatDateTime(lang, startAt) : area.asap },
              ...(offer ? [{ name: t.areas.offered, value: count(offer.people) }] : []),
              ...(result ? [{ name: t.areas.reached, value: count(result.people) }] : []),
              ...(paid ? [{ name: t.areas.total, value: formatMoney(lang, paid) }] : []),
              ...(cost ? [{ name: t.areas.cost, value: formatMoney(lang, cost) }] : []),
              { name: area.since, value: formatDateTime(lang, createdAt) },
              { name: t.voices.opened, value: formatDate(lang, business.createdAt) },
            ]}
          />
        </div>
      </div>
      {choices.length > 0 && (
        <div className="row gap-2.5">
          {choices.map(({ form, label, look }) => (
            <button
              key={form}
              type="button"
              className={`btn ${look}`}
              aria-expanded={open === form}
              aria-label={`${label}: ${business.name}, ${district}`}
              onClick={() => setOpen(open === form ? null : form)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {open && (
        <div className="well md:p-5">
          {open === "price" && <AreaPriceForm {...words} id={id} onDone={done} />}
          {open === "finish" && offer && <AreaFinishForm {...words} id={id} offer={offer} onDone={done} />}
          {open === "refuse" && (
            <ReasonForm
              {...words}
              label={t.areas.reason}
              hint={status === "ACCEPTED" ? t.areas.reasonBack : t.areas.reasonHint}
              submitLabel={t.areas.refuse}
              mark={t.watch.harmful}
              action={(reason, harmful) => refuseAreaAction({ id, reason, harmful })}
              onDone={done}
            />
          )}
        </div>
      )}
    </section>
  );
}
