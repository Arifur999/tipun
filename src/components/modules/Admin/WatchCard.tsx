"use client";

import { useRouter } from "next/navigation";
import { suspendAction } from "@/app/[lang]/admin/customers/_action";
import { fineAction, warnAction } from "@/app/[lang]/admin/watch/_action";
import { Facts } from "@/components/shared/Facts";
import { Field } from "@/components/shared/Field";
import { PasswordForm } from "@/components/shared/PasswordForm";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { formatDate, formatDateTime, formatNumber } from "@/lib/format";
import { localHref } from "@/lib/i18n";
import type { Watched } from "@/types/admin.types";
import { MAX_REASON } from "@/zod/admin.validation";
import type { AdminWords } from "./adminWords";
import { CustomerLink } from "./CustomerLink";
import { FlagList } from "./FlagList";
import { ReasonForm } from "./ReasonForm";

interface WatchCardProps extends AdminWords {
  customer: Watched;
  /** Still waits for a decision */
  isOpen: boolean;
}

/** One customer with everything they tried, and what we do about it: nothing, a warning or a ban. */
export function WatchCard({ customer, isOpen, ...words }: WatchCardProps) {
  const router = useRouter();
  const { lang, t } = words;
  const { business, owner, heldAt, suspendedAt, times, before, flags } = customer;
  const { id, name } = business;
  // What is on the screen. Something that came in later is not decided with it.
  const seenAt = flags[0]?.lastAt ?? "";
  const labels = { fine: t.watch.fine, warn: t.watch.warn.label, ban: t.watch.ban.label };
  const [picked, setPicked] = useUntilLeave<keyof typeof labels | null>(null);
  const choices = suspendedAt ? (["fine", "warn"] as const) : (["fine", "warn", "ban"] as const);
  const onDone = () => {
    // The card stays when something new came in meanwhile, and then waits for a new decision
    setPicked(null);
    router.refresh();
  };
  return (
    <section className="card stack gap-5 md:p-7" aria-label={name}>
      <div className="row justify-between gap-3">
        <h2 className="min-w-0 text-xl">
          <CustomerLink lang={lang} customer={business} />
        </h2>
        {suspendedAt ? <span className="chip chip-ink">{t.customers.suspended}</span> : heldAt && <span className="chip chip-ink">{t.watch.held}</span>}
      </div>
      {heldAt && !suspendedAt && <p>{t.watch.heldText.replace("{date}", formatDateTime(lang, heldAt))}</p>}
      <div className="row items-start gap-x-10 gap-y-5">
        <FlagList lang={lang} t={t} flags={flags} />
        <div className="min-w-0 flex-[2_1_280px]">
          <Facts
            rows={[
              { name: t.watch.times, value: t.watch.count.replace("{count}", formatNumber(lang, times)) },
              { name: t.watch.before, value: t.watch.count.replace("{count}", formatNumber(lang, before)) },
              { name: t.customers.owner, value: owner.name },
              { name: t.customers.phone, value: owner.phone },
              { name: t.voices.opened, value: formatDate(lang, business.createdAt) },
            ]}
          />
        </div>
      </div>
      <div className="row gap-2.5">
        {isOpen &&
          choices.map((choice) => (
            <button
              key={choice}
              type="button"
              className="btn btn-white"
              aria-expanded={picked === choice}
              aria-label={`${labels[choice]}: ${name}`}
              onClick={() => setPicked(picked === choice ? null : choice)}
            >
              {labels[choice]}
            </button>
          ))}
        {/* Plain, because opening it is written in the log */}
        <a href={localHref(lang, `/admin/customers/${id}/messages`)} className="btn btn-white" aria-label={`${t.sent.title}: ${name}`}>
          {t.sent.title}
        </a>
      </div>
      {/* Both of these turn the sending on again, so they need the password. A ban only stops something. */}
      {picked === "fine" && (
        <div className="well md:p-5">
          <PasswordForm {...words} submitLabel={t.watch.fineSure} action={(read) => fineAction({ id, seenAt, password: read("password") })} onDone={onDone} />
        </div>
      )}
      {picked === "warn" && (
        <div className="well md:p-5">
          <PasswordForm
            {...words}
            submitLabel={labels.warn}
            before={(isWrong) => (
              <Field
                label={t.watch.warn.reason}
                name="reason"
                autoComplete="off"
                maxLength={MAX_REASON}
                hint={t.watch.warn.reasonHint}
                problem={isWrong("reason") && t.reasonProblem}
              />
            )}
            action={(read) => warnAction({ id, seenAt, reason: read("reason"), password: read("password") })}
            onDone={onDone}
          />
        </div>
      )}
      {picked === "ban" && (
        <div className="well md:p-5">
          <ReasonForm
            {...words}
            label={t.watch.ban.reason}
            hint={t.watch.ban.reasonHint}
            submitLabel={labels.ban}
            action={(reason) => suspendAction({ id, reason })}
            onDone={onDone}
          />
        </div>
      )}
    </section>
  );
}
